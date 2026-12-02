"""An XBlock for creating Flashcards."""

import json

from django.conf import settings
from django.utils.translation import get_language
from django.utils.translation import gettext_noop as _
from web_fragments.fragment import Fragment
from xblock.core import Response, XBlock
from xblock.fields import Boolean, List, Scope, String

from .types import Card, Settings
from .utils import read_resource


def _get_mfe_config_api() -> str:
    """Return the LMS MFE config API URL for Paragon theme discovery, or empty string if unavailable."""
    if not settings.configured:
        return ""
    lms_root_url = getattr(settings, "LMS_ROOT_URL", "")
    if not lms_root_url:
        return ""
    return f"{lms_root_url.rstrip('/')}/api/mfe_config/v1?mfe=learning"


@XBlock.wants("replace_urls")
@XBlock.needs("i18n")
class FlashcardsXBlock(XBlock):
    """
    An XBlock for creating flashcards.

    The Student view will display the game content and allow the student to interact
    accordingly.
    """

    # The frontend reads its translations from ``window.XBlockFlashcardsI18N``.
    i18n_js_namespace = "XBlockFlashcardsI18N"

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
        # Uploaded image urls are stored in the portable "/static/path.jpg" format.
        # This url format cannot be resolved publicly,
        # so to display the images, we must convert them to public urls here.
        cards = [Card(**card) for card in self.cards]
        for card in cards:
            if card.front.image.url:
                card.front.image.url = self._expand_static_url(card.front.image.url)
            if card.back.image.url:
                card.back.image.url = self._expand_static_url(card.back.image.url)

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
                    "cards": [card.model_dump() for card in cards],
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

    # this cannot be json_handler, because json_handler only supports POST requests
    @XBlock.handler
    def load_data(self, *_args, **_kwargs):
        """
        Respond with a json representation of the block.
        """
        settings = Settings(
            cards=self.cards,
            is_shuffled=self.is_shuffled,
            display_name=self.display_name,
        )
        return Response(json.dumps(settings.model_dump()), content_type="application/json", charset="utf8")

    def _expand_static_url(self, url):
        """
        This is required to make URLs like '/static/test-image.png' work (note: that is the
        only portable URL format for static files that works across export/import and reruns).
        This method is unfortunately a bit hackish since XBlock does not provide a low-level API
        for this.
        """
        if replace_urls_service := self.runtime.service(self, "replace_urls"):
            url = replace_urls_service.replace_urls(f'"{url}"')[1:-1]
        elif hasattr(self.runtime, "course_id"):
            # edX Studio uses a different runtime for 'studio_view' than 'student_view',
            # and the 'studio_view' runtime doesn't provide the replace_urls API.
            try:
                # pylint: disable=import-outside-toplevel
                from common.djangoapps.static_replace import replace_static_urls

                url = replace_static_urls(f'"{url}"', None, course_id=self.runtime.course_id)[1:-1]
            except ImportError:
                pass
        return url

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
