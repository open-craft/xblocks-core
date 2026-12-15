"""
PROTOTYPE ONLY (throwaway branch prototype/option-a-structured-inputs).

Question: can the five basic CAPA controls emit learner-safe structured data
from the existing InputType construction/state without Django template HTML
generation, while CAPA remains the only owner of grading and learner state?

This module intentionally serializes only allow-listed fields from the real
InputType objects produced by LoncapaProblem._build_input(). It never reads
raw XML attributes/answers and never calls InputType.get_html().
"""
from __future__ import annotations

from xblock_problem.capa import inputtypes

SCHEMA = "capa-structured-prototype/1"

SUPPORTED_INPUT_TAGS = frozenset(
    {
        "choicegroup",
        "radiogroup",
        "checkboxgroup",
        "optioninput",
        "textline",
        "formulaequationinput",
    }
)


def _str(value):
    """Render CAPA's str/Markup values as plain JSON strings."""
    return "" if value is None else str(value)


def _plain(value):
    """Convert CAPA answer state (str/list/tuple/dict/Markup) into plain JSON."""
    if value is None:
        return None
    if isinstance(value, (list, tuple)):
        return [_plain(item) for item in value]
    if isinstance(value, dict):
        return {_str(key): _plain(item) for key, item in value.items()}
    return _str(value)


def _response_content(input_obj):
    """
    Authored prompt/description content that CAPA already extracted into
    problem_data for this input. These are author copy strings (which may
    contain authored rich text), not rendered input templates.
    """
    data = input_obj.response_data or {}
    descriptions = data.get("descriptions") or {}
    if hasattr(descriptions, "items"):
        description_items = [
            {"id": _str(description_id), "content": _str(description_text)}
            for description_id, description_text in descriptions.items()
        ]
    else:
        description_items = []
    return {
        "label": _str(data.get("label")),
        "descriptions": description_items,
    }


def _status(input_obj):
    status = inputtypes.Status(input_obj.status, input_obj.capa_system.i18n.gettext)
    return {
        "value": _str(input_obj.status),
        "display_name": _str(status.display_name),
        "class_name": _str(status.classname),
        "tooltip": _str(status.display_tooltip),
    }


def _feedback(input_obj):
    return {
        "message": _str(input_obj.msg),
        "hint": _str(input_obj.hint),
        "hintmode": input_obj.hintmode,
    }


def _choice_group(input_obj):
    value = input_obj.value
    is_radio = input_obj.html_input_type == "radio"
    choices = []
    for choice_id, choice_label in input_obj.choices:
        label = _str(choice_label)
        # Refuse authored hint markup in the choice label for this simple spike.
        if "<choicehint" in label or "<compoundhint" in label:
            raise NotImplementedError("choice hints are outside the simple prototype scope")
        selected = choice_id == value if is_radio else choice_id in (value or [])
        choices.append(
            {
                "id": _str(choice_id),
                "label": label,
                "selected": bool(selected),
            }
        )
    return {
        "kind": "single_select" if is_radio else "checkboxes",
        "name": f"input_{input_obj.input_id}{input_obj.suffix}",
        "input_type": input_obj.html_input_type,
        "choices": choices,
        "show_correctness": _str(input_obj.loaded_attributes.get("show_correctness")),
        "submitted_message": _str(input_obj.loaded_attributes.get("submitted_message")),
        "value": _plain(value),
    }


def _option_input(input_obj):
    options = [
        {"id": _str(option_id), "label": _str(option_description)}
        for option_id, option_description in input_obj.loaded_attributes["options"]
    ]
    extra = input_obj._extra_context()  # pylint: disable=protected-access
    return {
        "kind": "dropdown",
        "name": f"input_{input_obj.input_id}",
        "input_type": "select",
        "options": options,
        "placeholder": _str(extra.get("default_option_text")),
        "inline": bool(input_obj.loaded_attributes.get("inline")),
        "value": _plain(input_obj.value),
    }


def _textline(input_obj):
    attrs = input_obj.loaded_attributes
    return {
        "kind": "text",
        "name": f"input_{input_obj.input_id}",
        "input_type": "text",
        "size": _plain(attrs.get("size")),
        "inline": bool(attrs.get("inline")),
        "hidden": bool(attrs.get("hidden")),
        "trailing_text": _str(attrs.get("trailing_text")),
        "math_preview": bool(input_obj.do_math),
        "preprocessor": _plain(input_obj.preprocessor),
        "value": _plain(input_obj.value),
    }


def _formula_equation_input(input_obj):
    attrs = input_obj.loaded_attributes
    extra = input_obj._extra_context()  # pylint: disable=protected-access
    return {
        "kind": "numeric",
        "name": f"input_{input_obj.input_id}",
        "input_type": "formulaequationinput",
        "size": _plain(attrs.get("size")),
        "inline": bool(attrs.get("inline")),
        "trailing_text": _str(attrs.get("trailing_text")),
        "math_preview": True,
        "preview": {
            "dispatch": "preview_formcalc",
            "previewer": _str(extra.get("previewer")),
            "preview_id": f"input_{input_obj.input_id}_preview",
        },
        "value": _plain(input_obj.value),
    }


_SERIALIZERS = {
    "choicegroup": _choice_group,
    "radiogroup": _choice_group,
    "checkboxgroup": _choice_group,
    "optioninput": _option_input,
    "textline": _textline,
    "formulaequationinput": _formula_equation_input,
}


def _serialize_input(input_obj):
    if input_obj.tag not in SUPPORTED_INPUT_TAGS:
        raise NotImplementedError(f"unsupported input tag for prototype: {input_obj.tag}")
    serializer = _SERIALIZERS[input_obj.tag]
    result = {
        "id": _str(input_obj.input_id),
        "tag": _str(input_obj.tag),
        "response": _response_content(input_obj),
        "status": _status(input_obj),
        "feedback": _feedback(input_obj),
    }
    result.update(serializer(input_obj))
    return result


def build_structured_view(problem):
    """
    Build the structured prototype view for a LoncapaProblem.

    Uses the same LoncapaProblem._build_input() shared with legacy _extract_html,
    so status/feedback/hint and input construction are identical. Unsupported
    input tags fail closed instead of emitting a partial view.
    """
    inputs = []
    for node in problem.tree.iter():
        if not isinstance(node.tag, str):
            continue
        if node.tag in inputtypes.registry.registered_tags():
            input_obj = problem._build_input(node)  # pylint: disable=protected-access
            inputs.append(_serialize_input(input_obj))
    if not inputs:
        raise ValueError("no supported CAPA inputs found")
    score = problem.calculate_score()
    return {
        "schema": SCHEMA,
        "problem_id": _str(problem.problem_id),
        "inputs": inputs,
        "score": {"earned": score["score"], "possible": score["total"]},
        "has_saved_answers": bool(problem.has_saved_answers),
    }

