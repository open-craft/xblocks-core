"""Tests for the Matching Block"""

import json
from typing import Any
from unittest.mock import MagicMock, Mock, patch

import pytest
from django.conf import settings
from django.utils.translation import override
from xblock.field_data import DictFieldData
from xblock.fields import ScopeIds
from xblock.test.toy_runtime import ToyRuntime

from xblock_matching import MatchingXBlock


def make_block(**fields: Any) -> MatchingXBlock:
    """Build a block with specific fields set."""
    scope_ids = ScopeIds("1", "2", "3", Mock(block_id="abc"))
    return MatchingXBlock(ToyRuntime(), scope_ids=scope_ids, field_data=DictFieldData(data=fields))


def mock_handle_request(method: str, data: dict[str, Any]):
    """Return a request object compatible with an xblock_handler."""
    mock_request = MagicMock()
    mock_request.method = method
    mock_request.body = json.dumps(data).encode("utf-8")
    return mock_request


def test_defaults_render(monkeypatch):
    """Test the student view initializes the React app with the block data."""
    monkeypatch.setattr(settings, "LMS_ROOT_URL", "http://localhost:8000", raising=False)
    block = make_block()
    with override("en-us"):
        frag = block.student_view().to_dict()

    assert frag["js_init_fn"] == "MatchingXBlock"
    init_args = frag["json_init_args"]
    assert "url" in init_args
    assert init_args["data"] == {
        "display_name": "Matching",
        "is_shuffled": True,
        "has_timer": True,
        "pairs": [],
    }
    assert init_args["config"] == {
        "mfe_config_api": "http://localhost:8000/api/mfe_config/v1?mfe=learning",
    }
    assert init_args["locale"] == "en-us"


def test_renders_with_pairs():
    """Test the student view passes existing pairs in the initialization data."""
    pairs = [
        {"left": {"text": "left text"}, "right": {"text": "right text"}, "key": "key-foo-1"},
        {"left": {"text": "more left text"}, "right": {"text": "more right text"}, "key": "key-foo-2"},
    ]
    block = make_block(pairs=pairs)
    frag = block.student_view().to_dict()

    assert frag["json_init_args"]["data"]["pairs"] == pairs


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
    with patch("xblock_matching.matching.settings", Mock(configured=False)):
        frag = block.student_view().to_dict()

    assert frag["json_init_args"]["config"] == {"mfe_config_api": ""}


@pytest.mark.parametrize(("language", "locale"), [("pt-br", "pt-br"), ("es-419", "es-419"), (None, "en")])
def test_render_passes_request_language(language, locale):
    """Test the student view passes the request's language to the frontend, or English without one."""
    block = make_block()
    with patch("xblock_matching.matching.get_language", return_value=language):
        frag = block.student_view().to_dict()

    assert frag["json_init_args"]["locale"] == locale


def test_render_passes_active_language():
    """Test the locale follows Django's active language."""
    block = make_block()
    with override("fr"):
        frag = block.student_view().to_dict()

    assert frag["json_init_args"]["locale"] == "fr"


def test_load_data():
    """Test loading data as json."""
    block = make_block()
    data = block.load_data().json

    assert data["display_name"] == "Matching"
    assert data["is_shuffled"] is True
    assert data["has_timer"] is True
    assert data["pairs"] == []


def test_load_data_with_pairs():
    """Test loading data as json with custom pairs."""
    pairs = [
        {"left": {"text": "Term 1"}, "right": {"text": "Def 1"}, "key": "pair-1"},
    ]
    block = make_block(pairs=pairs, is_shuffled=False, has_timer=False, display_name="Custom Matching")
    data = block.load_data().json

    assert data == {
        "display_name": "Custom Matching",
        "is_shuffled": False,
        "has_timer": False,
        "pairs": pairs,
    }


def test_load_data_generates_keys_when_omitted():
    """Test load_data generates default UUID keys for pairs missing keys."""
    block = make_block(pairs=[{"left": {"text": "Term"}, "right": {"text": "Def"}}])
    data = block.load_data().json

    assert len(data["pairs"]) == 1
    assert data["pairs"][0]["key"]
    assert data["pairs"][0]["left"] == {"text": "Term"}
    assert data["pairs"][0]["right"] == {"text": "Def"}


def test_complete_game():
    """Test completing a game and checking the timing."""
    # pylint: disable=no-member
    block = make_block()

    # first attempt, 12 seconds
    data = block.complete_matching_game(mock_handle_request("POST", {"new_time": 12})).json  # pylint: disable=no-member
    assert data["new_time"] == 12
    assert data["prev_best_time"] is None
    assert block.best_time == 12

    # second attempt, slower than the first
    data = block.complete_matching_game(mock_handle_request("POST", {"new_time": 17})).json  # pylint: disable=no-member
    assert data["new_time"] == 17
    assert data["prev_best_time"] == 12
    assert block.best_time == 12

    # tie attempt, equal to best time
    data = block.complete_matching_game(mock_handle_request("POST", {"new_time": 12})).json
    assert data["new_time"] == 12
    assert data["prev_best_time"] == 12
    assert block.best_time == 12

    # third attempt, quicker than the first, new best time
    data = block.complete_matching_game(mock_handle_request("POST", {"new_time": 8})).json  # pylint: disable=no-member
    assert data["new_time"] == 8
    assert data["prev_best_time"] == 12
    assert block.best_time == 8

    # zero-second completion beats positive best time
    data = block.complete_matching_game(mock_handle_request("POST", {"new_time": 0})).json
    assert data["new_time"] == 0
    assert data["prev_best_time"] == 8
    assert block.best_time == 0


def test_complete_game_untimed_does_not_save_best_time():
    """Test untimed games do not record best_time."""
    # pylint: disable=no-member
    block = make_block(has_timer=False)
    data = block.complete_matching_game(mock_handle_request("POST", {"new_time": 10})).json

    assert data["new_time"] == 10
    assert data["prev_best_time"] is None
    assert block.best_time is None


@pytest.mark.parametrize(
    "payload",
    [
        {},
        {"new_time": None},
        {"new_time": True},
        {"new_time": "not-a-number"},
        {"new_time": -5},
    ],
)
def test_complete_game_rejects_invalid_payloads(payload):
    """Test invalid complete_matching_game payloads return HTTP 400."""
    block = make_block()
    response = block.complete_matching_game(mock_handle_request("POST", payload))

    assert response.status_code == 400
    assert block.best_time is None


def test_i18n_js_namespace():
    """Test the namespace of the JavaScript catalog matches the one the frontend reads."""
    assert MatchingXBlock.i18n_js_namespace == "XBlockMatchingI18N"
    assert MatchingXBlock.get_i18n_js_namespace() == "XBlockMatchingI18N"


def test_render_loads_i18n_js_catalog_before_block_js():
    """Test the student view adds the JavaScript catalog, when there is one, before the block's JS."""
    block = make_block()
    with patch("xblock.runtime.NullI18nService.get_javascript_i18n_catalog_url", return_value="/static/catalog.js"):
        frag = block.student_view()

    js = [r for r in frag.resources if r.mimetype == "application/javascript"]
    assert js[0].kind == "url"
    assert js[0].data == "/static/catalog.js"
    assert "function MatchingXBlock(" in js[1].data


@pytest.mark.parametrize("i18n_service", [Mock(get_javascript_i18n_catalog_url=Mock(return_value=None)), Mock(spec=[])])
def test_render_without_i18n_js_catalog(i18n_service):
    """Test no catalog is added when there is none, or the i18n service can't provide one."""
    block = make_block()
    block.runtime.service = Mock(return_value=i18n_service)

    frag = block.student_view()

    assert [r.kind for r in frag.resources] == ["text"]
