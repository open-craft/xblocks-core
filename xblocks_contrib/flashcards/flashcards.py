"""An XBlock for creating Flashcards."""

import json

from django.conf import settings
from django.utils.translation import get_language
from django.utils.translation import gettext_noop as _
from pydantic import ValidationError
from web_fragments.fragment import Fragment
from xblock.core import Response, XBlock
from xblock.exceptions import JsonHandlerError
from xblock.fields import Boolean, List, Scope, String

from .types import Settings
from .utils import read_resource


def _get_mfe_config_api() -> str:
    """Return the LMS MFE config API URL for Paragon theme discovery, or empty string if unavailable."""
    if not settings.configured:
        return ""
    lms_root_url = getattr(settings, "LMS_ROOT_URL", "")
    if not lms_root_url:
        return ""
    return f"{lms_root_url.rstrip('/')}/api/mfe_config/v1?mfe=learning"


@XBlock.needs("i18n")
class FlashcardsXBlock(XBlock):
    """
    An XBlock for creating flashcards.

    The Student view will display the game content and allow the student to interact
    accordingly.
    """

    # The frontend reads its translations from ``window.XBlockFlashcardsI18N``.
    i18n_js_namespace = "XBlockFlashcardsI18N"

    @classmethod
    def get_resources_dir(cls):
        """
        Return the resource directory relative to `xblocks_contrib` for edx-platform's
        `XBlockPackageStorage`.

        Keeping cls.resources_dir = "" preserves `XBlock.open_local_resource()`, while
        returning "flashcards" here ensures `collectstatic` places assets under
        `xblock/resources/xblocks_contrib.flashcards/public/`.
        """
        return "flashcards"

    display_name = String(
        default=_("Flashcards"),
        scope=Scope.settings,
        help=_("Display name for this XBlock"),
    )

    cards = List(
        default=[],
        scope=Scope.content,
        help=_("The list of double sided flashcards."),
    )

    is_shuffled = Boolean(
        default=True,
        scope=Scope.settings,
        help=_("Whether the cards should be shuffled"),
    )

    def student_view(self, context=None):  # pylint: disable=unused-argument
        """
        The student view for flashcards game.
        """
        frag = Fragment()
        self._add_i18n_js_catalog(frag)
        frag.add_javascript(read_resource("static/js/render.js"))
        frag.initialize_js(
            "FlashCardsXBlock",
            {
                "url": self.runtime.local_resource_url(self, "public/flashcards.js"),
                "data": {
                    "display_name": self.display_name,
                    "is_shuffled": self.is_shuffled,
                    "cards": self.cards,
                },
                "config": {
                    "mfe_config_api": _get_mfe_config_api(),
                },
                "locale": get_language() or "en",
            },
        )
        return frag

    def _add_i18n_js_catalog(self, fragment):
        """
        Add this block's JavaScript translation catalog to the fragment, if the runtime provides one.

        The catalog defines ``window.XBlockFlashcardsI18N`` (see ``i18n_js_namespace``), which the
        frontend uses to translate its messages. Add it before the block's own JS.
        """
        i18n_service = self.runtime.service(self, "i18n")
        if url_fetch := getattr(i18n_service, "get_javascript_i18n_catalog_url", None):
            if url := url_fetch(self):
                fragment.add_javascript_url(url)

    def _get_studio_config(self) -> dict:
        """Build configuration passed to the React Studio editor."""
        usage_id = getattr(self.scope_ids, "usage_id", None)
        block_id = str(usage_id) if usage_id else ""
        raw_context_key = getattr(usage_id, "context_key", None)
        context_key = str(raw_context_key) if raw_context_key else ""
        is_library = block_id.startswith("lb:")
        static_root_url = f"/library_assets/blocks/{block_id}" if is_library else ""
        return {
            "mfe_config_api": _get_mfe_config_api(),
            "block_id": block_id,
            "context_key": context_key,
            "is_library": is_library,
            "static_root_url": static_root_url,
        }

    def studio_view(self, context=None):  # pylint: disable=unused-argument
        """
        The Studio editor view for flashcards.
        """
        frag = Fragment(read_resource("static/html/studio.html"))
        self._add_i18n_js_catalog(frag)
        frag.add_css(read_resource("static/css/studio.css"))
        frag.add_javascript(read_resource("static/js/studio.js"))
        settings_data = Settings(
            cards=self.cards,
            is_shuffled=self.is_shuffled,
            display_name=self.display_name,
        )
        frag.initialize_js(
            "FlashCardsEditor",
            {
                "url": self.runtime.local_resource_url(self, "public/flashcardsStudio.js"),
                "data": settings_data.model_dump(),
                "config": self._get_studio_config(),
                "locale": get_language() or "en",
            },
        )
        return frag

    @XBlock.json_handler
    def studio_save(self, data, suffix=""):  # pylint: disable=unused-argument
        """
        Validate and persist flashcards settings and cards submitted from Studio.
        """
        try:
            validated = Settings.model_validate(data)
        except ValidationError as exc:
            raise JsonHandlerError(400, str(exc)) from exc

        non_empty_cards = [
            card
            for card in validated.cards
            if card.front.text or card.front.image.url or card.back.text or card.back.image.url
        ]
        self.display_name = validated.display_name
        self.is_shuffled = validated.is_shuffled
        self.cards = [card.model_dump() for card in non_empty_cards]
        return {"result": "success"}

    # this cannot be json_handler, because json_handler only supports POST requests
    @XBlock.handler
    def load_data(self, *_args, **_kwargs):
        """
        Respond with a json representation of the block.
        """
        settings_data = Settings(
            cards=self.cards,
            is_shuffled=self.is_shuffled,
            display_name=self.display_name,
        )
        return Response(json.dumps(settings_data.model_dump()), content_type="application/json", charset="utf8")

    @staticmethod
    def workbench_scenarios():
        """A canned scenario for display in the workbench."""
        return [
            (
                "Flashcards",
                """<openedx_flashcards/>
              """,
            ),
        ]
