"""
PROTOTYPE ONLY (throwaway branch `prototype/problem-nested-iframe`).

Structured view/action data for the nested-iframe problem mount: the opted-in
ProblemBlock renders a small iframe whose child page is a frontend-base route on
the Learning site, and the block's own fragment page (the LMS unit page) brokers
every CAPA action for it.

Question this prototype answers: can one block render a React + Paragon problem in
its own iframe, inside a unit that keeps every other block, without giving the
child page any LMS credentials?

Shape on purpose, not a framework:

- the child page gets the view over `postMessage` and sends submit/reset/resize
  messages back; it never calls the LMS, so it needs no cookie, no CSRF token and
  no CORS grant;
- the block's page is same-origin with the LMS, so it keeps the existing session
  cookie, reads the existing `csrftoken` cookie and posts to the existing
  `xmodule_handler` route with `react_view=1`;
- the bridge is created per block from this fragment's init args and only accepts
  messages from that one iframe's contentWindow and the one configured child
  origin. There is no shared bus and no wildcard targetOrigin;
- every non-opted-in block or request keeps the legacy renderer and payload
  unchanged, and an unsupported problem renders the legacy view for the whole
  block.

Rules this file deliberately keeps (do not grow them in a prototype):
- only one `<multiplechoiceresponse>` with exactly one `<choicegroup>`; every
  other problem falls back to the unchanged legacy HTML renderer;
- no correct answers and no per-choice correctness before CAPA has graded;
- containment is fail-closed: the rollout flag AND an exact match with the one
  usage key in `XBLOCKS_CORE_PROBLEM_REACT_BLOCK_ID` (missing/blank allow-list
  means the prototype is off). The structured response is produced only for
  `problem_check`/`problem_reset` requests that opt in with `react_view=1` on
  that same block; every other request keeps the legacy payload unchanged;
- CAPA stays the only grader and the only owner of persisted learner state.

Remaining duplication with the legacy path (deliberate, limited to this file):
- the prompt/description/choice-label strings are re-derived from CAPA's
  `problem_data` + XML tree instead of the Django templates;
- button visibility is recomputed from ProblemBlock helpers that the legacy
  template also calls, so the "which buttons" rule now has two call sites.
The legacy HTML is still produced on every submit (CAPA builds it before we
drop it) and is simply discarded for `react_view` requests.
"""
from __future__ import annotations

import copy
import logging
import os
from html import escape
from urllib.parse import quote, urlsplit

from lxml import etree

from web_fragments.fragment import Fragment

from xblock_problem.capa import inputtypes, responsetypes

log = logging.getLogger(__name__)

REQUEST_KEY = "react_view"
ENV_VAR = "XBLOCKS_CORE_PROBLEM_REACT_RENDERER"
BLOCK_ID_ENV_VAR = "XBLOCKS_CORE_PROBLEM_REACT_BLOCK_ID"
# Absolute URL of the frontend-base child page (scheme + host + path, no query).
APP_URL_ENV_VAR = "XBLOCKS_CORE_PROBLEM_APP_URL"
# Origin of the page that embeds the child iframe: the LMS page the block renders on.
PARENT_ORIGIN_ENV_VAR = "XBLOCKS_CORE_PROBLEM_PARENT_ORIGIN"
SUPPORTED_ACTIONS = frozenset({"problem_check", "problem_reset"})
VIEW_SCHEMA = "prototype-react-view/1"
# Height the iframe starts at, before the child page reports its own.
DEFAULT_IFRAME_HEIGHT = 320


def _enabled_flag():
    flag = os.environ.get(ENV_VAR, "")
    return str(flag).strip().lower() in {"1", "true", "yes", "on"}


def allowlisted_block_id():
    """
    The single usage key this prototype may render, or None when unset.
    """
    value = os.environ.get(BLOCK_ID_ENV_VAR, "").strip()
    return value or None


def renderer_enabled(block):
    """
    Fail-closed rollout switch: enabled flag AND an exact usage-key match.

    Separate from the class-selection flag, and never global: a missing or blank
    allow-list, or any other block, keeps the legacy renderer and payloads.
    """
    if not _enabled_flag():
        return False
    allowed = allowlisted_block_id()
    if allowed is None:
        return False
    return str(block.usage_key) == allowed


def requested(data):
    """
    True when an action request asks for the structured payload.
    """
    if data is None:
        return False
    return str(data.get(REQUEST_KEY, "")).strip().lower() in {"1", "true", "yes", "on"}


def should_attach(block, action, data):
    """
    Gate for the structured action response.

    Only the actions this renderer actually performs, only opted-in requests,
    and only the allow-listed block; anything else keeps the legacy payload.
    """
    return action in SUPPORTED_ACTIONS and requested(data) and renderer_enabled(block)


def _choice_label_html(choice):
    """
    Choice label markup, without `<choicehint>` children (hints are feedback, not labels).
    """
    clone = copy.deepcopy(choice)
    for hint in clone.findall(".//choicehint"):
        parent = hint.getparent()
        if parent is not None:
            parent.remove(hint)
    return (clone.text or "") + "".join(etree.tostring(child, encoding="unicode") for child in clone)


def _prompt_html(block, lcp, response, input_id):
    """
    Authored prompt for the response: CAPA's extracted label plus any other
    non-response content still in the problem tree.
    """
    parts = []
    response_data = lcp.problem_data.get(input_id) or {}
    if response_data.get("label"):
        parts.append(str(response_data["label"]))

    response_tags = set(responsetypes.registry.registered_tags())
    input_tags = set(inputtypes.registry.registered_tags())
    for child in lcp.tree:
        if child is response or child.tag in response_tags or child.tag in input_tags:
            continue
        if child.tag == "script":
            continue
        parts.append(etree.tostring(child, encoding="unicode"))

    html = "".join(parts)
    try:
        html = block.runtime.service(block, "replace_urls").replace_urls(html)
    except Exception:  # pylint: disable=broad-exception-caught
        log.exception("prototype react view: replace_urls failed")
    return html


def build_view(block):
    """
    Build the structured view state for a supported single-select problem, else None.
    """
    try:
        lcp = block.lcp
    except Exception:  # pylint: disable=broad-exception-caught
        return None
    if lcp is None:
        return None

    responses = lcp.tree.findall(".//multiplechoiceresponse")
    if len(responses) != 1:
        return None
    response = responses[0]
    choicegroups = response.findall("./choicegroup")
    if len(choicegroups) != 1:
        return None
    choicegroup = choicegroups[0]
    input_id = choicegroup.get("id")
    if not input_id:
        return None
    xml_choices = choicegroup.findall("./choice")
    if len(xml_choices) < 2:
        return None

    selected = (lcp.student_answers or {}).get(input_id, "")
    if isinstance(selected, list):
        selected = selected[0] if selected else ""

    correctness_visible = block.correctness_available()
    status = "unsubmitted"
    message = ""
    hint = ""
    correct_map = lcp.correct_map
    if correct_map is not None and input_id in correct_map:
        if not correctness_visible:
            status = "submitted"
        elif not lcp.has_saved_answers:
            status = correct_map.get_correctness(input_id) or "unsubmitted"
            message = str(correct_map.get_msg(input_id) or "")
        hint = str(correct_map.get_hint(input_id) or "")

    notification_type, notification_message = block._get_answer_notification(  # pylint: disable=protected-access
        render_notifications=True
    )
    score, total = block.get_display_progress()

    response_data = lcp.problem_data.get(input_id) or {}
    descriptions = [
        {"id": description_id, "html": str(description_html)}
        for description_id, description_html in (response_data.get("descriptions") or {}).items()
    ]

    return {
        "schema": VIEW_SCHEMA,
        "block_id": str(block.usage_key),
        "problem_html_id": block.usage_key.html_id(),
        "ajax_url": block.ajax_url,
        "title": block.display_name_with_default,
        "prompt_html": _prompt_html(block, lcp, response, input_id),
        "descriptions": descriptions,
        "input": {
            "id": input_id,
            "name": f"input_{input_id}",
            "type": "radio",
            "value": selected,
        },
        "choices": [
            {
                "id": choice.get("name"),
                "label_html": _choice_label_html(choice),
                "selected": choice.get("name") == selected,
            }
            for choice in xml_choices
        ],
        "status": status,
        "message": message,
        "hint": hint,
        "notification": {
            "type": notification_type or "",
            "message": str(notification_message or ""),
        },
        "attempts": {"used": block.attempts, "allowed": block.max_attempts},
        "grading_method": block.grading_method_display_name(),
        "score": {"earned": score, "possible": total},
        "graded": block.graded,
        "has_saved_answers": bool(lcp.has_saved_answers),
        "closed": block.closed(),
        "buttons": {
            "submit": block.should_enable_submit_button(),
            "submit_label": block.submit_button_name(),
            "reset": bool(block.attempts) and block.should_show_reset_button(),
            "save": block.should_show_save_button(),
            "show_answer": block.answer_available(),
        },
    }


def app_url():
    """
    The configured child-page URL, or None when the prototype is not pointed anywhere.
    """
    value = os.environ.get(APP_URL_ENV_VAR, "").strip()
    return value or None


def parent_origin():
    """
    The configured origin of the page that embeds the child iframe, or None.

    Explicit rather than guessed from a setting or the request: the child page
    only accepts messages from this origin, and only addresses replies to it.
    """
    value = os.environ.get(PARENT_ORIGIN_ENV_VAR, "").strip().rstrip("/")
    if not value:
        return None
    parsed = urlsplit(value)
    if parsed.scheme not in {"http", "https"} or not parsed.netloc:
        return None
    return f"{parsed.scheme}://{parsed.netloc}"


def _app_origin(url):
    """
    The exact origin the child iframe must be served from, or None if unusable.

    The bridge compares every incoming `MessageEvent.origin` against this value and
    uses it as the targetOrigin of every outgoing message, so an unusable setting
    means no iframe and no bridge rather than a wildcard.
    """
    try:
        parsed = urlsplit(url)
    except ValueError:
        return None
    if parsed.scheme not in {"http", "https"} or not parsed.netloc:
        return None
    return f"{parsed.scheme}://{parsed.netloc}"


def build_fragment(block):
    """
    Nested-iframe fragment for the React renderer, or None for the legacy renderer.

    Never raises: a missing setting, an unsupported problem or any error falls back
    to the unchanged legacy view before the learner acts.
    """
    if not renderer_enabled(block):
        return None
    url = app_url()
    if url is None:
        return None
    origin = _app_origin(url)
    if origin is None:
        return None
    embedder_origin = parent_origin()
    if embedder_origin is None:
        return None
    try:
        view = build_view(block)
        if view is None:
            return None
        separator = "&" if "?" in url else "?"
        iframe_url = f"{url}{separator}parentOrigin={quote(embedder_origin, safe='')}"
        fragment = Fragment(
            '<div class="xblock-problem-iframe">'
            f'<iframe class="xblock-problem-iframe-frame" src="{escape(iframe_url, quote=True)}" '
            f'title="{escape(block.display_name_with_default, quote=True)}" '
            f'style="width: 100%; height: {DEFAULT_IFRAME_HEIGHT}px; border: 0; display: block;">'
            "</iframe>"
            "</div>"
        )
        fragment.add_javascript_url(
            block.runtime.local_resource_url(block, "public/js/ProblemIframeBridge.js")
        )
        fragment.initialize_js(
            "ProblemIframeBridge",
            {"view": view, "childOrigin": origin, "blockId": str(block.usage_key)},
        )
        return fragment
    except Exception:  # pylint: disable=broad-exception-caught
        log.exception("prototype nested iframe failed; falling back to legacy HTML")
        return None


def attach_to_response(block, result):
    """
    Swap the legacy HTML keys for the structured view, for opted-in requests only.
    Returns True when the structured payload was attached.
    """
    if not renderer_enabled(block):
        return False
    view = build_view(block)
    if view is None:
        return False
    result.pop("contents", None)
    result.pop("html", None)
    result[REQUEST_KEY] = view
    return True


