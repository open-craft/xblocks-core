"""An XBlock providing a pair matching game."""

import json

from django.conf import settings
from django.utils.translation import get_language
from django.utils.translation import gettext_noop as _
from web_fragments.fragment import Fragment
from xblock.core import Response, XBlock
from xblock.exceptions import JsonHandlerError
from xblock.fields import Boolean, Integer, List, Scope, String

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
class MatchingXBlock(XBlock):
    """
    An XBlock for creating a matching game.

    The Student view will display the game content and allow the student to interact
    accordingly.
    """

    # The frontend reads its translations from ``window.XBlockMatchingI18N``.
    i18n_js_namespace = "XBlockMatchingI18N"

    display_name = String(
        default=_("Matching"),
        scope=Scope.settings,
        help=_("Display name for this XBlock"),
    )

    pairs = List(default=[], scope=Scope.content, help=_("The list of card pairs."))

    best_time = Integer(
        default=None,
        scope=Scope.user_state,
        help=_("Best time (in seconds) for completing the matching game."),
    )

    is_shuffled = Boolean(
        default=True,
        scope=Scope.settings,
        help=_("Whether the pairs should be shuffled"),
    )

    has_timer = Boolean(
        default=True,
        scope=Scope.settings,
        help=_("Whether the game should have a timer"),
    )

    def student_view(self, context=None):  # pylint: disable=unused-argument
        """
        The primary view of the MatchingXBlock, shown to students when viewing courses.
        """
        frag = Fragment()
        self._add_i18n_js_catalog(frag)
        frag.add_javascript(read_resource("static/js/render.js"))
        frag.initialize_js(
            "MatchingXBlock",
            {
                "url": self.runtime.local_resource_url(self, "public/matching.js"),
                "data": {
                    "display_name": self.display_name,
                    "is_shuffled": self.is_shuffled,
                    "has_timer": self.has_timer,
                    "pairs": self.pairs,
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

        The catalog defines ``window.XBlockMatchingI18N`` (see ``i18n_js_namespace``), which the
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
        settings_data = Settings(
            pairs=self.pairs,
            is_shuffled=self.is_shuffled,
            has_timer=self.has_timer,
            display_name=self.display_name,
        )
        return Response(json.dumps(settings_data.model_dump()), content_type="application/json", charset="utf8")

    @XBlock.json_handler
    def complete_matching_game(self, data, suffix=""):  # pylint: disable=unused-argument
        """Complete the matching game and compare the user's time to the best_time field."""
        if not isinstance(data, dict) or "new_time" not in data:
            raise JsonHandlerError(400, "Missing 'new_time' in request data.")

        raw_time = data["new_time"]
        if isinstance(raw_time, bool):
            raise JsonHandlerError(400, "'new_time' must be a non-negative integer.")

        try:
            new_time = int(raw_time)
        except (TypeError, ValueError) as exc:
            raise JsonHandlerError(400, "'new_time' must be a non-negative integer.") from exc

        if new_time < 0:
            raise JsonHandlerError(400, "'new_time' must be non-negative.")

        prev_best_time = self.best_time

        if self.has_timer and (prev_best_time is None or new_time < prev_best_time):
            self.best_time = new_time

        return {
            "new_time": new_time,
            "prev_best_time": prev_best_time,
        }

    @staticmethod
    def workbench_scenarios():
        """A canned scenario for display in the workbench."""
        return [
            (
                "Matching",
                """<openedx_matching/>
              """,
            ),
        ]
