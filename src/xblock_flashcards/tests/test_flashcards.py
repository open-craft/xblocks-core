"""Tests for the Flashcards Block"""

from unittest.mock import Mock, patch

import pytest
from django.conf import settings
from django.utils.translation import override
from xblock.field_data import DictFieldData
from xblock.fields import ScopeIds
from xblock.test.toy_runtime import ToyRuntime

from xblock_flashcards import FlashcardsXBlock


def make_block(**fields: str) -> FlashcardsXBlock:
    """Build a block with specific fields set."""
    scope_ids = ScopeIds("1", "2", "3", Mock(block_id="abc"))
    return FlashcardsXBlock(ToyRuntime(), scope_ids=scope_ids, field_data=DictFieldData(data=fields))


def test_defaults_render(monkeypatch):
    """Test the student view initializes the React app with the block data."""
    monkeypatch.setattr(settings, "LMS_ROOT_URL", "http://localhost:8000", raising=False)
    block = make_block()
    with override("en-us"):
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
    with patch("xblock_flashcards.flashcards.settings", Mock(configured=False)):
        frag = block.student_view().to_dict()

    assert frag["json_init_args"]["config"] == {"mfe_config_api": ""}


@pytest.mark.parametrize(("language", "locale"), [("pt-br", "pt-br"), ("es-419", "es-419"), (None, "en")])
def test_render_passes_request_language(language, locale):
    """Test the student view passes the request's language to the frontend, or English without one."""
    block = make_block()
    with patch("xblock_flashcards.flashcards.get_language", return_value=language):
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
