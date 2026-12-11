"""An XBlock for creating Flashcards."""

import json
import random
import string

from django.template import Context, Template
from django.utils.translation import gettext_noop as _
from web_fragments.fragment import Fragment
from xblock.core import Response, XBlock
from xblock.fields import Boolean, List, Scope, String

from .types import Card, Settings
from .utils import read_resource


@XBlock.wants("replace_urls")
@XBlock.needs("i18n")
class FlashcardsXBlock(XBlock):
    """
    An XBlock for creating flashcards.

    The Student view will display the game content and allow the student to interact
    accordingly.
    """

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

    # NOTE: the student view will be rewritten soon in react
    def student_view(self, context=None):  # pylint: disable=unused-argument
        """
        The student view for flashcards game.
        """
        cards = [
            Card(**card) for card in (random.sample(self.cards, k=len(self.cards)) if self.is_shuffled else self.cards)
        ]

        # Uploaded image urls are stored in the portable "/static/path.jpg" format.
        # This url format cannot be resolved publicly,
        # so to display the images, we must convert them to public urls here.
        for card in cards:
            if card.front.image.url:
                card.front.image.url = self._expand_static_url(card.front.image.url)
            if card.back.image.url:
                card.back.image.url = self._expand_static_url(card.back.image.url)

        # to avoid conflicts with other instances of the flashcards block on the same page
        # NOTE: these unique names and the init function shim won't be necessary when the frontend is ported to React
        unique_prefix = "".join(random.choices(string.ascii_lowercase, k=16))
        init_function_name = f"{unique_prefix}_OpenedXFlashcardsInit"
        data_element_id = f"{unique_prefix}_flashcards_data"

        init_function = (
            f"function {init_function_name}(runtime, element){{"
            f"  var cards = JSON.parse($('#{data_element_id}', element).text());"
            "   OpenedXFlashcardsInit(runtime, element, cards);"
            "}"
        )

        template_context = {
            "title": self.display_name,
            "cards": [card.model_dump() for card in cards],
            "n_cards": len(cards),
            "data_element_id": data_element_id,
        }

        template_str = read_resource("static/html/flashcards.html")
        template = Template(template_str)
        html = template.render(Context(template_context))

        frag = Fragment(html)
        frag.add_css(read_resource("static/css/flashcards.css"))
        frag.add_javascript(read_resource("static/js/src/flashcards.js"))
        frag.add_javascript(init_function)
        frag.initialize_js(init_function_name)
        return frag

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
