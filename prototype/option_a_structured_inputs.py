#!/usr/bin/env python3
"""
PROTOTYPE ONLY (throwaway branch prototype/option-a-structured-inputs).

Runnable Python spike for the backend Option A question:

Can all five basic CAPA controls (single select, checkboxes, dropdown, text,
numeric with math preview) use the existing InputType construction/state and
existing CAPA grading to emit learner-safe structured data without Django
template HTML generation?

Run inside the Tutor dev LMS container (scratch source via temp dir/PYTHONPATH):

    cd /openedx/edx-platform
    DJANGO_SETTINGS_MODULE=lms.envs.tutor.development \
    PYTHONPATH=/tmp/xblocks_option_a/src \
    /openedx/venv/bin/python /tmp/xblocks_option_a/prototype/option_a_structured_inputs.py

No database, course, learner, or persistent state is used; everything is in-memory.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import sys
from unittest.mock import patch

# Allow running from repo root with test_settings too; in Tutor the env sets this.
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "test_settings")

import django  # noqa: E402

django.setup()

from xblock_problem.capa import inputtypes  # noqa: E402
from xblock_problem.capa.capa_problem import LoncapaProblem  # noqa: E402
from xblock_problem.capa.tests.helpers import (  # noqa: E402
    capa_render_template,
    mock_capa_block,
    mock_capa_system,
    new_loncapa_problem,
)

INPUT_ID = "1_2_1"


def sample_problems():
    """Five simple samples, one per basic CAPA control shape."""
    return [
        {
            "name": "single_select",
            "xml": """
                <problem>
                    <multiplechoiceresponse>
                        <label>Which color is the sky?</label>
                        <choicegroup>
                            <choice correct="false">Green</choice>
                            <choice correct="true">Blue</choice>
                        </choicegroup>
                    </multiplechoiceresponse>
                </problem>
            """,
            "correct": {"1_2_1": "choice_1"},
            "wrong": {"1_2_1": "choice_0"},
            "expected_kind": "single_select",
            "secret": None,
            "visible_text": ["Which color is the sky?", "Green", "Blue"],
        },
        {
            "name": "checkboxes",
            "xml": """
                <problem>
                    <choiceresponse>
                        <label>Select the prime numbers.</label>
                        <checkboxgroup>
                            <choice correct="true">2</choice>
                            <choice correct="true">3</choice>
                            <choice correct="false">4</choice>
                        </checkboxgroup>
                    </choiceresponse>
                </problem>
            """,
            "correct": {"1_2_1": ["choice_0", "choice_1"]},
            "wrong": {"1_2_1": ["choice_0"]},
            "expected_kind": "checkboxes",
            "secret": None,
            "visible_text": ["Select the prime numbers.", "2", "3", "4"],
        },
        {
            "name": "dropdown",
            "xml": """
                <problem>
                    <optionresponse>
                        <label>Choose the animal.</label>
                        <optioninput options="('Cat','Dog')" correct="Dog"/>
                    </optionresponse>
                </problem>
            """,
            "correct": {"1_2_1": "Dog"},
            "wrong": {"1_2_1": "Cat"},
            "expected_kind": "dropdown",
            "secret": None,
            "visible_text": ["Choose the animal.", "Cat", "Dog"],
        },
        {
            "name": "text",
            "xml": """
                <problem>
                    <stringresponse answer="vulnerable" type="ci">
                        <label>Once we become predictable, we become ______?</label>
                        <textline size="20"/>
                    </stringresponse>
                </problem>
            """,
            "correct": {"1_2_1": "vulnerable"},
            "wrong": {"1_2_1": "safe"},
            "expected_kind": "text",
            "secret": "vulnerable",
            "visible_text": ["Once we become predictable, we become ______?"],
        },
        {
            "name": "numeric_math_preview",
            "xml": """
                <problem>
                    <numericalresponse answer="137">
                        <label>Enter the requested number.</label>
                        <formulaequationinput size="20"/>
                    </numericalresponse>
                </problem>
            """,
            "correct": {"1_2_1": "137"},
            "wrong": {"1_2_1": "138"},
            "expected_kind": "numeric",
            "secret": "137",
            "visible_text": ["Enter the requested number."],
        },
    ]


def guard_render_template(template, context):  # pylint: disable=unused-argument
    raise AssertionError(f"structured path called render_template({template!r})")


def new_structured_problem(xml, problem_id="1", guard=True):
    """Create a real LoncapaProblem with extract_tree=False (no legacy HTML built)."""
    system = mock_capa_system(guard_render_template if guard else capa_render_template)
    return LoncapaProblem(
        xml,
        id=problem_id,
        seed=723,
        capa_system=system,
        capa_block=mock_capa_block(),
        extract_tree=False,
    )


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


def assert_learner_safe(sample, view, pre_grade=True):
    serialized = json.dumps(view, sort_keys=True)
    found_keys = banned_keys_in(view)
    assert not found_keys, f"{sample['name']}: banned answer keys in view: {found_keys}"
    raw_xml_markers = [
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
    hits = [marker for marker in raw_xml_markers if marker in serialized]
    assert not hits, f"{sample['name']}: raw XML/answer markup leaked: {hits}"
    secret = sample.get("secret")
    if secret and pre_grade:
        assert secret not in serialized, f"{sample['name']}: correct answer {secret!r} leaked before grading"
    # Ensure choices/options are present where expected, with no correctness flags.
    inp = view["inputs"][0]
    assert inp["id"] == INPUT_ID, (sample["name"], inp["id"])
    assert inp["kind"] == sample["expected_kind"], (sample["name"], inp["kind"])
    return serialized


def check_legacy_contains(sample, html):
    assert f'name="input_{INPUT_ID}' in html, f"{sample['name']}: legacy input name missing"
    for text in sample["visible_text"]:
        assert text in html, f"{sample['name']}: legacy HTML missing visible text {text!r}"


def run_full():
    results = {"samples": [], "preview": None, "legacy_comparison": "see --legacy-html diff"}
    for sample in sample_problems():
        # 1. Structured path under a render guard: no render_template/get_html calls.
        with patch.object(
            inputtypes.InputTypeBase,
            "get_html",
            side_effect=AssertionError("structured path called InputType.get_html"),
        ), patch.object(
            LoncapaProblem,
            "get_html",
            side_effect=AssertionError("structured path called LoncapaProblem.get_html"),
        ):
            problem = new_structured_problem(sample["xml"], guard=True)
            assert not hasattr(problem, "extracted_tree"), "extract_tree=False should skip _extract_html"
            view = problem.get_structured_view()
            serialized_pre = assert_learner_safe(sample, view)
            assert view["inputs"][0]["status"]["value"] == "unsubmitted"
            assert view["inputs"][0]["value"] == ""

            # 2. Actual wrong grading through existing CAPA grader.
            problem.grade_answers(dict(sample["wrong"]))
            wrong_map = problem.correct_map
            wrong_correctness = wrong_map.get_correctness(INPUT_ID)
            wrong_score = problem.calculate_score()
            assert wrong_correctness == "incorrect", (sample["name"], wrong_correctness)
            assert wrong_score["score"] == 0 and wrong_score["total"] == 1, (sample["name"], wrong_score)
            wrong_view = problem.get_structured_view()
            assert_learner_safe(sample, wrong_view, pre_grade=False)
            assert wrong_view["inputs"][0]["status"]["value"] == "incorrect", (
                sample["name"],
                wrong_view["inputs"][0]["status"],
            )
            assert wrong_view["score"] == {"earned": 0, "possible": 1}, (sample["name"], wrong_view["score"], wrong_score)

            # 3. Actual correct grading through existing CAPA grader (fresh in-memory problem).
            problem_ok = new_structured_problem(sample["xml"], guard=True)
            problem_ok.grade_answers(dict(sample["correct"]))
            ok_correctness = problem_ok.correct_map.get_correctness(INPUT_ID)
            ok_score = problem_ok.calculate_score()
            assert ok_correctness == "correct", (sample["name"], ok_correctness)
            assert ok_score["score"] == 1 and ok_score["total"] == 1, (sample["name"], ok_score)
            ok_view = problem_ok.get_structured_view()
            assert_learner_safe(sample, ok_view, pre_grade=False)
            assert ok_view["inputs"][0]["status"]["value"] == "correct", (
                sample["name"],
                ok_view["inputs"][0]["status"],
            )
            assert ok_view["score"] == {"earned": 1, "possible": 1}, (sample["name"], ok_view["score"], ok_score)

            # 4. Structured input object also serves existing preview AJAX (numeric sample).
            if sample["name"] == "numeric_math_preview":
                preview_ok = problem.handle_input_ajax(
                    {
                        "input_id": INPUT_ID,
                        "dispatch": "preview_formcalc",
                        "formula": "3/4",
                        "request_start": 42,
                    }
                )
                preview_bad = problem.handle_input_ajax(
                    {
                        "input_id": INPUT_ID,
                        "dispatch": "preview_formcalc",
                        "formula": "3+",
                        "request_start": 42,
                    }
                )
                assert preview_ok.get("request_start") == 42
                assert preview_ok.get("preview"), preview_ok
                assert not preview_ok.get("error"), preview_ok
                assert preview_bad.get("error"), preview_bad
                results["preview"] = {"ok": preview_ok, "bad": preview_bad}

        # 5. Legacy HTML path still renders with Django templates and same input shape.
        legacy_problem = new_loncapa_problem(sample["xml"], use_capa_render_template=True)
        legacy_html = legacy_problem.get_html()
        check_legacy_contains(sample, legacy_html)

        inp = view["inputs"][0]
        results["samples"].append(
            {
                "name": sample["name"],
                "input_id": inp["id"],
                "kind": inp["kind"],
                "structured_keys": sorted(inp.keys()),
                "wrong_status": wrong_view["inputs"][0]["status"]["value"],
                "wrong_score": wrong_view["score"],
                "correct_status": ok_view["inputs"][0]["status"]["value"],
                "correct_score": ok_view["score"],
                "structured_sha256": hashlib.sha256(serialized_pre.encode()).hexdigest()[:16],
                "legacy_html_sha256": hashlib.sha256(legacy_html.encode()).hexdigest()[:16],
            }
        )

    print(json.dumps(results, sort_keys=True, indent=2))


def emit_legacy_html():
    out = {}
    for sample in sample_problems():
        problem = new_loncapa_problem(sample["xml"], use_capa_render_template=True)
        out[sample["name"]] = problem.get_html()
    print(json.dumps(out, sort_keys=True))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--legacy-html", action="store_true", help="emit legacy HTML JSON for comparison")
    parser.add_argument("--dump-structured", action="store_true", help="print full structured views")
    args = parser.parse_args()
    if args.legacy_html:
        emit_legacy_html()
        return
    if args.dump_structured:
        views = {}
        for sample in sample_problems():
            p = new_structured_problem(sample["xml"], guard=True)
            views[sample["name"]] = p.get_structured_view()
        print(json.dumps(views, sort_keys=True, indent=2))
        return
    run_full()


if __name__ == "__main__":
    sys.exit(main())

