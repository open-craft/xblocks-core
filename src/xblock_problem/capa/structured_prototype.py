"""
PROTOTYPE ONLY (throwaway branch prototype/option-a-mixed-content).

Continues the Option A spike on top of 7cb27f8: preserve ordered authored
content (prose, images, nested wrappers, trailing content) around multiple
structured controls while reusing CAPA input construction/state and grading.

This module intentionally serializes only allow-listed fields from the real
InputType objects produced by LoncapaProblem._build_input(). It never reads
raw XML attributes/answers and never calls InputType.get_html().
"""
from __future__ import annotations

from xblock_problem.capa import customrender, inputtypes
from xblock_problem.capa.capa_problem import html_problem_semantics, html_transforms
from xblock_problem.capa.util import contextualize_text

SCHEMA = "capa-structured-prototype/2"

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


def _walk_authored(node, problem):
    """Serialize one authored (non-CAPA) element subtree as structured content."""
    if node.tag == "img":
        attrs = {str(key): _str(value) for key, value in node.attrib.items()}
        return [
            {
                "kind": "image",
                "src": attrs.pop("src", ""),
                "alt": attrs.pop("alt", ""),
                "attributes": attrs,
            }
        ]
    mapped_tag = html_transforms.get(node.tag, {}).get("tag", node.tag)
    item = {
        "kind": "element",
        "tag": _str(mapped_tag),
        "attributes": {str(key): _str(value) for key, value in node.attrib.items()},
        "children": _walk_children(node, problem),
    }
    if mapped_tag != node.tag:
        item["source_tag"] = _str(node.tag)
    return [item]


def _text_item(text):
    if not text:
        return None
    # Ignore pretty-printing whitespace/newlines between XML block elements.
    if not text.strip() and "\n" in text:
        return None
    return {"kind": "text", "text": _str(text)}


def _walk_children(parent, problem):
    items = []
    text_item = _text_item(parent.text)
    if text_item is not None:
        items.append(text_item)
    for child in parent:
        if isinstance(child.tag, str):
            items.extend(_walk_node(child, problem))
        tail_item = _text_item(child.tail)
        if tail_item is not None:
            items.append(tail_item)
    return items


def _walk_node(node, problem):
    if not isinstance(node.tag, str):
        return []
    if node.tag == "script":
        if "javascript" in (node.get("type") or ""):
            raise NotImplementedError("javascript script content is outside the prototype scope")
        return []
    if node.tag in html_problem_semantics:
        return []
    if node.tag in inputtypes.registry.registered_tags():
        input_obj = problem._build_input(node)  # pylint: disable=protected-access
        return [
            {
                "kind": "input",
                "input_id": _str(input_obj.input_id),
                "input": _serialize_input(input_obj),
            }
        ]
    if node in problem.responders:
        return [
            {
                "kind": "response",
                "response_id": _str(node.get("id")),
                "children": _walk_children(node, problem),
            }
        ]
    if node.tag in customrender.registry.registered_tags():
        raise NotImplementedError(f"custom renderer tag is outside the prototype scope: {node.tag}")
    return _walk_authored(node, problem)


def _collect_input_views(items):
    for item in items:
        if item["kind"] == "input":
            yield item["input"]
        elif item["kind"] == "response":
            yield from _collect_input_views(item["children"])
        elif item["kind"] == "element":
            yield from _collect_input_views(item["children"])


def _contextualize(value, context):
    if isinstance(value, str):
        return contextualize_text(value, context)
    if isinstance(value, list):
        return [_contextualize(item, context) for item in value]
    if isinstance(value, dict):
        return {key: _contextualize(item, context) for key, item in value.items()}
    return value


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
    Build the ordered structured prototype view for a LoncapaProblem.

    Uses the same LoncapaProblem._build_input() shared with legacy _extract_html,
    so status/feedback/hint and input construction are identical. Unsupported
    input tags/custom renderers fail closed instead of emitting a partial view.
    """
    content = _walk_children(problem.tree, problem)
    inputs = list(_collect_input_views(content))
    if not inputs:
        raise ValueError("no supported CAPA inputs found")
    score = problem.calculate_score()
    view = {
        "schema": SCHEMA,
        "problem_id": _str(problem.problem_id),
        "content": content,
        "inputs": inputs,
        "score": {"earned": score["score"], "possible": score["total"]},
        "has_saved_answers": bool(problem.has_saved_answers),
    }
    return _contextualize(view, problem.context)

