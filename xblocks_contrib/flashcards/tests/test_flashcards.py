"""Tests for the Flashcards Block."""

import json
from unittest.mock import Mock, patch

import pytest
from django.conf import settings
from django.utils.translation import override
from webob import Request
from xblock.field_data import DictFieldData
from xblock.fields import ScopeIds
from xblock.test.toy_runtime import ToyRuntime

from xblocks_contrib import FlashcardsXBlock


@pytest.fixture(autouse=True)
def _lms_root_url(monkeypatch):
    """Ensure LMS_ROOT_URL is configured under workbench.settings."""
    monkeypatch.setattr(settings, "LMS_ROOT_URL", "http://localhost:8000", raising=False)


class DummyUsageId:
    """Minimal usage key stub with string representation and context_key."""

    def __init__(self, usage_id: str, context_key: str = "", block_id: str = "abc"):
        self._usage_id = usage_id
        self.context_key = context_key
        self.block_id = block_id

    def __str__(self) -> str:
        return self._usage_id


def make_block(usage_id=None, **fields) -> FlashcardsXBlock:
    """Build a block with specific fields set."""
    if usage_id is None:
        usage_id = DummyUsageId(
            "block-v1:Org+Course+Run+type@openedx_flashcards+block@abc",
            "course-v1:Org+Course+Run",
        )
    scope_ids = ScopeIds("1", "2", "3", usage_id)
    return FlashcardsXBlock(ToyRuntime(), scope_ids=scope_ids, field_data=DictFieldData(data=fields))


def test_defaults_render():
    """Test the student view initializes the React app with the block data."""
    block = make_block()
    frag = block.student_view().to_dict()

    assert frag["js_init_fn"] == "FlashCardsXBlock"
    init_args = frag["json_init_args"]
    assert "url" in init_args
    assert init_args["data"] == {
        "display_name": "Flashcards",
        "is_shuffled": True,
        "cards": [],
    }
    assert init_args["config"] == {
        "mfe_config_api": "http://localhost:8000/api/mfe_config/v1?mfe=learning",
    }
    # The active language, which is LANGUAGE_CODE in the test settings.
    assert init_args["locale"] == "en-us"


def test_render_strips_trailing_slash_from_lms_root_url(monkeypatch):
    """Test the student view strips trailing slashes when building mfe_config_api."""
    monkeypatch.setattr(settings, "LMS_ROOT_URL", "https://lms.example.com/")
    block = make_block()
    frag = block.student_view().to_dict()

    assert frag["json_init_args"]["config"] == {
        "mfe_config_api": "https://lms.example.com/api/mfe_config/v1?mfe=learning",
    }


def test_render_handles_missing_lms_root_url(monkeypatch):
    """Test the student view returns an empty mfe_config_api when LMS_ROOT_URL is missing."""
    monkeypatch.delattr(settings, "LMS_ROOT_URL", raising=False)
    block = make_block()
    frag = block.student_view().to_dict()

    assert frag["json_init_args"]["config"] == {"mfe_config_api": ""}


@pytest.mark.parametrize("lms_root_url", ["", None])
def test_render_handles_empty_lms_root_url(monkeypatch, lms_root_url):
    """Test the student view returns an empty mfe_config_api when LMS_ROOT_URL is empty."""
    monkeypatch.setattr(settings, "LMS_ROOT_URL", lms_root_url)
    block = make_block()
    frag = block.student_view().to_dict()

    assert frag["json_init_args"]["config"] == {"mfe_config_api": ""}


def test_render_handles_unconfigured_settings():
    """Test the student view returns an empty mfe_config_api when Django settings are unconfigured."""
    block = make_block()
    with patch("xblocks_contrib.flashcards.flashcards.settings", Mock(configured=False)):
        frag = block.student_view().to_dict()

    assert frag["json_init_args"]["config"] == {"mfe_config_api": ""}


@pytest.mark.parametrize(("language", "locale"), [("pt-br", "pt-br"), ("es-419", "es-419"), (None, "en")])
def test_render_passes_request_language(language, locale):
    """Test the student view passes the request's language to the frontend, or English without one."""
    block = make_block()
    with patch("xblocks_contrib.flashcards.flashcards.get_language", return_value=language):
        frag = block.student_view().to_dict()

    assert frag["json_init_args"]["locale"] == locale


def test_render_passes_active_language():
    """Test the locale follows Django's active language."""
    block = make_block()
    with override("fr"):
        frag = block.student_view().to_dict()

    assert frag["json_init_args"]["locale"] == "fr"


def test_load_data_default():
    """Test loading data as json."""
    block = make_block()
    data = block.load_data().json

    assert data["display_name"] == "Flashcards"
    assert data["is_shuffled"] is True
    assert data["cards"] == []


def test_load_data():
    """Test loading data as json, with custom cards."""
    block = make_block(
        cards=[
            {
                "key": "card-key-1",
                "front": {"text": "front side", "image": {"url": "", "alt": ""}},
                "back": {"text": "back side", "image": {"url": "", "alt": ""}},
                "editor_open": True,
            }
        ]
    )
    data = block.load_data().json

    assert data["display_name"] == "Flashcards"
    assert data["is_shuffled"] is True
    assert data["cards"] == [
        {
            "key": "card-key-1",
            "front": {"text": "front side", "image": {"url": "", "alt": ""}},
            "back": {"text": "back side", "image": {"url": "", "alt": ""}},
            "editor_open": True,
        }
    ]


def test_i18n_js_namespace():
    """Test the namespace of the JavaScript catalog matches the one the frontend reads."""
    assert FlashcardsXBlock.i18n_js_namespace == "XBlockFlashcardsI18N"
    assert FlashcardsXBlock.get_i18n_js_namespace() == "XBlockFlashcardsI18N"


def test_render_loads_i18n_js_catalog_before_block_js():
    """Test the student view adds the JavaScript catalog, when there is one, before the block's JS."""
    block = make_block()
    with patch("xblock.runtime.NullI18nService.get_javascript_i18n_catalog_url", return_value="/static/catalog.js"):
        frag = block.student_view()

    js = [r for r in frag.resources if r.mimetype == "application/javascript"]
    assert js[0].kind == "url"
    assert js[0].data == "/static/catalog.js"
    assert "function FlashCardsXBlock(" in js[1].data


@pytest.mark.parametrize("i18n_service", [Mock(get_javascript_i18n_catalog_url=Mock(return_value=None)), Mock(spec=[])])
def test_render_without_i18n_js_catalog(i18n_service):
    """Test no catalog is added when there is none, or the i18n service can't provide one."""
    block = make_block()
    block.runtime.service = Mock(return_value=i18n_service)

    frag = block.student_view()

    assert [r.kind for r in frag.resources] == ["text"]


def test_studio_view_course_render():
    """Test studio_view emits studio HTML/CSS/JS and course config."""
    block = make_block(
        display_name="My Deck",
        is_shuffled=False,
        cards=[
            {
                "key": "c1",
                "front": {"text": "Q1", "image": {"url": "/asset.png", "alt": "A1"}},
                "back": {"text": "A1", "image": {"url": "", "alt": ""}},
                "editor_open": False,
            }
        ],
    )
    with (
        patch("xblock.runtime.NullI18nService.get_javascript_i18n_catalog_url", return_value="/static/catalog.js"),
        patch.object(block.runtime, "local_resource_url", return_value="/local/public/flashcardsStudio.js") as mock_url,
    ):
        frag = block.studio_view()

    mock_url.assert_called_once_with(block, "public/flashcardsStudio.js")
    frag_dict = frag.to_dict()
    assert "editor-with-tabs editor-with-buttons is-active" in frag_dict["content"]
    assert frag_dict["js_init_fn"] == "FlashCardsEditor"
    init_args = frag_dict["json_init_args"]
    assert init_args["url"] == "/local/public/flashcardsStudio.js"
    assert init_args["data"] == {
        "display_name": "My Deck",
        "is_shuffled": False,
        "cards": [
            {
                "key": "c1",
                "front": {"text": "Q1", "image": {"url": "/asset.png", "alt": "A1"}},
                "back": {"text": "A1", "image": {"url": "", "alt": ""}},
                "editor_open": False,
            }
        ],
    }
    assert init_args["config"] == {
        "mfe_config_api": "http://localhost:8000/api/mfe_config/v1?mfe=learning",
        "block_id": "block-v1:Org+Course+Run+type@openedx_flashcards+block@abc",
        "context_key": "course-v1:Org+Course+Run",
        "is_library": False,
        "static_root_url": "",
    }
    assert init_args["locale"] == "en-us"

    js = [r for r in frag.resources if r.mimetype == "application/javascript"]
    css = [r for r in frag.resources if r.mimetype == "text/css"]
    assert js[0].data == "/static/catalog.js"
    assert "function FlashCardsEditor(" in js[1].data
    assert "font-size: 100%" in css[0].data


def test_studio_view_library_config():
    """Test studio_view configures library static_root_url for lb: usage IDs."""
    lib_usage_id = DummyUsageId("lb:Org:Lib:openedx_flashcards:123", "lib:Org:Lib")
    block = make_block(usage_id=lib_usage_id)
    init_args = block.studio_view().to_dict()["json_init_args"]

    assert init_args["config"] == {
        "mfe_config_api": "http://localhost:8000/api/mfe_config/v1?mfe=learning",
        "block_id": "lb:Org:Lib:openedx_flashcards:123",
        "context_key": "lib:Org:Lib",
        "is_library": True,
        "static_root_url": "/library_assets/blocks/lb:Org:Lib:openedx_flashcards:123",
    }


def test_studio_save_persists_and_filters_empty_cards():
    """Test studio_save validates payload, filters empty cards, and persists fields."""
    block = make_block()
    payload = {
        "display_name": "Updated Deck",
        "is_shuffled": False,
        "cards": [
            {
                "key": "c1",
                "front": {"text": "Front 1", "image": {"url": "", "alt": ""}},
                "back": {"text": "Back 1", "image": {"url": "", "alt": ""}},
                "editor_open": True,
            },
            {
                "key": "c2",
                "front": {"text": "", "image": {"url": "", "alt": ""}},
                "back": {"text": "", "image": {"url": "", "alt": ""}},
                "editor_open": True,
            },
        ],
    }
    request = Request.blank("/studio_save", method="POST", body=json.dumps(payload).encode("utf8"))
    response = block.studio_save(request)

    assert response.json == {"result": "success"}  # pylint: disable=no-member
    assert block.display_name == "Updated Deck"
    assert block.is_shuffled is False
    assert block.cards == [
        {
            "key": "c1",
            "front": {"text": "Front 1", "image": {"url": "", "alt": ""}},
            "back": {"text": "Back 1", "image": {"url": "", "alt": ""}},
            "editor_open": True,
        }
    ]


def test_studio_save_rejects_invalid_payload():
    """Test studio_save returns 400 JSON error on invalid data."""
    block = make_block()
    request = Request.blank("/studio_save", method="POST", body=json.dumps({"cards": "bad"}).encode("utf8"))
    response = block.studio_save(request)

    assert response.status_code == 400
    assert "error" in response.json  # pylint: disable=no-member


def test_resources_dir_and_open_local_resource():
    """Test get_resources_dir aligns with Ulmo XBlockPackageStorage while open_local_resource still resolves."""
    assert FlashcardsXBlock.resources_dir == ""
    assert FlashcardsXBlock.get_resources_dir() == "flashcards"
    with FlashcardsXBlock.open_local_resource("public/flashcards.js") as handle:
        assert len(handle.read()) > 0
    with FlashcardsXBlock.open_local_resource("public/flashcardsStudio.js") as handle:
        assert len(handle.read()) > 0
