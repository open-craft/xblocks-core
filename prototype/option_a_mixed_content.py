#!/usr/bin/env python3
"""
PROTOTYPE ONLY (throwaway branch prototype/option-a-mixed-content).

Focused mixed-content spike continuing Option A on top of 7cb27f8.

Question: can ordered authored prose + image + multiple CAPA questions with
different controls + trailing content be emitted without widget HTML generation,
using existing input construction/state and existing CAPA grading, and what
fails at the edges (nested/variable/unsupported content, visibility)?

Run inside the Tutor dev LMS container with scratch source via temp dir:

    cd /openedx/edx-platform
    DJANGO_SETTINGS_MODULE=lms.envs.tutor.development \
    PYTHONPATH="$tmp/src" /openedx/venv/bin/python "$tmp/prototype/option_a_mixed_content.py"

No database, course, learner, or persistent state is used.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import sys
from unittest.mock import patch

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "test_settings")

import django  # noqa: E402

django.setup()

from xblock_problem.capa import inputtypes, responsetypes  # noqa: E402
from xblock_problem.capa.capa_problem import LoncapaProblem  # noqa: E402
from xblock_problem.capa.tests.helpers import (  # noqa: E402
    capa_render_template,
    mock_capa_block,
    mock_capa_system,
    new_loncapa_problem,
)

INPUT_IDS = ["1_2_1", "1_3_1", "1_4_1", "1_5_1", "1_6_1"]
EXPECTED_KINDS = ["single_select", "dropdown", "checkboxes", "text", "numeric"]


def mixed_xml():
    return """
        <problem>
            <p>Read the <strong>instructions</strong> and study the diagram.</p>
            <img src="/static/images/diagram.png" alt="A labeled diagram"/>
            <p>Answer all five questions in order.</p>
            <multiplechoiceresponse>
                <label>Which color is the sky?</label>
                <choicegroup>
                    <choice correct="false">Green</choice>
                    <choice correct="true">Blue</choice>
                </choicegroup>
            </multiplechoiceresponse>
            <p>Next, choose the dropdown answer.</p>
            <optionresponse>
                <label>Pick the color of the sea.</label>
                <optioninput options="('Red','Blue')" correct="Blue"/>
            </optionresponse>
            <div class="callout">
                <p>Check all that apply below.</p>
                <choiceresponse>
                    <label>Select the prime numbers.</label>
                    <checkboxgroup>
                        <choice correct="true">2</choice>
                        <choice correct="true">3</choice>
                        <choice correct="false">4</choice>
                    </checkboxgroup>
                </choiceresponse>
            </div>
            <stringresponse answer="vulnerable" type="ci">
                <label>Once predictable, we become what?</label>
                <textline size="20"/>
            </stringresponse>
            <numericalresponse answer="137">
                <label>Enter the requested number.</label>
                <formulaequationinput size="20"/>
            </numericalresponse>
            <p>Trailing note: review your work <img src="/static/images/footer.png" alt="Footer mark"/> before submitting.</p>
        </problem>
    """


CORRECT = {
    "1_2_1": "choice_1",
    "1_3_1": "Blue",
    "1_4_1": ["choice_0", "choice_1"],
    "1_5_1": "vulnerable",
    "1_6_1": "137",
}
WRONG = {
    "1_2_1": "choice_0",
    "1_3_1": "Red",
    "1_4_1": ["choice_0"],
    "1_5_1": "safe",
    "1_6_1": "138",
}

VISIBLE_ORDER = [
    "Read the",
    "instructions",
    "and study the diagram.",
    "diagram.png",
    "A labeled diagram",
    "Answer all five questions in order.",
    "Which color is the sky?",
    "Green",
    "Blue",
    "Next, choose the dropdown answer.",
    "Pick the color of the sea.",
    "Red",
    "Check all that apply below.",
    "Select the prime numbers.",
    "<div>2</div>",
    "<div>3</div>",
    "<div>4</div>",
    "Once predictable, we become what?",
    "Enter the requested number.",
    "Trailing note: review your work",
    "footer.png",
    "Footer mark",
    "before submitting.",
]


def guard_render_template(template, context):  # pylint: disable=unused-argument
    raise AssertionError(f"structured path called render_template({template!r})")


def new_structured_problem(xml, problem_id="1", block=None):
    system = mock_capa_system(guard_render_template)
    return LoncapaProblem(
        xml,
        id=problem_id,
        seed=723,
        capa_system=system,
        capa_block=block or mock_capa_block(),
        extract_tree=False,
    )


class _guarded_context:
    def __init__(self, function):
        self.function = function

    def __enter__(self):
        self.patchers = [
            patch.object(
                inputtypes.InputTypeBase,
                "get_html",
                side_effect=AssertionError("structured path called InputTypeBase.get_html"),
            ),
            patch.object(
                LoncapaProblem,
                "get_html",
                side_effect=AssertionError("structured path called LoncapaProblem.get_html"),
            ),
            patch.object(
                LoncapaProblem,
                "_extract_html",
                side_effect=AssertionError("structured path called LoncapaProblem._extract_html"),
            ),
            patch.object(
                responsetypes.LoncapaResponse,
                "render_html",
                side_effect=AssertionError("structured path called LoncapaResponse.render_html"),
            ),
        ]
        for patcher in self.patchers:
            patcher.start()
        return self.function

    def __exit__(self, exc_type, exc, tb):
        for patcher in reversed(self.patchers):
            patcher.stop()
        return False


def banned_keys_in(value):
    banned = {"correct", "answer", "correct_answer", "correct_choices", "correctness", "solution"}
    found = []
    if isinstance(value, dict):
        for key, item in value.items():
            if str(key) in banned:
                found.append(str(key))
            found.extend(banned_keys_in(item))
    elif isinstance(value, list):
        for item in value:
            found.extend(banned_keys_in(item))
    return found


def flatten_content(items):
    for item in items:
        yield item
        if item["kind"] == "response":
            yield from flatten_content(item["children"])
        elif item["kind"] == "element":
            yield from flatten_content(item["children"])


def assert_no_answers_or_xml(sample_name, view, pre_grade=True):
    serialized = json.dumps(view, sort_keys=True)
    found = banned_keys_in(view)
    assert not found, f"{sample_name}: banned answer keys: {found}"
    markers = [
        "<problem",
        "<choice",
        "<optioninput",
        "<textline",
        "<formulaequationinput",
        "<numericalresponse",
        "<stringresponse",
        "<multiplechoiceresponse",
        "<choiceresponse",
        "<label",
        "correct=",
        "answer=",
    ]
    hits = [marker for marker in markers if marker in serialized]
    assert not hits, f"{sample_name}: raw XML/answer markup leaked: {hits}"
    if pre_grade:
        for secret in ("vulnerable", "137"):
            assert secret not in serialized, f"{sample_name}: secret {secret!r} leaked pre-grade"
    return serialized


def assert_mixed_view(view):
    inputs = view["inputs"]
    assert [inp["id"] for inp in inputs] == INPUT_IDS, [inp["id"] for inp in inputs]
    assert [inp["kind"] for inp in inputs] == EXPECTED_KINDS, [inp["kind"] for inp in inputs]
    assert view["schema"] == "capa-structured-prototype/2"
    assert view["score"] == {"earned": 0, "possible": 5}

    top = view["content"]
    top_kinds = [(item["kind"], item.get("tag", item.get("response_id", ""))) for item in top]
    assert top_kinds == [
        ("element", "p"),
        ("image", ""),
        ("element", "p"),
        ("response", "1_1"),
        ("element", "p"),
        ("response", "1_2"),
        ("element", "div"),
        ("response", "1_4"),
        ("response", "1_5"),
        ("element", "p"),
    ], top_kinds

    flat = list(flatten_content(view["content"]))
    # Ordered content tree carries nested inline markup/text/image and input items.
    intro = top[0]
    assert [child["kind"] for child in intro["children"]] == ["text", "element", "text"]
    assert intro["children"][0]["text"] == "Read the "
    assert intro["children"][1]["tag"] == "strong"
    assert intro["children"][1]["children"][0]["text"] == "instructions"
    assert intro["children"][2]["text"] == " and study the diagram."
    images = [item for item in flat if item["kind"] == "image"]
    assert [(img["src"], img["alt"]) for img in images] == [
        ("/static/images/diagram.png", "A labeled diagram"),
        ("/static/images/footer.png", "Footer mark"),
    ]
    callout = top[6]
    assert callout["attributes"] == {"class": "callout"}
    assert [child["kind"] for child in callout["children"]] == ["element", "response"]
    assert callout["children"][1]["response_id"] == "1_3"
    # Input items in content order match top-level inputs order.
    content_inputs = [item["input"] for item in flat if item["kind"] == "input"]
    assert [inp["id"] for inp in content_inputs] == INPUT_IDS
    assert [inp["kind"] for inp in content_inputs] == EXPECTED_KINDS
    # Trailing p contains inline image + tail text after the image.
    trailing = top[-1]
    assert [child["kind"] for child in trailing["children"]] == ["text", "image", "text"]
    assert trailing["children"][0]["text"] == "Trailing note: review your work "
    assert trailing["children"][2]["text"] == " before submitting."
    return {
        "top_level": [list(item) for item in top_kinds],
        "input_ids": [inp["id"] for inp in inputs],
        "kinds": [inp["kind"] for inp in inputs],
        "image_srcs": [img["src"] for img in images],
    }


def assert_legacy_order(legacy_html):
    positions = []
    for fragment in VISIBLE_ORDER:
        pos = legacy_html.find(fragment)
        assert pos >= 0, f"legacy HTML missing {fragment!r}"
        positions.append(pos)
    assert positions == sorted(positions), "legacy HTML content order changed"
    return True


def run_full():
    result = {"mixed": {}, "probes": []}
    xml = mixed_xml()

    with _guarded_context(None):
        problem = new_structured_problem(xml)
        view = problem.get_structured_view()
        serialized_pre = assert_no_answers_or_xml("mixed", view, pre_grade=True)
        structure = assert_mixed_view(view)

        problem.grade_answers(dict(WRONG))
        wrong_correctness = {iid: problem.correct_map.get_correctness(iid) for iid in INPUT_IDS}
        wrong_score = problem.calculate_score()
        assert all(value == "incorrect" for value in wrong_correctness.values()), wrong_correctness
        assert wrong_score == {"score": 0, "total": 5}, wrong_score
        wrong_view = problem.get_structured_view()
        assert_no_answers_or_xml("mixed-wrong", wrong_view, pre_grade=False)
        assert all(inp["status"]["value"] == "incorrect" for inp in wrong_view["inputs"])
        assert wrong_view["score"] == {"earned": 0, "possible": 5}

        problem_ok = new_structured_problem(xml)
        problem_ok.grade_answers(dict(CORRECT))
        ok_correctness = {iid: problem_ok.correct_map.get_correctness(iid) for iid in INPUT_IDS}
        ok_score = problem_ok.calculate_score()
        assert all(value == "correct" for value in ok_correctness.values()), ok_correctness
        assert ok_score == {"score": 5, "total": 5}, ok_score
        ok_view = problem_ok.get_structured_view()
        assert_no_answers_or_xml("mixed-correct", ok_view, pre_grade=False)
        assert all(inp["status"]["value"] == "correct" for inp in ok_view["inputs"])
        assert ok_view["score"] == {"earned": 5, "possible": 5}

        preview_problem = new_structured_problem(xml)
        preview_problem.get_structured_view()
        preview_ok = preview_problem.handle_input_ajax(
            {
                "input_id": "1_6_1",
                "dispatch": "preview_formcalc",
                "formula": "3/4",
                "request_start": 42,
            }
        )
        preview_bad = preview_problem.handle_input_ajax(
            {
                "input_id": "1_6_1",
                "dispatch": "preview_formcalc",
                "formula": "3+",
                "request_start": 42,
            }
        )
        assert preview_ok.get("preview") == "\\frac{3}{4}", preview_ok
        assert preview_bad.get("error"), preview_bad

    legacy_problem = new_loncapa_problem(xml, use_capa_render_template=True)
    legacy_html = legacy_problem.get_html()
    assert_legacy_order(legacy_html)

    result["mixed"] = {
        "input_ids": structure["input_ids"],
        "kinds": structure["kinds"],
        "top_level": structure["top_level"],
        "image_srcs": structure["image_srcs"],
        "wrong": {"statuses": wrong_correctness, "score": wrong_view["score"]},
        "correct": {"statuses": ok_correctness, "score": ok_view["score"]},
        "preview": {"ok": preview_ok, "bad": preview_bad},
        "render_guards": [
            "capa_system.render_template",
            "InputTypeBase.get_html",
            "LoncapaProblem.get_html",
            "LoncapaProblem._extract_html",
            "LoncapaResponse.render_html",
        ],
        "structured_sha256": hashlib.sha256(serialized_pre.encode()).hexdigest()[:16],
        "legacy_order_matches": True,
        "legacy_html_sha256": hashlib.sha256(legacy_html.encode()).hexdigest()[:16],
        "legacy_html_len": len(legacy_html),
    }

    result["probes"] = run_probes()
    print(json.dumps(result, sort_keys=True, indent=2))


def record_probe(probes, name, fn):
    try:
        probes.append({"name": name, "outcome": fn()})
    except Exception as exc:  # pylint: disable=broad-exception-caught
        probes.append({"name": name, "outcome": "unexpected_exception", "error": f"{type(exc).__name__}: {exc}"})


def run_probes():
    probes = []

    # 1. Built-in context variable in authored prose + response label.
    def variable_probe():
        xml = """
            <problem>
                <p>Welcome $anonymous_student_id</p>
                <stringresponse answer="ok">
                    <label>Answer as $anonymous_student_id</label>
                    <textline/>
                </stringresponse>
            </problem>
        """
        problem = new_structured_problem(xml)
        view = problem.get_structured_view()
        prose_parts = []
        for item in flatten_content(view["content"]):
            if item["kind"] == "element" and item.get("tag") == "p":
                prose_parts.extend(
                    child["text"] for child in item["children"] if child["kind"] == "text"
                )
        prose = "".join(prose_parts)
        label = view["inputs"][0]["response"]["label"]
        legacy = new_loncapa_problem(xml, use_capa_render_template=True).get_html()
        return {
            "prose_text": prose,
            "input_label": label,
            "legacy_contains_substitution": "Welcome student" in legacy and "Answer as student" in legacy,
            "structured_contains_substitution": "student" in prose and "student" in label,
        }

    record_probe(probes, "builtin_variable_substitution", variable_probe)

    # 2. Nested wrapper with response inside (same pattern as mixed sample div).
    def nested_probe():
        xml = """
            <problem>
                <div class="panel">
                    <p>Before</p>
                    <stringresponse answer="ok">
                        <label>Inside</label>
                        <textline/>
                    </stringresponse>
                    <p>After</p>
                </div>
            </problem>
        """
        problem = new_structured_problem(xml)
        view = problem.get_structured_view()
        assert view["content"][0]["kind"] == "element"
        assert view["content"][0]["tag"] == "div"
        child_kinds = [child["kind"] for child in view["content"][0]["children"] if child["kind"] != "text"]
        return {"container_tag": "div", "child_order": child_kinds, "nested_response_order_preserved": child_kinds == ["element", "response", "element"]}

    record_probe(probes, "nested_wrapper_with_response", nested_probe)

    # 3. Unsupported custom renderer (<math>) must fail closed, not leak raw XML.
    def unsupported_math_probe():
        xml = """
            <problem>
                <p>Inline <math>$x^2$</math> expression</p>
                <stringresponse answer="ok">
                    <label>Answer</label>
                    <textline/>
                </stringresponse>
            </problem>
        """
        try:
            new_structured_problem(xml).get_structured_view()
        except NotImplementedError as exc:
            return {"fail_closed": True, "error": str(exc)}
        raise AssertionError("math custom renderer should have failed closed")

    record_probe(probes, "unsupported_custom_math", unsupported_math_probe)

    # 4. Unsupported input tag (imageinput) must fail closed.
    def unsupported_input_probe():
        xml = """
            <problem>
                <imageresponse>
                    <imageinput src="/static/img.png" width="10" height="10" rectangle="(1,1)-(2,2)"/>
                </imageresponse>
            </problem>
        """
        try:
            new_structured_problem(xml).get_structured_view()
        except NotImplementedError as exc:
            return {"fail_closed": True, "error": str(exc)}
        raise AssertionError("imageinput should have failed closed")

    record_probe(probes, "unsupported_image_input", unsupported_input_probe)

    # 5. JavaScript script content is outside structured prototype scope.
    def javascript_script_probe():
        xml = """
            <problem>
                <script type="text/javascript">function(){}</script>
                <stringresponse answer="ok">
                    <label>Answer</label>
                    <textline/>
                </stringresponse>
            </problem>
        """
        try:
            new_structured_problem(xml).get_structured_view()
        except NotImplementedError as exc:
            return {"fail_closed": True, "error": str(exc)}
        raise AssertionError("javascript script should have failed closed")

    record_probe(probes, "unsupported_javascript_script", javascript_script_probe)

    # 6. Visibility: show_correctness="never" hides status in legacy HTML but
    # structured status/score still expose correctness after grading.
    def show_correctness_never_probe():
        xml = """
            <problem>
                <multiplechoiceresponse>
                    <label>Pick one.</label>
                    <choicegroup show_correctness="never">
                        <choice correct="false">No</choice>
                        <choice correct="true">Yes</choice>
                    </choicegroup>
                </multiplechoiceresponse>
            </problem>
        """
        problem = new_structured_problem(xml)
        problem.grade_answers({"1_2_1": "choice_1"})
        view = problem.get_structured_view()
        legacy_problem = new_loncapa_problem(xml, use_capa_render_template=True)
        legacy_problem.grade_answers({"1_2_1": "choice_1"})
        legacy_html = legacy_problem.get_html()
        legacy_hides = "choicegroup_correct" not in legacy_html and ">correct<" not in legacy_html
        structured_leaks = view["inputs"][0]["status"]["value"] == "correct" or view["score"]["earned"] == 1
        return {
            "show_correctness": view["inputs"][0].get("show_correctness"),
            "structured_status": view["inputs"][0]["status"]["value"],
            "structured_score": view["score"],
            "legacy_hides_correctness": legacy_hides,
            "structured_leaks_correctness": structured_leaks,
        }

    record_probe(probes, "visibility_show_correctness_never", show_correctness_never_probe)

    # 7. Visibility: block correctness_available=False suppresses status/hint
    # via shared state, but top-level score still exposes earned points.
    def correctness_withheld_probe():
        xml = """
            <problem>
                <multiplechoiceresponse>
                    <label>Pick one.</label>
                    <choicegroup>
                        <choice correct="false">No</choice>
                        <choice correct="true">Yes</choice>
                    </choicegroup>
                </multiplechoiceresponse>
            </problem>
        """
        block = mock_capa_block()
        block.correctness_available = lambda: False
        problem = new_structured_problem(xml, block=block)
        problem.grade_answers({"1_2_1": "choice_1"})
        view = problem.get_structured_view()
        return {
            "structured_status": view["inputs"][0]["status"]["value"],
            "structured_feedback": view["inputs"][0]["feedback"],
            "structured_score": view["score"],
            "status_withheld": view["inputs"][0]["status"]["value"] == "submitted",
            "score_still_exposed": view["score"]["earned"] == 1,
        }

    record_probe(probes, "visibility_correctness_available_false", correctness_withheld_probe)

    # 8. Visibility: has_saved_answers suppresses status/message via shared
    # state, but score remains exposed in the prototype payload.
    def saved_answers_probe():
        xml = """
            <problem>
                <stringresponse answer="vulnerable" type="ci">
                    <label>Once predictable, we become what?</label>
                    <textline/>
                </stringresponse>
            </problem>
        """
        problem = new_structured_problem(xml)
        problem.grade_answers({"1_2_1": "vulnerable"})
        problem.has_saved_answers = True
        view = problem.get_structured_view()
        return {
            "structured_status": view["inputs"][0]["status"]["value"],
            "structured_message": view["inputs"][0]["feedback"]["message"],
            "structured_score": view["score"],
            "status_and_message_suppressed": view["inputs"][0]["status"]["value"] == "unsubmitted"
            and view["inputs"][0]["feedback"]["message"] == "",
            "score_still_exposed": view["score"]["earned"] == 1,
        }

    record_probe(probes, "visibility_has_saved_answers", saved_answers_probe)

    return probes


def emit_legacy_html():
    print(json.dumps({"mixed": new_loncapa_problem(mixed_xml(), use_capa_render_template=True).get_html()}, sort_keys=True))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--legacy-html", action="store_true", help="emit legacy HTML JSON for parity comparison")
    args = parser.parse_args()
    if args.legacy_html:
        emit_legacy_html()
        return
    run_full()


if __name__ == "__main__":
    sys.exit(main())

