import { $ as e, A as t, B as n, C as r, D as i, F as a, G as o, H as s, I as c, J as l, K as u, L as d, M as f, N as p, O as m, P as h, Q as g, R as _, S as v, T as y, U as b, V as x, W as S, X as C, Y as w, Z as T, _ as E, at as D, b as O, c as k, ct as A, d as j, dt as M, et as N, f as ee, ft as te, g as P, i as ne, it as re, j as ie, k as F, l as ae, lt as I, n as L, nt as R, o as oe, ot as z, p as se, pt as ce, q as le, r as ue, rt as de, s as fe, st as pe, t as me, tt as he, u as ge, ut as _e, v as ve, w as ye, x as be, y as xe, z as Se } from "./i18n-D21vpQHf.js";
// ../../../node_modules/@openedx/paragon/dist/ActionRow/index.js
var B = /* @__PURE__ */ ce(M()), V = /* @__PURE__ */ ce(e());
function Ce({ as: e = "div", isStacked: t = !1, children: n, ...r }) {
	return /*#__PURE__*/ B.createElement(e, {
		...r,
		className: (0, V.default)(r.className, {
			"pgn__action-row": !t,
			"pgn__action-row-stacked": t
		})
	}, n);
}
Ce.Spacer = function() {
	return /*#__PURE__*/ B.createElement("span", { className: "pgn__action-row-spacer" });
};
// ../../../node_modules/react-bootstrap/esm/Collapse.js
var we = [
	"onEnter",
	"onEntering",
	"onEntered",
	"onExit",
	"onExiting",
	"className",
	"children",
	"dimension",
	"getDimensionValue"
], Te, Ee = {
	height: ["marginTop", "marginBottom"],
	width: ["marginLeft", "marginRight"]
};
function De(e, t) {
	var n = t["offset" + e[0].toUpperCase() + e.slice(1)], r = Ee[e];
	return n + parseInt(l(t, r[0]), 10) + parseInt(l(t, r[1]), 10);
}
var Oe = (Te = {}, Te[s] = "collapse", Te[b] = "collapsing", Te[x] = "collapsing", Te[n] = "collapse show", Te), ke = {
	in: !1,
	timeout: 300,
	mountOnEnter: !1,
	unmountOnExit: !1,
	appear: !1,
	getDimensionValue: De
}, Ae = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.onEnter, r = e.onEntering, i = e.onEntered, a = e.onExit, o = e.onExiting, s = e.className, c = e.children, l = e.dimension, u = l === void 0 ? "height" : l, f = e.getDimensionValue, p = f === void 0 ? De : f, m = T(e, we), h = typeof u == "function" ? u() : u, v = (0, B.useMemo)(function() {
		return _(function(e) {
			e.style[h] = "0";
		}, n);
	}, [h, n]), y = (0, B.useMemo)(function() {
		return _(function(e) {
			var t = "scroll" + h[0].toUpperCase() + h.slice(1);
			e.style[h] = e[t] + "px";
		}, r);
	}, [h, r]), b = (0, B.useMemo)(function() {
		return _(function(e) {
			e.style[h] = null;
		}, i);
	}, [h, i]), x = (0, B.useMemo)(function() {
		return _(function(e) {
			e.style[h] = p(h, e) + "px", d(e);
		}, a);
	}, [
		a,
		p,
		h
	]), C = (0, B.useMemo)(function() {
		return _(function(e) {
			e.style[h] = null;
		}, o);
	}, [h, o]);
	return /*#__PURE__*/ B.createElement(S, g({
		ref: t,
		addEndListener: Se
	}, m, {
		"aria-expanded": m.role ? m.in : null,
		onEnter: v,
		onEntering: y,
		onEntered: b,
		onExit: x,
		onExiting: C
	}), function(e, t) {
		return /*#__PURE__*/ B.cloneElement(c, g({}, t, { className: (0, V.default)(s, c.props.className, Oe[e], h === "width" && "width") }));
	});
});
Ae.defaultProps = ke;
// ../../../node_modules/dom-helpers/esm/camelize.js
var je = /-(.)/g;
function Me(e) {
	return e.replace(je, function(e, t) {
		return t.toUpperCase();
	});
}
// ../../../node_modules/react-bootstrap/esm/createWithBsPrefix.js
var Ne = [
	"className",
	"bsPrefix",
	"as"
], Pe = function(e) {
	return e[0].toUpperCase() + Me(e).slice(1);
};
function Fe(e, t) {
	var n = t === void 0 ? {} : t, r = n.displayName, i = r === void 0 ? Pe(e) : r, a = n.Component, o = n.defaultProps, s = /*#__PURE__*/ B.forwardRef(function(t, n) {
		var r = t.className, i = t.bsPrefix, o = t.as, s = o === void 0 ? a || "div" : o, c = T(t, Ne), l = w(i, e);
		return /*#__PURE__*/ B.createElement(s, g({
			ref: n,
			className: (0, V.default)(r, l)
		}, c));
	});
	return s.defaultProps = o, s.displayName = i, s;
}
// ../../../node_modules/prop-types-extra/lib/utils/createChainableTypeChecker.js
var Ie = /* @__PURE__ */ te(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = n;
	function n(e) {
		function t(t, n, r, i, a, o) {
			var s = i || "<<anonymous>>", c = o || r;
			if (n[r] == null) return t ? /* @__PURE__ */ Error("Required " + a + " `" + c + "` was not specified in `" + s + "`.") : null;
			var l = [...arguments].slice(6);
			return e.apply(void 0, [
				n,
				r,
				s,
				a,
				c
			].concat(l));
		}
		var n = t.bind(null, !1);
		return n.isRequired = t.bind(null, !0), n;
	}
	t.exports = e.default;
})), Le = /* @__PURE__ */ te(((e, t) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.default = i;
	var n = r(Ie());
	function r(e) {
		return e && e.__esModule ? e : { default: e };
	}
	function i() {
		var e = [...arguments];
		function t() {
			var t = [...arguments], n = null;
			return e.forEach(function(e) {
				if (n == null) {
					var r = e.apply(void 0, t);
					r != null && (n = r);
				}
			}), n;
		}
		return (0, n.default)(t);
	}
	t.exports = e.default;
})), H = /* @__PURE__ */ ce(le()), Re = [
	"as",
	"className",
	"type",
	"tooltip"
], ze = {
	type: H.default.string,
	tooltip: H.default.bool,
	as: H.default.elementType
}, Be = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.as, r = n === void 0 ? "div" : n, i = e.className, a = e.type, o = a === void 0 ? "valid" : a, s = e.tooltip, c = s !== void 0 && s, l = T(e, Re);
	return /*#__PURE__*/ B.createElement(r, g({}, l, {
		ref: t,
		className: (0, V.default)(i, o + "-" + (c ? "tooltip" : "feedback"))
	}));
});
Be.displayName = "Feedback", Be.propTypes = ze;
// ../../../node_modules/react-bootstrap/esm/FormContext.js
var Ve = /*#__PURE__*/ B.createContext({ controlId: void 0 }), He = [
	"id",
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"type",
	"isValid",
	"isInvalid",
	"isStatic",
	"as"
], Ue = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.id, r = e.bsPrefix, i = e.bsCustomPrefix, a = e.className, o = e.type, s = o === void 0 ? "checkbox" : o, c = e.isValid, l = c !== void 0 && c, u = e.isInvalid, d = u !== void 0 && u, f = e.isStatic, p = e.as, m = p === void 0 ? "input" : p, h = T(e, He), _ = (0, B.useContext)(Ve), v = _.controlId, y = _.custom ? [i, "custom-control-input"] : [r, "form-check-input"], b = y[0], x = y[1];
	return r = w(b, x), /*#__PURE__*/ B.createElement(m, g({}, h, {
		ref: t,
		type: s,
		id: n || v,
		className: (0, V.default)(a, r, l && "is-valid", d && "is-invalid", f && "position-static")
	}));
});
Ue.displayName = "FormCheckInput";
// ../../../node_modules/react-bootstrap/esm/FormCheckLabel.js
var We = [
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"htmlFor"
], Ge = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.bsCustomPrefix, i = e.className, a = e.htmlFor, o = T(e, We), s = (0, B.useContext)(Ve), c = s.controlId, l = s.custom ? [r, "custom-control-label"] : [n, "form-check-label"], u = l[0], d = l[1];
	return n = w(u, d), /*#__PURE__*/ B.createElement("label", g({}, o, {
		ref: t,
		htmlFor: a || c,
		className: (0, V.default)(i, n)
	}));
});
Ge.displayName = "FormCheckLabel", Le();
var Ke = [
	"id",
	"bsPrefix",
	"bsCustomPrefix",
	"inline",
	"disabled",
	"isValid",
	"isInvalid",
	"feedbackTooltip",
	"feedback",
	"className",
	"style",
	"title",
	"type",
	"label",
	"children",
	"custom",
	"as"
], qe = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.id, r = e.bsPrefix, i = e.bsCustomPrefix, a = e.inline, o = a !== void 0 && a, s = e.disabled, c = s !== void 0 && s, l = e.isValid, u = l !== void 0 && l, d = e.isInvalid, f = d !== void 0 && d, p = e.feedbackTooltip, m = p !== void 0 && p, h = e.feedback, _ = e.className, v = e.style, y = e.title, b = y === void 0 ? "" : y, x = e.type, S = x === void 0 ? "checkbox" : x, C = e.label, E = e.children, D = e.custom, O = e.as, k = O === void 0 ? "input" : O, A = T(e, Ke), j = S === "switch" || D, M = j ? [i, "custom-control"] : [r, "form-check"], N = M[0], ee = M[1];
	r = w(N, ee);
	var te = (0, B.useContext)(Ve).controlId, P = (0, B.useMemo)(function() {
		return {
			controlId: n || te,
			custom: j
		};
	}, [
		te,
		j,
		n
	]), ne = j || C != null && C !== !1 && !E, re = /*#__PURE__*/ B.createElement(Ue, g({}, A, {
		type: S === "switch" ? "checkbox" : S,
		ref: t,
		isValid: u,
		isInvalid: f,
		isStatic: !ne,
		disabled: c,
		as: k
	}));
	return /*#__PURE__*/ B.createElement(Ve.Provider, { value: P }, /*#__PURE__*/ B.createElement("div", {
		style: v,
		className: (0, V.default)(_, r, j && "custom-" + S, o && r + "-inline")
	}, E || /*#__PURE__*/ B.createElement(B.Fragment, null, re, ne && /*#__PURE__*/ B.createElement(Ge, { title: b }, C), (u || f) && /*#__PURE__*/ B.createElement(Be, {
		type: u ? "valid" : "invalid",
		tooltip: m
	}, h))));
});
qe.displayName = "FormCheck", qe.Input = Ue, qe.Label = Ge;
// ../../../node_modules/react-bootstrap/esm/FormFileInput.js
var Je = [
	"id",
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"isValid",
	"isInvalid",
	"lang",
	"as"
], Ye = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.id, r = e.bsPrefix, i = e.bsCustomPrefix, a = e.className, o = e.isValid, s = e.isInvalid, c = e.lang, l = e.as, u = l === void 0 ? "input" : l, d = T(e, Je), f = (0, B.useContext)(Ve), p = f.controlId, m = f.custom, h = "file", _ = m ? [i, "custom-file-input"] : [r, "form-control-file"], v = _[0], y = _[1];
	return r = w(v, y), /*#__PURE__*/ B.createElement(u, g({}, d, {
		ref: t,
		id: n || p,
		type: h,
		lang: c,
		className: (0, V.default)(a, r, o && "is-valid", s && "is-invalid")
	}));
});
Ye.displayName = "FormFileInput";
// ../../../node_modules/react-bootstrap/esm/FormFileLabel.js
var Xe = [
	"bsPrefix",
	"bsCustomPrefix",
	"className",
	"htmlFor"
], Ze = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.bsCustomPrefix, i = e.className, a = e.htmlFor, o = T(e, Xe), s = (0, B.useContext)(Ve), c = s.controlId, l = s.custom ? [r, "custom-file-label"] : [n, "form-file-label"], u = l[0], d = l[1];
	return n = w(u, d), /*#__PURE__*/ B.createElement("label", g({}, o, {
		ref: t,
		htmlFor: a || c,
		className: (0, V.default)(i, n),
		"data-browse": o["data-browse"]
	}));
});
Ze.displayName = "FormFileLabel";
// ../../../node_modules/react-bootstrap/esm/FormFile.js
var Qe = [
	"id",
	"bsPrefix",
	"bsCustomPrefix",
	"disabled",
	"isValid",
	"isInvalid",
	"feedbackTooltip",
	"feedback",
	"className",
	"style",
	"label",
	"children",
	"custom",
	"lang",
	"data-browse",
	"as",
	"inputAs"
], $e = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.id, r = e.bsPrefix, i = e.bsCustomPrefix, a = e.disabled, o = a !== void 0 && a, s = e.isValid, c = s !== void 0 && s, l = e.isInvalid, u = l !== void 0 && l, d = e.feedbackTooltip, f = d !== void 0 && d, p = e.feedback, m = e.className, h = e.style, _ = e.label, v = e.children, y = e.custom, b = e.lang, x = e["data-browse"], S = e.as, C = S === void 0 ? "div" : S, E = e.inputAs, D = E === void 0 ? "input" : E, O = T(e, Qe), k = y ? [i, "custom"] : [r, "form-file"], A = k[0], j = k[1];
	r = w(A, j);
	var M = "file", N = (0, B.useContext)(Ve).controlId, ee = (0, B.useMemo)(function() {
		return {
			controlId: n || N,
			custom: y
		};
	}, [
		N,
		y,
		n
	]), te = _ != null && _ !== !1 && !v, P = /*#__PURE__*/ B.createElement(Ye, g({}, O, {
		ref: t,
		isValid: c,
		isInvalid: u,
		disabled: o,
		as: D,
		lang: b
	}));
	return /*#__PURE__*/ B.createElement(Ve.Provider, { value: ee }, /*#__PURE__*/ B.createElement(C, {
		style: h,
		className: (0, V.default)(m, r, y && "custom-" + M)
	}, v || /*#__PURE__*/ B.createElement(B.Fragment, null, y ? /*#__PURE__*/ B.createElement(B.Fragment, null, P, te && /*#__PURE__*/ B.createElement(Ze, { "data-browse": x }, _)) : /*#__PURE__*/ B.createElement(B.Fragment, null, te && /*#__PURE__*/ B.createElement(Ze, null, _), P), (c || u) && /*#__PURE__*/ B.createElement(Be, {
		type: c ? "valid" : "invalid",
		tooltip: f
	}, p))));
});
$e.displayName = "FormFile", $e.Input = Ye, $e.Label = Ze, a();
var et = [
	"bsPrefix",
	"bsCustomPrefix",
	"type",
	"size",
	"htmlSize",
	"id",
	"className",
	"isValid",
	"isInvalid",
	"plaintext",
	"readOnly",
	"custom",
	"as"
], tt = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.bsCustomPrefix, i = e.type, a = e.size, o = e.htmlSize, s = e.id, c = e.className, l = e.isValid, u = l !== void 0 && l, d = e.isInvalid, f = d !== void 0 && d, p = e.plaintext, m = e.readOnly, h = e.custom, _ = e.as, v = _ === void 0 ? "input" : _, y = T(e, et), b = (0, B.useContext)(Ve).controlId, x = h ? [r, "custom"] : [n, "form-control"], S = x[0], C = x[1];
	n = w(S, C);
	var E;
	if (p) {
		var D;
		E = (D = {}, D[n + "-plaintext"] = !0, D);
	} else if (i === "file") {
		var O;
		E = (O = {}, O[n + "-file"] = !0, O);
	} else if (i === "range") {
		var k;
		E = (k = {}, k[n + "-range"] = !0, k);
	} else if (v === "select" && h) {
		var A;
		E = (A = {}, A[n + "-select"] = !0, A[n + "-select-" + a] = a, A);
	} else {
		var j;
		E = (j = {}, j[n] = !0, j[n + "-" + a] = a, j);
	}
	return /*#__PURE__*/ B.createElement(v, g({}, y, {
		type: i,
		size: o,
		ref: t,
		readOnly: m,
		id: s || b,
		className: (0, V.default)(c, E, u && "is-valid", f && "is-invalid")
	}));
});
tt.displayName = "FormControl";
var nt = Object.assign(tt, { Feedback: Be }), rt = [
	"bsPrefix",
	"className",
	"children",
	"controlId",
	"as"
], it = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.className, i = e.children, a = e.controlId, o = e.as, s = o === void 0 ? "div" : o, c = T(e, rt);
	n = w(n, "form-group");
	var l = (0, B.useMemo)(function() {
		return { controlId: a };
	}, [a]);
	return /*#__PURE__*/ B.createElement(Ve.Provider, { value: l }, /*#__PURE__*/ B.createElement(s, g({}, c, {
		ref: t,
		className: (0, V.default)(r, n)
	}), i));
});
it.displayName = "FormGroup";
// ../../../node_modules/react-bootstrap/esm/FormLabel.js
var at = [
	"as",
	"bsPrefix",
	"column",
	"srOnly",
	"className",
	"htmlFor"
], ot = {
	column: !1,
	srOnly: !1
}, st = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.as, r = n === void 0 ? "label" : n, i = e.bsPrefix, a = e.column, o = e.srOnly, s = e.className, l = e.htmlFor, u = T(e, at), d = (0, B.useContext)(Ve).controlId;
	i = w(i, "form-label");
	var f = "col-form-label";
	typeof a == "string" && (f = f + " " + f + "-" + a);
	var p = (0, V.default)(s, i, o && "sr-only", a && f);
	return l ||= d, a ? /*#__PURE__*/ B.createElement(c, g({
		ref: t,
		as: "label",
		className: p,
		htmlFor: l
	}, u)) : /*#__PURE__*/ B.createElement(r, g({
		ref: t,
		className: p,
		htmlFor: l
	}, u));
});
st.displayName = "FormLabel", st.defaultProps = ot;
// ../../../node_modules/react-bootstrap/esm/FormText.js
var ct = [
	"bsPrefix",
	"className",
	"as",
	"muted"
], lt = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.className, i = e.as, a = i === void 0 ? "small" : i, o = e.muted, s = T(e, ct);
	return n = w(n, "form-text"), /*#__PURE__*/ B.createElement(a, g({}, s, {
		ref: t,
		className: (0, V.default)(r, n, o && "text-muted")
	}));
});
lt.displayName = "FormText";
// ../../../node_modules/react-bootstrap/esm/Switch.js
var ut = /*#__PURE__*/ B.forwardRef(function(e, t) {
	return /*#__PURE__*/ B.createElement(qe, g({}, e, {
		ref: t,
		type: "switch"
	}));
});
ut.displayName = "Switch", ut.Input = qe.Input, ut.Label = qe.Label;
// ../../../node_modules/react-bootstrap/esm/Form.js
var dt = [
	"bsPrefix",
	"inline",
	"className",
	"validated",
	"as"
], ft = Fe("form-row"), pt = { inline: !1 }, mt = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.inline, i = e.className, a = e.validated, o = e.as, s = o === void 0 ? "form" : o, c = T(e, dt);
	return n = w(n, "form"), /*#__PURE__*/ B.createElement(s, g({}, c, {
		ref: t,
		className: (0, V.default)(i, a && "was-validated", r && n + "-inline")
	}));
});
mt.displayName = "Form", mt.defaultProps = pt, mt.Row = ft, mt.Group = it, mt.Control = nt, mt.Check = qe, mt.File = $e, mt.Switch = ut, mt.Label = st, mt.Text = lt;
// ../../../node_modules/react-bootstrap/esm/Container.js
var ht = [
	"bsPrefix",
	"fluid",
	"as",
	"className"
], gt = { fluid: !1 }, _t = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.fluid, i = e.as, a = i === void 0 ? "div" : i, o = e.className, s = T(e, ht), c = w(n, "container"), l = typeof r == "string" ? "-" + r : "-fluid";
	return /*#__PURE__*/ B.createElement(a, g({ ref: t }, s, { className: (0, V.default)(o, r ? "" + c + l : c) }));
});
_t.displayName = "Container", _t.defaultProps = gt;
// ../../../node_modules/dom-helpers/esm/addClass.js
function vt(e, t) {
	e.classList ? e.classList.add(t) : h(e, t) || (typeof e.className == "string" ? e.className = e.className + " " + t : e.setAttribute("class", (e.className && e.className.baseVal || "") + " " + t));
}
// ../../../node_modules/dom-helpers/esm/removeClass.js
function yt(e, t) {
	return e.replace(RegExp("(^|\\s)" + t + "(?:\\s|$)", "g"), "$1").replace(/\s+/g, " ").replace(/^\s*|\s*$/g, "");
}
function bt(e, t) {
	e.classList ? e.classList.remove(t) : typeof e.className == "string" ? e.className = yt(e.className, t) : e.setAttribute("class", yt(e.className && e.className.baseVal || "", t));
}
// ../../../node_modules/react-bootstrap/esm/Spinner.js
var xt = [
	"bsPrefix",
	"variant",
	"animation",
	"size",
	"children",
	"as",
	"className"
], St = /*#__PURE__*/ B.forwardRef(function(e, t) {
	var n = e.bsPrefix, r = e.variant, i = e.animation, a = e.size, o = e.children, s = e.as, c = s === void 0 ? "div" : s, l = e.className, u = T(e, xt);
	n = w(n, "spinner");
	var d = n + "-" + i;
	return /*#__PURE__*/ B.createElement(c, g({ ref: t }, u, { className: (0, V.default)(l, d, a && d + "-" + a, r && "text-" + r) }), o);
});
St.displayName = "Spinner";
// ../../../node_modules/@openedx/paragon/dist/Collapsible/CollapsibleAdvanced.js
var Ct = /*#__PURE__*/ B.createContext(void 0), wt = class extends B.Component {
	static getDerivedStateFromProps(e) {
		return e.open === void 0 ? null : { isOpen: e.open };
	}
	constructor(e) {
		super(e), this.state = { isOpen: e.open === void 0 ? e.defaultOpen ?? !1 : e.open };
	}
	open = () => {
		this.setState({ isOpen: !0 }), this.props.onOpen && this.props.onOpen(), this.props.onToggle && this.props.onToggle(!0);
	};
	close = () => {
		this.setState({ isOpen: !1 }), this.props.onClose && this.props.onClose(), this.props.onToggle && this.props.onToggle(!1);
	};
	toggle = () => {
		this.state.isOpen ? this.close() : this.open();
	};
	render() {
		let { children: e, className: t, unmountOnExit: n = !0, onToggle: r, onOpen: i, onClose: a, open: o, defaultOpen: s, ...c } = this.props;
		return /*#__PURE__*/ B.createElement("div", {
			...c,
			className: (0, V.default)("pgn_collapsible", t, { "is-open": this.state.isOpen })
		}, /*#__PURE__*/ B.createElement(Ct.Provider, { value: {
			isOpen: this.state.isOpen,
			open: this.open,
			close: this.close,
			toggle: this.toggle,
			unmountOnExit: n
		} }, e));
	}
}, Tt = function(e, t) {
	return e && t && t.split(" ").forEach(function(t) {
		return vt(e, t);
	});
}, Et = function(e, t) {
	return e && t && t.split(" ").forEach(function(t) {
		return bt(e, t);
	});
}, Dt = /*#__PURE__*/ function(e) {
	C(t, e);
	function t() {
		var t, n = [...arguments];
		return t = e.call.apply(e, [this].concat(n)) || this, t.appliedClasses = {
			appear: {},
			enter: {},
			exit: {}
		}, t.onEnter = function(e, n) {
			var r = t.resolveArguments(e, n), i = r[0], a = r[1];
			t.removeClasses(i, "exit"), t.addClass(i, a ? "appear" : "enter", "base"), t.props.onEnter && t.props.onEnter(e, n);
		}, t.onEntering = function(e, n) {
			var r = t.resolveArguments(e, n), i = r[0], a = r[1] ? "appear" : "enter";
			t.addClass(i, a, "active"), t.props.onEntering && t.props.onEntering(e, n);
		}, t.onEntered = function(e, n) {
			var r = t.resolveArguments(e, n), i = r[0], a = r[1] ? "appear" : "enter";
			t.removeClasses(i, a), t.addClass(i, a, "done"), t.props.onEntered && t.props.onEntered(e, n);
		}, t.onExit = function(e) {
			var n = t.resolveArguments(e)[0];
			t.removeClasses(n, "appear"), t.removeClasses(n, "enter"), t.addClass(n, "exit", "base"), t.props.onExit && t.props.onExit(e);
		}, t.onExiting = function(e) {
			var n = t.resolveArguments(e)[0];
			t.addClass(n, "exit", "active"), t.props.onExiting && t.props.onExiting(e);
		}, t.onExited = function(e) {
			var n = t.resolveArguments(e)[0];
			t.removeClasses(n, "exit"), t.addClass(n, "exit", "done"), t.props.onExited && t.props.onExited(e);
		}, t.resolveArguments = function(e, n) {
			return t.props.nodeRef ? [t.props.nodeRef.current, e] : [e, n];
		}, t.getClassNames = function(e) {
			var n = t.props.classNames, r = typeof n == "string", i = r && n ? n + "-" : "", a = r ? "" + i + e : n[e];
			return {
				baseClassName: a,
				activeClassName: r ? a + "-active" : n[e + "Active"],
				doneClassName: r ? a + "-done" : n[e + "Done"]
			};
		}, t;
	}
	var n = t.prototype;
	return n.addClass = function(e, t, n) {
		var r = this.getClassNames(t)[n + "ClassName"], i = this.getClassNames("enter").doneClassName;
		t === "appear" && n === "done" && i && (r += " " + i), n === "active" && e && o(e), r && (this.appliedClasses[t][n] = r, Tt(e, r));
	}, n.removeClasses = function(e, t) {
		var n = this.appliedClasses[t], r = n.base, i = n.active, a = n.done;
		this.appliedClasses[t] = {}, r && Et(e, r), i && Et(e, i), a && Et(e, a);
	}, n.render = function() {
		var e = this.props;
		e.classNames;
		var t = T(e, ["classNames"]);
		return /*#__PURE__*/ B.createElement(S, g({}, t, {
			onEnter: this.onEnter,
			onEntered: this.onEntered,
			onEntering: this.onEntering,
			onExit: this.onExit,
			onExiting: this.onExiting,
			onExited: this.onExited
		}));
	}, t;
}(B.Component);
Dt.defaultProps = { classNames: "" }, Dt.propTypes = {};
// ../../../node_modules/@babel/runtime/helpers/esm/assertThisInitialized.js
function Ot(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
// ../../../node_modules/react-transition-group/esm/utils/ChildMapping.js
function kt(e, t) {
	var n = function(e) {
		return t && (0, B.isValidElement)(e) ? t(e) : e;
	}, r = Object.create(null);
	return e && B.Children.map(e, function(e) {
		return e;
	}).forEach(function(e) {
		r[e.key] = n(e);
	}), r;
}
function At(e, t) {
	e ||= {}, t ||= {};
	function n(n) {
		return n in t ? t[n] : e[n];
	}
	var r = Object.create(null), i = [];
	for (var a in e) a in t ? i.length && (r[a] = i, i = []) : i.push(a);
	var o, s = {};
	for (var c in t) {
		if (r[c]) for (o = 0; o < r[c].length; o++) {
			var l = r[c][o];
			s[r[c][o]] = n(l);
		}
		s[c] = n(c);
	}
	for (o = 0; o < i.length; o++) s[i[o]] = n(i[o]);
	return s;
}
function jt(e, t, n) {
	return n[t] == null ? e.props[t] : n[t];
}
function Mt(e, t) {
	return kt(e.children, function(n) {
		return (0, B.cloneElement)(n, {
			onExited: t.bind(null, n),
			in: !0,
			appear: jt(n, "appear", e),
			enter: jt(n, "enter", e),
			exit: jt(n, "exit", e)
		});
	});
}
function Nt(e, t, n) {
	var r = kt(e.children), i = At(t, r);
	return Object.keys(i).forEach(function(a) {
		var o = i[a];
		if ((0, B.isValidElement)(o)) {
			var s = a in t, c = a in r, l = t[a], u = (0, B.isValidElement)(l) && !l.props.in;
			c && (!s || u) ? i[a] = (0, B.cloneElement)(o, {
				onExited: n.bind(null, o),
				in: !0,
				exit: jt(o, "exit", e),
				enter: jt(o, "enter", e)
			}) : !c && s && !u ? i[a] = (0, B.cloneElement)(o, { in: !1 }) : c && s && (0, B.isValidElement)(l) && (i[a] = (0, B.cloneElement)(o, {
				onExited: n.bind(null, o),
				in: l.props.in,
				exit: jt(o, "exit", e),
				enter: jt(o, "enter", e)
			}));
		}
	}), i;
}
// ../../../node_modules/react-transition-group/esm/TransitionGroup.js
var Pt = Object.values || function(e) {
	return Object.keys(e).map(function(t) {
		return e[t];
	});
}, Ft = {
	component: "div",
	childFactory: function(e) {
		return e;
	}
}, It = /*#__PURE__*/ function(e) {
	C(t, e);
	function t(t, n) {
		var r = e.call(this, t, n) || this;
		return r.state = {
			contextValue: { isMounting: !0 },
			handleExited: r.handleExited.bind(Ot(r)),
			firstRender: !0
		}, r;
	}
	var n = t.prototype;
	return n.componentDidMount = function() {
		this.mounted = !0, this.setState({ contextValue: { isMounting: !1 } });
	}, n.componentWillUnmount = function() {
		this.mounted = !1;
	}, t.getDerivedStateFromProps = function(e, t) {
		var n = t.children, r = t.handleExited;
		return {
			children: t.firstRender ? Mt(e, r) : Nt(e, n, r),
			firstRender: !1
		};
	}, n.handleExited = function(e, t) {
		var n = kt(this.props.children);
		e.key in n || (e.props.onExited && e.props.onExited(t), this.mounted && this.setState(function(t) {
			var n = g({}, t.children);
			return delete n[e.key], { children: n };
		}));
	}, n.render = function() {
		var e = this.props, t = e.component, n = e.childFactory, r = T(e, ["component", "childFactory"]), i = this.state.contextValue, a = Pt(this.state.children).map(n);
		return delete r.appear, delete r.enter, delete r.exit, t === null ? /*#__PURE__*/ B.createElement(u.Provider, { value: i }, a) : /*#__PURE__*/ B.createElement(u.Provider, { value: i }, /*#__PURE__*/ B.createElement(t, r, a));
	}, t;
}(B.Component);
It.propTypes = {}, It.defaultProps = Ft;
// ../../../node_modules/@openedx/paragon/dist/TransitionReplace/index.js
var Lt = class extends B.Component {
	constructor(e) {
		super(e), this.state = { height: null }, this.onChildEnter = this.onChildEnter.bind(this), this.onChildEntering = this.onChildEntering.bind(this), this.onChildEntered = this.onChildEntered.bind(this), this.onChildExit = this.onChildExit.bind(this), this.onChildExiting = this.onChildExiting.bind(this), this.onChildExited = this.onChildExited.bind(this);
	}
	onChildEnter(e) {
		this.props.onChildEnter && this.props.onChildEnter(e);
	}
	onChildEntering(e) {
		this.setState({ height: e.offsetHeight }), this.props.onChildEntering && this.props.onChildEntering(e);
	}
	onChildEntered(e) {
		this.setState({ height: null }), this.props.onChildEntered && this.props.onChildEntered(e);
	}
	onChildExit(e) {
		this.setState({ height: e.offsetHeight }), this.props.onChildExit && this.props.onChildExit(e);
	}
	onChildExiting(e) {
		this.props.onChildExiting && this.props.onChildExiting(e);
	}
	onChildExited(e) {
		this.setState({ height: null }), this.props.onChildExited && this.props.onChildExited(e);
	}
	renderChildTransition = (e) => {
		e.key;
		let t = { padding: ".1px 0" }, n = {
			entering: {},
			entered: {},
			exiting: {
				position: "absolute",
				top: 0,
				left: 0,
				right: 0,
				pointerEvents: "none"
			},
			exited: {}
		};
		return /*#__PURE__*/ B.createElement(Dt, {
			timeout: {
				enter: this.props.enterDuration ?? 300,
				exit: this.props.exitDuration ?? 300
			},
			unmountOnExit: !0,
			mountOnEnter: !0,
			onEnter: this.onChildEnter,
			onEntering: this.onChildEntering,
			onEntered: this.onChildEntered,
			onExit: this.onChildExit,
			onExiting: this.onChildExiting,
			onExited: this.onChildExited,
			classNames: this.props.transitionClassNames ?? "pgn__transition-replace"
		}, (r) => /*#__PURE__*/ B.createElement("div", { style: {
			...t,
			...n[r],
			...this.props.transitionStyles?.[r] || {}
		} }, e));
	};
	render() {
		return /*#__PURE__*/ B.createElement(It, {
			className: (0, V.default)("pgn-transition-replace-group", "position-relative", { "overflow-hidden": this.state.height !== null }, this.props.className),
			style: { height: this.state.height ?? void 0 }
		}, B.Children.map(this.props.children, this.renderChildTransition));
	}
}, Rt = /*#__PURE__*/ B.forwardRef(({ children: e, className: n, title: r, styling: i = "card", iconWhenClosed: a = /*#__PURE__*/ B.createElement(t, { src: be }), iconWhenOpen: o = /*#__PURE__*/ B.createElement(t, { src: O }), defaultOpen: s = !1, unmountOnExit: c = !0, ...l }, u) => {
	let d = /*#__PURE__*/ B.isValidElement(r) ? r : /*#__PURE__*/ B.createElement("span", null, r);
	return /*#__PURE__*/ B.createElement(Rt.Advanced, {
		...l,
		defaultOpen: s,
		unmountOnExit: c,
		className: (0, V.default)(n, `collapsible-${i}`),
		ref: u
	}, /*#__PURE__*/ B.createElement(Rt.Trigger, { className: "collapsible-trigger" }, d, (a || o) && /*#__PURE__*/ B.createElement("span", { className: "collapsible-icon" }, /*#__PURE__*/ B.createElement(Rt.Visible, { whenClosed: !0 }, a), /*#__PURE__*/ B.createElement(Rt.Visible, { whenOpen: !0 }, o))), /*#__PURE__*/ B.createElement(Rt.Body, { className: "collapsible-body" }, e));
});
Rt.Advanced = wt, Rt.Body = function({ children: e, transitionWrapper: t, tag: n = "div", ...r }) {
	let { isOpen: i, unmountOnExit: a } = (0, B.useContext)(Ct) || {
		isOpen: !1,
		unmountOnExit: !0
	}, o = /*#__PURE__*/ B.createElement(n, {
		key: "body",
		...r
	}, e), s = i ? o : /*#__PURE__*/ B.createElement("div", { key: "empty" });
	/* istanbul ignore next */
	return t ? /*#__PURE__*/ B.cloneElement(t, {}, s) : a ? /*#__PURE__*/ B.createElement(Lt, null, s) : /*#__PURE__*/ B.createElement(Ae, { in: i }, o);
}, Rt.Trigger = function({ tag: e = "div", children: t, openOnly: n = !1, closeOnly: r = !1, onClick: i, onKeyDown: a, ...o }) {
	let { isOpen: s, open: c, close: l, toggle: u } = (0, B.useContext)(Ct) || {
		isOpen: !1,
		open: () => {},
		close: () => {},
		toggle: () => {}
	}, d = (0, B.useCallback)(() => {
		n ? c() : r ? l() : u();
	}, [
		n,
		c,
		r,
		l,
		u
	]), f = (0, B.useCallback)((e) => {
		i && i(e), d();
	}, [i, d]), p = (0, B.useCallback)((e) => {
		a && a(e), e.key === "Enter" && d();
	}, [a, d]);
	return /*#__PURE__*/ B.createElement(e, {
		...o,
		onClick: f,
		onKeyDown: p,
		role: "button",
		tabIndex: 0,
		"aria-expanded": s
	}, t);
}, Rt.Visible = function({ children: e, whenOpen: t = !1, whenClosed: n = !1 }) {
	let { isOpen: r } = (0, B.useContext)(Ct) || { isOpen: !1 };
	return r && t || !r && n ? /*#__PURE__*/ B.createElement(B.Fragment, null, e) : null;
}, Rt.Context = Ct;
// ../../../node_modules/@openedx/paragon/dist/Container/index.js
var zt = /*#__PURE__*/ function(e) {
	return e.xs = "container-mw-xs", e.sm = "container-mw-sm", e.md = "container-mw-md", e.lg = "container-mw-lg", e.xl = "container-mw-xl", e;
}(zt || {}), Bt = /*#__PURE__*/ (0, B.forwardRef)(({ size: e, children: t, as: n = "div", bsPrefix: r = "container", fluid: i = !0, ...a }, o) => /*#__PURE__*/ B.createElement(_t, {
	...a,
	as: n,
	bsPrefix: r,
	fluid: i,
	ref: o,
	className: (0, V.default)(a.className, e && zt[e])
}, t));
// ../../../node_modules/imask/esm/core/utils.js
function Vt(e) {
	return typeof e == "string" || e instanceof String;
}
function Ht(e) {
	var t;
	return typeof e == "object" && !!e && (e == null || (t = e.constructor) == null ? void 0 : t.name) === "Object";
}
function Ut(e, t) {
	return Array.isArray(t) ? Ut(e, (e, n) => t.includes(n)) : Object.entries(e).reduce((e, n) => {
		let [r, i] = n;
		return t(i, r) && (e[r] = i), e;
	}, {});
}
var U = {
	NONE: "NONE",
	LEFT: "LEFT",
	FORCE_LEFT: "FORCE_LEFT",
	RIGHT: "RIGHT",
	FORCE_RIGHT: "FORCE_RIGHT"
};
function Wt(e) {
	switch (e) {
		case U.LEFT: return U.FORCE_LEFT;
		case U.RIGHT: return U.FORCE_RIGHT;
		default: return e;
	}
}
function Gt(e) {
	return e.replace(/([.*+?^=!:${}()|[\]/\\])/g, "\\$1");
}
function Kt(e, t) {
	if (t === e) return !0;
	let n = Array.isArray(t), r = Array.isArray(e), i;
	if (n && r) {
		if (t.length != e.length) return !1;
		for (i = 0; i < t.length; i++) if (!Kt(t[i], e[i])) return !1;
		return !0;
	}
	if (n != r) return !1;
	if (t && e && typeof t == "object" && typeof e == "object") {
		let n = t instanceof Date, r = e instanceof Date;
		if (n && r) return t.getTime() == e.getTime();
		if (n != r) return !1;
		let a = t instanceof RegExp, o = e instanceof RegExp;
		if (a && o) return t.toString() == e.toString();
		if (a != o) return !1;
		let s = Object.keys(t);
		for (i = 0; i < s.length; i++) if (!Object.prototype.hasOwnProperty.call(e, s[i])) return !1;
		for (i = 0; i < s.length; i++) if (!Kt(e[s[i]], t[s[i]])) return !1;
		return !0;
	}
	return t && e && typeof t == "function" && typeof e == "function" ? t.toString() === e.toString() : !1;
}
// ../../../node_modules/imask/esm/core/action-details.js
var qt = class {
	constructor(e) {
		for (Object.assign(this, e); this.value.slice(0, this.startChangePos) !== this.oldValue.slice(0, this.startChangePos);) --this.oldSelection.start;
		if (this.insertedCount) for (; this.value.slice(this.cursorPos) !== this.oldValue.slice(this.oldSelection.end);) this.value.length - this.cursorPos < this.oldValue.length - this.oldSelection.end ? ++this.oldSelection.end : ++this.cursorPos;
	}
	get startChangePos() {
		return Math.min(this.cursorPos, this.oldSelection.start);
	}
	get insertedCount() {
		return this.cursorPos - this.startChangePos;
	}
	get inserted() {
		return this.value.substr(this.startChangePos, this.insertedCount);
	}
	get removedCount() {
		return Math.max(this.oldSelection.end - this.startChangePos || this.oldValue.length - this.value.length, 0);
	}
	get removed() {
		return this.oldValue.substr(this.startChangePos, this.removedCount);
	}
	get head() {
		return this.value.substring(0, this.startChangePos);
	}
	get tail() {
		return this.value.substring(this.startChangePos + this.insertedCount);
	}
	get removeDirection() {
		return !this.removedCount || this.insertedCount ? U.NONE : (this.oldSelection.end === this.cursorPos || this.oldSelection.start === this.cursorPos) && this.oldSelection.end === this.oldSelection.start ? U.RIGHT : U.LEFT;
	}
};
// ../../../node_modules/imask/esm/core/holder.js
function W(e, t) {
	return new W.InputMask(e, t);
}
// ../../../node_modules/imask/esm/masked/factory.js
function Jt(e) {
	if (e == null) throw Error("mask property should be defined");
	return e instanceof RegExp ? W.MaskedRegExp : Vt(e) ? W.MaskedPattern : e === Date ? W.MaskedDate : e === Number ? W.MaskedNumber : Array.isArray(e) || e === Array ? W.MaskedDynamic : W.Masked && e.prototype instanceof W.Masked ? e : W.Masked && e instanceof W.Masked ? e.constructor : e instanceof Function ? W.MaskedFunction : (console.warn("Mask not found for mask", e), W.Masked);
}
function Yt(e) {
	if (!e) throw Error("Options in not defined");
	if (W.Masked) {
		if (e.prototype instanceof W.Masked) return { mask: e };
		let { mask: t = void 0, ...n } = e instanceof W.Masked ? { mask: e } : Ht(e) && e.mask instanceof W.Masked ? e : {};
		if (t) {
			let e = t.mask;
			return {
				...Ut(t, (e, t) => !t.startsWith("_")),
				mask: t.constructor,
				_mask: e,
				...n
			};
		}
	}
	return Ht(e) ? { ...e } : { mask: e };
}
function Xt(e) {
	if (W.Masked && e instanceof W.Masked) return e;
	let t = Yt(e), n = Jt(t.mask);
	if (!n) throw Error("Masked class is not found for provided mask " + t.mask + ", appropriate module needs to be imported manually before creating mask.");
	return t.mask === n && delete t.mask, t._mask && (t.mask = t._mask, delete t._mask), new n(t);
}
W.createMask = Xt;
// ../../../node_modules/imask/esm/controls/mask-element.js
var Zt = class {
	get selectionStart() {
		let e;
		try {
			e = this._unsafeSelectionStart;
		} catch {}
		return e ?? this.value.length;
	}
	get selectionEnd() {
		let e;
		try {
			e = this._unsafeSelectionEnd;
		} catch {}
		return e ?? this.value.length;
	}
	select(e, t) {
		if (!(e == null || t == null || e === this.selectionStart && t === this.selectionEnd)) try {
			this._unsafeSelect(e, t);
		} catch {}
	}
	get isActive() {
		return !1;
	}
};
W.MaskElement = Zt;
// ../../../node_modules/imask/esm/controls/html-mask-element.js
var Qt = 90, $t = 89, en = class extends Zt {
	constructor(e) {
		super(), this.input = e, this._onKeydown = this._onKeydown.bind(this), this._onInput = this._onInput.bind(this), this._onBeforeinput = this._onBeforeinput.bind(this), this._onCompositionEnd = this._onCompositionEnd.bind(this);
	}
	get rootElement() {
		var e;
		return (e = this.input).getRootNode?.call(e) ?? document;
	}
	get isActive() {
		return this.input === this.rootElement.activeElement;
	}
	bindEvents(e) {
		this.input.addEventListener("keydown", this._onKeydown), this.input.addEventListener("input", this._onInput), this.input.addEventListener("beforeinput", this._onBeforeinput), this.input.addEventListener("compositionend", this._onCompositionEnd), this.input.addEventListener("drop", e.drop), this.input.addEventListener("click", e.click), this.input.addEventListener("focus", e.focus), this.input.addEventListener("blur", e.commit), this._handlers = e;
	}
	_onKeydown(e) {
		if (this._handlers.redo && (e.keyCode === Qt && e.shiftKey && (e.metaKey || e.ctrlKey) || e.keyCode === $t && e.ctrlKey)) return e.preventDefault(), this._handlers.redo(e);
		if (this._handlers.undo && e.keyCode === Qt && (e.metaKey || e.ctrlKey)) return e.preventDefault(), this._handlers.undo(e);
		e.isComposing || this._handlers.selectionChange(e);
	}
	_onBeforeinput(e) {
		if (e.inputType === "historyUndo" && this._handlers.undo) return e.preventDefault(), this._handlers.undo(e);
		if (e.inputType === "historyRedo" && this._handlers.redo) return e.preventDefault(), this._handlers.redo(e);
	}
	_onCompositionEnd(e) {
		this._handlers.input(e);
	}
	_onInput(e) {
		e.isComposing || this._handlers.input(e);
	}
	unbindEvents() {
		this.input.removeEventListener("keydown", this._onKeydown), this.input.removeEventListener("input", this._onInput), this.input.removeEventListener("beforeinput", this._onBeforeinput), this.input.removeEventListener("compositionend", this._onCompositionEnd), this.input.removeEventListener("drop", this._handlers.drop), this.input.removeEventListener("click", this._handlers.click), this.input.removeEventListener("focus", this._handlers.focus), this.input.removeEventListener("blur", this._handlers.commit), this._handlers = {};
	}
};
W.HTMLMaskElement = en;
// ../../../node_modules/imask/esm/controls/html-input-mask-element.js
var tn = class extends en {
	constructor(e) {
		super(e), this.input = e;
	}
	get _unsafeSelectionStart() {
		return this.input.selectionStart == null ? this.value.length : this.input.selectionStart;
	}
	get _unsafeSelectionEnd() {
		return this.input.selectionEnd;
	}
	_unsafeSelect(e, t) {
		this.input.setSelectionRange(e, t);
	}
	get value() {
		return this.input.value;
	}
	set value(e) {
		this.input.value = e;
	}
};
W.HTMLMaskElement = en;
// ../../../node_modules/imask/esm/controls/html-contenteditable-mask-element.js
var nn = class extends en {
	get _unsafeSelectionStart() {
		let e = this.rootElement, t = e.getSelection && e.getSelection(), n = t && t.anchorOffset, r = t && t.focusOffset;
		return r == null || n == null || n < r ? n : r;
	}
	get _unsafeSelectionEnd() {
		let e = this.rootElement, t = e.getSelection && e.getSelection(), n = t && t.anchorOffset, r = t && t.focusOffset;
		return r == null || n == null || n > r ? n : r;
	}
	_unsafeSelect(e, t) {
		if (!this.rootElement.createRange) return;
		let n = this.rootElement.createRange();
		n.setStart(this.input.firstChild || this.input, e), n.setEnd(this.input.lastChild || this.input, t);
		let r = this.rootElement, i = r.getSelection && r.getSelection();
		i && (i.removeAllRanges(), i.addRange(n));
	}
	get value() {
		return this.input.textContent || "";
	}
	set value(e) {
		this.input.textContent = e;
	}
};
W.HTMLContenteditableMaskElement = nn;
// ../../../node_modules/imask/esm/controls/input-history.js
var rn = class e {
	constructor() {
		this.states = [], this.currentIndex = 0;
	}
	get currentState() {
		return this.states[this.currentIndex];
	}
	get isEmpty() {
		return this.states.length === 0;
	}
	push(t) {
		this.currentIndex < this.states.length - 1 && (this.states.length = this.currentIndex + 1), this.states.push(t), this.states.length > e.MAX_LENGTH && this.states.shift(), this.currentIndex = this.states.length - 1;
	}
	go(e) {
		return this.currentIndex = Math.min(Math.max(this.currentIndex + e, 0), this.states.length - 1), this.currentState;
	}
	undo() {
		return this.go(-1);
	}
	redo() {
		return this.go(1);
	}
	clear() {
		this.states.length = 0, this.currentIndex = 0;
	}
};
rn.MAX_LENGTH = 100, W.InputMask = class {
	constructor(e, t) {
		this.el = e instanceof Zt ? e : e.isContentEditable && e.tagName !== "INPUT" && e.tagName !== "TEXTAREA" ? new nn(e) : new tn(e), this.masked = Xt(t), this._listeners = {}, this._value = "", this._unmaskedValue = "", this._rawInputValue = "", this.history = new rn(), this._saveSelection = this._saveSelection.bind(this), this._onInput = this._onInput.bind(this), this._onChange = this._onChange.bind(this), this._onDrop = this._onDrop.bind(this), this._onFocus = this._onFocus.bind(this), this._onClick = this._onClick.bind(this), this._onUndo = this._onUndo.bind(this), this._onRedo = this._onRedo.bind(this), this.alignCursor = this.alignCursor.bind(this), this.alignCursorFriendly = this.alignCursorFriendly.bind(this), this._bindEvents(), this.updateValue(), this._onChange();
	}
	maskEquals(e) {
		return e == null || this.masked?.maskEquals(e);
	}
	get mask() {
		return this.masked.mask;
	}
	set mask(e) {
		if (this.maskEquals(e)) return;
		if (!(e instanceof W.Masked) && this.masked.constructor === Jt(e)) {
			this.masked.updateOptions({ mask: e });
			return;
		}
		let t = e instanceof W.Masked ? e : Xt({ mask: e });
		t.unmaskedValue = this.masked.unmaskedValue, this.masked = t;
	}
	get value() {
		return this._value;
	}
	set value(e) {
		this.value !== e && (this.masked.value = e, this.updateControl("auto"));
	}
	get unmaskedValue() {
		return this._unmaskedValue;
	}
	set unmaskedValue(e) {
		this.unmaskedValue !== e && (this.masked.unmaskedValue = e, this.updateControl("auto"));
	}
	get rawInputValue() {
		return this._rawInputValue;
	}
	set rawInputValue(e) {
		this.rawInputValue !== e && (this.masked.rawInputValue = e, this.updateControl(), this.alignCursor());
	}
	get typedValue() {
		return this.masked.typedValue;
	}
	set typedValue(e) {
		this.masked.typedValueEquals(e) || (this.masked.typedValue = e, this.updateControl("auto"));
	}
	get displayValue() {
		return this.masked.displayValue;
	}
	_bindEvents() {
		this.el.bindEvents({
			selectionChange: this._saveSelection,
			input: this._onInput,
			drop: this._onDrop,
			click: this._onClick,
			focus: this._onFocus,
			commit: this._onChange,
			undo: this._onUndo,
			redo: this._onRedo
		});
	}
	_unbindEvents() {
		this.el && this.el.unbindEvents();
	}
	_fireEvent(e, t) {
		let n = this._listeners[e];
		n && n.forEach((e) => e(t));
	}
	get selectionStart() {
		return this._cursorChanging ? this._changingCursorPos : this.el.selectionStart;
	}
	get cursorPos() {
		return this._cursorChanging ? this._changingCursorPos : this.el.selectionEnd;
	}
	set cursorPos(e) {
		this.el && this.el.isActive && (this.el.select(e, e), this._saveSelection());
	}
	_saveSelection() {
		this.displayValue !== this.el.value && console.warn("Element value was changed outside of mask. Syncronize mask using `mask.updateValue()` to work properly."), this._selection = {
			start: this.selectionStart,
			end: this.cursorPos
		};
	}
	updateValue() {
		this.masked.value = this.el.value, this._value = this.masked.value, this._unmaskedValue = this.masked.unmaskedValue, this._rawInputValue = this.masked.rawInputValue;
	}
	updateControl(e) {
		let t = this.masked.unmaskedValue, n = this.masked.value, r = this.masked.rawInputValue, i = this.displayValue, a = this.unmaskedValue !== t || this.value !== n || this._rawInputValue !== r;
		this._unmaskedValue = t, this._value = n, this._rawInputValue = r, this.el.value !== i && (this.el.value = i), e === "auto" ? this.alignCursor() : e != null && (this.cursorPos = e), a && this._fireChangeEvents(), !this._historyChanging && (a || this.history.isEmpty) && this.history.push({
			unmaskedValue: t,
			selection: {
				start: this.selectionStart,
				end: this.cursorPos
			}
		});
	}
	updateOptions(e) {
		let { mask: t, ...n } = e, r = !this.maskEquals(t), i = this.masked.optionsIsChanged(n);
		r && (this.mask = t), i && this.masked.updateOptions(n), (r || i) && this.updateControl();
	}
	updateCursor(e) {
		e != null && (this.cursorPos = e, this._delayUpdateCursor(e));
	}
	_delayUpdateCursor(e) {
		this._abortUpdateCursor(), this._changingCursorPos = e, this._cursorChanging = setTimeout(() => {
			this.el && (this.cursorPos = this._changingCursorPos, this._abortUpdateCursor());
		}, 10);
	}
	_fireChangeEvents() {
		this._fireEvent("accept", this._inputEvent), this.masked.isComplete && this._fireEvent("complete", this._inputEvent);
	}
	_abortUpdateCursor() {
		this._cursorChanging && (clearTimeout(this._cursorChanging), delete this._cursorChanging);
	}
	alignCursor() {
		this.cursorPos = this.masked.nearestInputPos(this.masked.nearestInputPos(this.cursorPos, U.LEFT));
	}
	alignCursorFriendly() {
		this.selectionStart === this.cursorPos && this.alignCursor();
	}
	on(e, t) {
		return this._listeners[e] || (this._listeners[e] = []), this._listeners[e].push(t), this;
	}
	off(e, t) {
		if (!this._listeners[e]) return this;
		if (!t) return delete this._listeners[e], this;
		let n = this._listeners[e].indexOf(t);
		return n >= 0 && this._listeners[e].splice(n, 1), this;
	}
	_onInput(e) {
		this._inputEvent = e, this._abortUpdateCursor();
		let t = new qt({
			value: this.el.value,
			cursorPos: this.cursorPos,
			oldValue: this.displayValue,
			oldSelection: this._selection
		}), n = this.masked.rawInputValue, r = this.masked.splice(t.startChangePos, t.removed.length, t.inserted, t.removeDirection, {
			input: !0,
			raw: !0
		}).offset, i = n === this.masked.rawInputValue ? t.removeDirection : U.NONE, a = this.masked.nearestInputPos(t.startChangePos + r, i);
		i !== U.NONE && (a = this.masked.nearestInputPos(a, U.NONE)), this.updateControl(a), delete this._inputEvent;
	}
	_onChange() {
		this.displayValue !== this.el.value && this.updateValue(), this.masked.doCommit(), this.updateControl(), this._saveSelection();
	}
	_onDrop(e) {
		e.preventDefault(), e.stopPropagation();
	}
	_onFocus(e) {
		this.alignCursorFriendly();
	}
	_onClick(e) {
		this.alignCursorFriendly();
	}
	_onUndo() {
		this._applyHistoryState(this.history.undo());
	}
	_onRedo() {
		this._applyHistoryState(this.history.redo());
	}
	_applyHistoryState(e) {
		e && (this._historyChanging = !0, this.unmaskedValue = e.unmaskedValue, this.el.select(e.selection.start, e.selection.end), this._saveSelection(), this._historyChanging = !1);
	}
	destroy() {
		this._unbindEvents(), this._listeners.length = 0, delete this.el;
	}
};
// ../../../node_modules/imask/esm/core/change-details.js
var G = class e {
	static normalize(t) {
		return Array.isArray(t) ? t : [t, new e()];
	}
	constructor(e) {
		Object.assign(this, {
			inserted: "",
			rawInserted: "",
			tailShift: 0,
			skip: !1
		}, e);
	}
	aggregate(e) {
		return this.inserted += e.inserted, this.rawInserted += e.rawInserted, this.tailShift += e.tailShift, this.skip = this.skip || e.skip, this;
	}
	get offset() {
		return this.tailShift + this.inserted.length;
	}
	get consumed() {
		return !!this.rawInserted || this.skip;
	}
	equals(e) {
		return this.inserted === e.inserted && this.tailShift === e.tailShift && this.rawInserted === e.rawInserted && this.skip === e.skip;
	}
};
W.ChangeDetails = G;
// ../../../node_modules/imask/esm/core/continuous-tail-details.js
var an = class {
	constructor(e, t, n) {
		e === void 0 && (e = ""), t === void 0 && (t = 0), this.value = e, this.from = t, this.stop = n;
	}
	toString() {
		return this.value;
	}
	extend(e) {
		this.value += String(e);
	}
	appendTo(e) {
		return e.append(this.toString(), { tail: !0 }).aggregate(e._appendPlaceholder());
	}
	get state() {
		return {
			value: this.value,
			from: this.from,
			stop: this.stop
		};
	}
	set state(e) {
		Object.assign(this, e);
	}
	unshift(e) {
		if (!this.value.length || e != null && this.from >= e) return "";
		let t = this.value[0];
		return this.value = this.value.slice(1), t;
	}
	shift() {
		if (!this.value.length) return "";
		let e = this.value[this.value.length - 1];
		return this.value = this.value.slice(0, -1), e;
	}
}, on = class e {
	constructor(t) {
		this._value = "", this._update({
			...e.DEFAULTS,
			...t
		}), this._initialized = !0;
	}
	updateOptions(e) {
		this.optionsIsChanged(e) && this.withValueRefresh(this._update.bind(this, e));
	}
	_update(e) {
		Object.assign(this, e);
	}
	get state() {
		return {
			_value: this.value,
			_rawInputValue: this.rawInputValue
		};
	}
	set state(e) {
		this._value = e._value;
	}
	reset() {
		this._value = "";
	}
	get value() {
		return this._value;
	}
	set value(e) {
		this.resolve(e, { input: !0 });
	}
	resolve(e, t) {
		t === void 0 && (t = { input: !0 }), this.reset(), this.append(e, t, ""), this.doCommit();
	}
	get unmaskedValue() {
		return this.value;
	}
	set unmaskedValue(e) {
		this.resolve(e, {});
	}
	get typedValue() {
		return this.parse ? this.parse(this.value, this) : this.unmaskedValue;
	}
	set typedValue(e) {
		this.format ? this.value = this.format(e, this) : this.unmaskedValue = String(e);
	}
	get rawInputValue() {
		return this.extractInput(0, this.displayValue.length, { raw: !0 });
	}
	set rawInputValue(e) {
		this.resolve(e, { raw: !0 });
	}
	get displayValue() {
		return this.value;
	}
	get isComplete() {
		return !0;
	}
	get isFilled() {
		return this.isComplete;
	}
	nearestInputPos(e, t) {
		return e;
	}
	totalInputPositions(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), Math.min(this.displayValue.length, t - e);
	}
	extractInput(e, t, n) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), this.displayValue.slice(e, t);
	}
	extractTail(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), new an(this.extractInput(e, t), e);
	}
	appendTail(e) {
		return Vt(e) && (e = new an(String(e))), e.appendTo(this);
	}
	_appendCharRaw(e, t) {
		return e ? (this._value += e, new G({
			inserted: e,
			rawInserted: e
		})) : new G();
	}
	_appendChar(e, t, n) {
		t === void 0 && (t = {});
		let r = this.state, i;
		if ([e, i] = this.doPrepareChar(e, t), e && (i = i.aggregate(this._appendCharRaw(e, t)), !i.rawInserted && this.autofix === "pad")) {
			let n = this.state;
			this.state = r;
			let a = this.pad(t), o = this._appendCharRaw(e, t);
			a = a.aggregate(o), o.rawInserted || a.equals(i) ? i = a : this.state = n;
		}
		if (i.inserted) {
			let e, a = this.doValidate(t) !== !1;
			if (a && n != null) {
				let t = this.state;
				if (this.overwrite === !0) {
					e = n.state;
					for (let e = 0; e < i.rawInserted.length; ++e) n.unshift(this.displayValue.length - i.tailShift);
				}
				let r = this.appendTail(n);
				if (a = r.rawInserted.length === n.toString().length, !(a && r.inserted) && this.overwrite === "shift") {
					this.state = t, e = n.state;
					for (let e = 0; e < i.rawInserted.length; ++e) n.shift();
					r = this.appendTail(n), a = r.rawInserted.length === n.toString().length;
				}
				a && r.inserted && (this.state = t);
			}
			a || (i = new G(), this.state = r, n && e && (n.state = e));
		}
		return i;
	}
	_appendPlaceholder() {
		return new G();
	}
	_appendEager() {
		return new G();
	}
	append(e, t, n) {
		if (!Vt(e)) throw Error("value should be string");
		let r = Vt(n) ? new an(String(n)) : n;
		t != null && t.tail && (t._beforeTailState = this.state);
		let i;
		[e, i] = this.doPrepare(e, t);
		for (let n = 0; n < e.length; ++n) {
			let a = this._appendChar(e[n], t, r);
			if (!a.rawInserted && !this.doSkipInvalid(e[n], t, r)) break;
			i.aggregate(a);
		}
		return (this.eager === !0 || this.eager === "append") && t != null && t.input && e && i.aggregate(this._appendEager()), r != null && (i.tailShift += this.appendTail(r).tailShift), i;
	}
	remove(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), this._value = this.displayValue.slice(0, e) + this.displayValue.slice(t), new G();
	}
	withValueRefresh(e) {
		if (this._refreshing || !this._initialized) return e();
		this._refreshing = !0;
		let t = this.rawInputValue, n = this.value, r = e();
		return this.rawInputValue = t, this.value && this.value !== n && n.indexOf(this.value) === 0 && (this.append(n.slice(this.displayValue.length), {}, ""), this.doCommit()), delete this._refreshing, r;
	}
	runIsolated(e) {
		if (this._isolated || !this._initialized) return e(this);
		this._isolated = !0;
		let t = this.state, n = e(this);
		return this.state = t, delete this._isolated, n;
	}
	doSkipInvalid(e, t, n) {
		return !!this.skipInvalid;
	}
	doPrepare(e, t) {
		return t === void 0 && (t = {}), G.normalize(this.prepare ? this.prepare(e, this, t) : e);
	}
	doPrepareChar(e, t) {
		return t === void 0 && (t = {}), G.normalize(this.prepareChar ? this.prepareChar(e, this, t) : e);
	}
	doValidate(e) {
		return (!this.validate || this.validate(this.value, this, e)) && (!this.parent || this.parent.doValidate(e));
	}
	doCommit() {
		this.commit && this.commit(this.value, this);
	}
	splice(e, t, n, r, i) {
		n === void 0 && (n = ""), r === void 0 && (r = U.NONE), i === void 0 && (i = { input: !0 });
		let a = e + t, o = this.extractTail(a), s = this.eager === !0 || this.eager === "remove", c;
		s && (r = Wt(r), c = this.extractInput(0, a, { raw: !0 }));
		let l = e, u = new G();
		if (r !== U.NONE && (l = this.nearestInputPos(e, t > 1 && e !== 0 && !s ? U.NONE : r), u.tailShift = l - e), u.aggregate(this.remove(l)), s && r !== U.NONE && c === this.rawInputValue) {
			if (r === U.FORCE_LEFT) {
				let e;
				for (; c === this.rawInputValue && (e = this.displayValue.length);) u.aggregate(new G({ tailShift: -1 })).aggregate(this.remove(e - 1));
			} else r === U.FORCE_RIGHT && o.unshift();
		}
		return u.aggregate(this.append(n, i, o));
	}
	maskEquals(e) {
		return this.mask === e;
	}
	optionsIsChanged(e) {
		return !Kt(this, e);
	}
	typedValueEquals(t) {
		let n = this.typedValue;
		return t === n || e.EMPTY_VALUES.includes(t) && e.EMPTY_VALUES.includes(n) || (this.format ? this.format(t, this) === this.format(this.typedValue, this) : !1);
	}
	pad(e) {
		return new G();
	}
};
on.DEFAULTS = { skipInvalid: !0 }, on.EMPTY_VALUES = [
	void 0,
	null,
	""
], W.Masked = on;
// ../../../node_modules/imask/esm/masked/pattern/chunk-tail-details.js
var sn = class e {
	constructor(e, t) {
		e === void 0 && (e = []), t === void 0 && (t = 0), this.chunks = e, this.from = t;
	}
	toString() {
		return this.chunks.map(String).join("");
	}
	extend(t) {
		if (!String(t)) return;
		t = Vt(t) ? new an(String(t)) : t;
		let n = this.chunks[this.chunks.length - 1], r = n && (n.stop === t.stop || t.stop == null) && t.from === n.from + n.toString().length;
		if (t instanceof an) r ? n.extend(t.toString()) : this.chunks.push(t);
		else if (t instanceof e) {
			if (t.stop == null) {
				let e;
				for (; t.chunks.length && t.chunks[0].stop == null;) e = t.chunks.shift(), e.from += t.from, this.extend(e);
			}
			t.toString() && (t.stop = t.blockIndex, this.chunks.push(t));
		}
	}
	appendTo(t) {
		if (!(t instanceof W.MaskedPattern)) return new an(this.toString()).appendTo(t);
		let n = new G();
		for (let r = 0; r < this.chunks.length; ++r) {
			let i = this.chunks[r], a = t._mapPosToBlock(t.displayValue.length), o = i.stop, s;
			if (o != null && (!a || a.index <= o) && ((i instanceof e || t._stops.indexOf(o) >= 0) && n.aggregate(t._appendPlaceholder(o)), s = i instanceof e && t._blocks[o]), s) {
				let e = s.appendTail(i);
				n.aggregate(e);
				let r = i.toString().slice(e.rawInserted.length);
				r && n.aggregate(t.append(r, { tail: !0 }));
			} else n.aggregate(t.append(i.toString(), { tail: !0 }));
		}
		return n;
	}
	get state() {
		return {
			chunks: this.chunks.map((e) => e.state),
			from: this.from,
			stop: this.stop,
			blockIndex: this.blockIndex
		};
	}
	set state(t) {
		let { chunks: n, ...r } = t;
		Object.assign(this, r), this.chunks = n.map((t) => {
			let n = "chunks" in t ? new e() : new an();
			return n.state = t, n;
		});
	}
	unshift(e) {
		if (!this.chunks.length || e != null && this.from >= e) return "";
		let t = e == null ? e : e - this.from, n = 0;
		for (; n < this.chunks.length;) {
			let e = this.chunks[n], r = e.unshift(t);
			if (e.toString()) {
				if (!r) break;
				++n;
			} else this.chunks.splice(n, 1);
			if (r) return r;
		}
		return "";
	}
	shift() {
		if (!this.chunks.length) return "";
		let e = this.chunks.length - 1;
		for (; 0 <= e;) {
			let t = this.chunks[e], n = t.shift();
			if (t.toString()) {
				if (!n) break;
				--e;
			} else this.chunks.splice(e, 1);
			if (n) return n;
		}
		return "";
	}
}, cn = class {
	constructor(e, t) {
		this.masked = e, this._log = [];
		let { offset: n, index: r } = e._mapPosToBlock(t) || (t < 0 ? {
			index: 0,
			offset: 0
		} : {
			index: this.masked._blocks.length,
			offset: 0
		});
		this.offset = n, this.index = r, this.ok = !1;
	}
	get block() {
		return this.masked._blocks[this.index];
	}
	get pos() {
		return this.masked._blockStartPos(this.index) + this.offset;
	}
	get state() {
		return {
			index: this.index,
			offset: this.offset,
			ok: this.ok
		};
	}
	set state(e) {
		Object.assign(this, e);
	}
	pushState() {
		this._log.push(this.state);
	}
	popState() {
		let e = this._log.pop();
		return e && (this.state = e), e;
	}
	bindBlock() {
		this.block || (this.index < 0 && (this.index = 0, this.offset = 0), this.index >= this.masked._blocks.length && (this.index = this.masked._blocks.length - 1, this.offset = this.block.displayValue.length));
	}
	_pushLeft(e) {
		for (this.pushState(), this.bindBlock(); 0 <= this.index; --this.index, this.offset = (t = this.block)?.displayValue.length || 0) {
			var t;
			if (e()) return this.ok = !0;
		}
		return this.ok = !1;
	}
	_pushRight(e) {
		for (this.pushState(), this.bindBlock(); this.index < this.masked._blocks.length; ++this.index, this.offset = 0) if (e()) return this.ok = !0;
		return this.ok = !1;
	}
	pushLeftBeforeFilled() {
		return this._pushLeft(() => {
			if (!this.block.isFixed && this.block.value && (this.offset = this.block.nearestInputPos(this.offset, U.FORCE_LEFT), this.offset !== 0)) return !0;
		});
	}
	pushLeftBeforeInput() {
		return this._pushLeft(() => {
			if (!this.block.isFixed) return this.offset = this.block.nearestInputPos(this.offset, U.LEFT), !0;
		});
	}
	pushLeftBeforeRequired() {
		return this._pushLeft(() => {
			if (!(this.block.isFixed || this.block.isOptional && !this.block.value)) return this.offset = this.block.nearestInputPos(this.offset, U.LEFT), !0;
		});
	}
	pushRightBeforeFilled() {
		return this._pushRight(() => {
			if (!this.block.isFixed && this.block.value && (this.offset = this.block.nearestInputPos(this.offset, U.FORCE_RIGHT), this.offset !== this.block.value.length)) return !0;
		});
	}
	pushRightBeforeInput() {
		return this._pushRight(() => {
			if (!this.block.isFixed) return this.offset = this.block.nearestInputPos(this.offset, U.NONE), !0;
		});
	}
	pushRightBeforeRequired() {
		return this._pushRight(() => {
			if (!(this.block.isFixed || this.block.isOptional && !this.block.value)) return this.offset = this.block.nearestInputPos(this.offset, U.NONE), !0;
		});
	}
}, ln = class {
	constructor(e) {
		Object.assign(this, e), this._value = "", this.isFixed = !0;
	}
	get value() {
		return this._value;
	}
	get unmaskedValue() {
		return this.isUnmasking ? this.value : "";
	}
	get rawInputValue() {
		return this._isRawInput ? this.value : "";
	}
	get displayValue() {
		return this.value;
	}
	reset() {
		this._isRawInput = !1, this._value = "";
	}
	remove(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this._value.length), this._value = this._value.slice(0, e) + this._value.slice(t), this._value || (this._isRawInput = !1), new G();
	}
	nearestInputPos(e, t) {
		t === void 0 && (t = U.NONE);
		let n = this._value.length;
		switch (t) {
			case U.LEFT:
			case U.FORCE_LEFT: return 0;
			case U.NONE:
			case U.RIGHT:
			case U.FORCE_RIGHT:
			default: return n;
		}
	}
	totalInputPositions(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this._value.length), this._isRawInput ? t - e : 0;
	}
	extractInput(e, t, n) {
		return e === void 0 && (e = 0), t === void 0 && (t = this._value.length), n === void 0 && (n = {}), n.raw && this._isRawInput && this._value.slice(e, t) || "";
	}
	get isComplete() {
		return !0;
	}
	get isFilled() {
		return !!this._value;
	}
	_appendChar(e, t) {
		if (t === void 0 && (t = {}), this.isFilled) return new G();
		let n = this.eager === !0 || this.eager === "append", r = this.char === e && (this.isUnmasking || t.input || t.raw) && (!t.raw || !n) && !t.tail, i = new G({
			inserted: this.char,
			rawInserted: r ? this.char : ""
		});
		return this._value = this.char, this._isRawInput = r && (t.raw || t.input), i;
	}
	_appendEager() {
		return this._appendChar(this.char, { tail: !0 });
	}
	_appendPlaceholder() {
		let e = new G();
		return this.isFilled || (this._value = e.inserted = this.char), e;
	}
	extractTail() {
		return new an("");
	}
	appendTail(e) {
		return Vt(e) && (e = new an(String(e))), e.appendTo(this);
	}
	append(e, t, n) {
		let r = this._appendChar(e[0], t);
		return n != null && (r.tailShift += this.appendTail(n).tailShift), r;
	}
	doCommit() {}
	get state() {
		return {
			_value: this._value,
			_rawInputValue: this.rawInputValue
		};
	}
	set state(e) {
		this._value = e._value, this._isRawInput = !!e._rawInputValue;
	}
	pad(e) {
		return this._appendPlaceholder();
	}
}, un = class {
	constructor(e) {
		let { parent: t, isOptional: n, placeholderChar: r, displayChar: i, lazy: a, eager: o, ...s } = e;
		this.masked = Xt(s), Object.assign(this, {
			parent: t,
			isOptional: n,
			placeholderChar: r,
			displayChar: i,
			lazy: a,
			eager: o
		});
	}
	reset() {
		this.isFilled = !1, this.masked.reset();
	}
	remove(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.value.length), e === 0 && t >= 1 ? (this.isFilled = !1, this.masked.remove(e, t)) : new G();
	}
	get value() {
		return this.masked.value || (this.isFilled && !this.isOptional ? this.placeholderChar : "");
	}
	get unmaskedValue() {
		return this.masked.unmaskedValue;
	}
	get rawInputValue() {
		return this.masked.rawInputValue;
	}
	get displayValue() {
		return this.masked.value && this.displayChar || this.value;
	}
	get isComplete() {
		return !!this.masked.value || this.isOptional;
	}
	_appendChar(e, t) {
		if (t === void 0 && (t = {}), this.isFilled) return new G();
		let n = this.masked.state, r = this.masked._appendChar(e, this.currentMaskFlags(t));
		return r.inserted && this.doValidate(t) === !1 && (r = new G(), this.masked.state = n), r.inserted || this.isOptional || this.lazy || t.input || (r.inserted = this.placeholderChar), r.skip = !r.inserted && !this.isOptional, this.isFilled = !!r.inserted, r;
	}
	append(e, t, n) {
		return this.masked.append(e, this.currentMaskFlags(t), n);
	}
	_appendPlaceholder() {
		return this.isFilled || this.isOptional ? new G() : (this.isFilled = !0, new G({ inserted: this.placeholderChar }));
	}
	_appendEager() {
		return new G();
	}
	extractTail(e, t) {
		return this.masked.extractTail(e, t);
	}
	appendTail(e) {
		return this.masked.appendTail(e);
	}
	extractInput(e, t, n) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.value.length), this.masked.extractInput(e, t, n);
	}
	nearestInputPos(e, t) {
		t === void 0 && (t = U.NONE);
		let n = this.value.length, r = Math.min(Math.max(e, 0), n);
		switch (t) {
			case U.LEFT:
			case U.FORCE_LEFT: return this.isComplete ? r : 0;
			case U.RIGHT:
			case U.FORCE_RIGHT: return this.isComplete ? r : n;
			case U.NONE:
			default: return r;
		}
	}
	totalInputPositions(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.value.length), this.value.slice(e, t).length;
	}
	doValidate(e) {
		return this.masked.doValidate(this.currentMaskFlags(e)) && (!this.parent || this.parent.doValidate(this.currentMaskFlags(e)));
	}
	doCommit() {
		this.masked.doCommit();
	}
	get state() {
		return {
			_value: this.value,
			_rawInputValue: this.rawInputValue,
			masked: this.masked.state,
			isFilled: this.isFilled
		};
	}
	set state(e) {
		this.masked.state = e.masked, this.isFilled = e.isFilled;
	}
	currentMaskFlags(e) {
		var t;
		return {
			...e,
			_beforeTailState: (e == null || (t = e._beforeTailState) == null ? void 0 : t.masked) || e?._beforeTailState
		};
	}
	pad(e) {
		return new G();
	}
};
un.DEFAULT_DEFINITIONS = {
	0: /\d/,
	a: /[\u0041-\u005A\u0061-\u007A\u00AA\u00B5\u00BA\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u0527\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u08A0\u08A2-\u08AC\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0977\u0979-\u097F\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C33\u0C35-\u0C39\u0C3D\u0C58\u0C59\u0C60\u0C61\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D60\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F4\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191C\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19C1-\u19C7\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FCC\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA697\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA78E\uA790-\uA793\uA7A0-\uA7AA\uA7F8-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA80-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uABC0-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]/,
	"*": /./
}, W.MaskedRegExp = class extends on {
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		let t = e.mask;
		t && (e.validate = (e) => e.search(t) >= 0), super._update(e);
	}
};
// ../../../node_modules/imask/esm/masked/pattern.js
var dn = class e extends on {
	constructor(t) {
		super({
			...e.DEFAULTS,
			...t,
			definitions: Object.assign({}, un.DEFAULT_DEFINITIONS, t?.definitions)
		});
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		e.definitions = Object.assign({}, this.definitions, e.definitions), super._update(e), this._rebuildMask();
	}
	_rebuildMask() {
		let t = this.definitions;
		this._blocks = [], this.exposeBlock = void 0, this._stops = [], this._maskedBlocks = {};
		let n = this.mask;
		if (!n || !t) return;
		let r = !1, i = !1;
		for (let a = 0; a < n.length; ++a) {
			if (this.blocks) {
				let e = n.slice(a), t = Object.keys(this.blocks).filter((t) => e.indexOf(t) === 0);
				t.sort((e, t) => t.length - e.length);
				let r = t[0];
				if (r) {
					let { expose: e, repeat: t, ...n } = Yt(this.blocks[r]), i = {
						lazy: this.lazy,
						eager: this.eager,
						placeholderChar: this.placeholderChar,
						displayChar: this.displayChar,
						overwrite: this.overwrite,
						autofix: this.autofix,
						...n,
						repeat: t,
						parent: this
					}, o = t == null ? Xt(i) : new W.RepeatBlock(i);
					o && (this._blocks.push(o), e && (this.exposeBlock = o), this._maskedBlocks[r] || (this._maskedBlocks[r] = []), this._maskedBlocks[r].push(this._blocks.length - 1)), a += r.length - 1;
					continue;
				}
			}
			let o = n[a], s = o in t;
			if (o === e.STOP_CHAR) {
				this._stops.push(this._blocks.length);
				continue;
			}
			if (o === "{" || o === "}") {
				r = !r;
				continue;
			}
			if (o === "[" || o === "]") {
				i = !i;
				continue;
			}
			if (o === e.ESCAPE_CHAR) {
				if (++a, o = n[a], !o) break;
				s = !1;
			}
			let c = s ? new un({
				isOptional: i,
				lazy: this.lazy,
				eager: this.eager,
				placeholderChar: this.placeholderChar,
				displayChar: this.displayChar,
				...Yt(t[o]),
				parent: this
			}) : new ln({
				char: o,
				eager: this.eager,
				isUnmasking: r
			});
			this._blocks.push(c);
		}
	}
	get state() {
		return {
			...super.state,
			_blocks: this._blocks.map((e) => e.state)
		};
	}
	set state(e) {
		if (!e) {
			this.reset();
			return;
		}
		let { _blocks: t, ...n } = e;
		this._blocks.forEach((e, n) => e.state = t[n]), super.state = n;
	}
	reset() {
		super.reset(), this._blocks.forEach((e) => e.reset());
	}
	get isComplete() {
		return this.exposeBlock ? this.exposeBlock.isComplete : this._blocks.every((e) => e.isComplete);
	}
	get isFilled() {
		return this._blocks.every((e) => e.isFilled);
	}
	get isFixed() {
		return this._blocks.every((e) => e.isFixed);
	}
	get isOptional() {
		return this._blocks.every((e) => e.isOptional);
	}
	doCommit() {
		this._blocks.forEach((e) => e.doCommit()), super.doCommit();
	}
	get unmaskedValue() {
		return this.exposeBlock ? this.exposeBlock.unmaskedValue : this._blocks.reduce((e, t) => e += t.unmaskedValue, "");
	}
	set unmaskedValue(e) {
		if (this.exposeBlock) {
			let t = this.extractTail(this._blockStartPos(this._blocks.indexOf(this.exposeBlock)) + this.exposeBlock.displayValue.length);
			this.exposeBlock.unmaskedValue = e, this.appendTail(t), this.doCommit();
		} else super.unmaskedValue = e;
	}
	get value() {
		return this.exposeBlock ? this.exposeBlock.value : this._blocks.reduce((e, t) => e += t.value, "");
	}
	set value(e) {
		if (this.exposeBlock) {
			let t = this.extractTail(this._blockStartPos(this._blocks.indexOf(this.exposeBlock)) + this.exposeBlock.displayValue.length);
			this.exposeBlock.value = e, this.appendTail(t), this.doCommit();
		} else super.value = e;
	}
	get typedValue() {
		return this.exposeBlock ? this.exposeBlock.typedValue : super.typedValue;
	}
	set typedValue(e) {
		if (this.exposeBlock) {
			let t = this.extractTail(this._blockStartPos(this._blocks.indexOf(this.exposeBlock)) + this.exposeBlock.displayValue.length);
			this.exposeBlock.typedValue = e, this.appendTail(t), this.doCommit();
		} else super.typedValue = e;
	}
	get displayValue() {
		return this._blocks.reduce((e, t) => e += t.displayValue, "");
	}
	appendTail(e) {
		return super.appendTail(e).aggregate(this._appendPlaceholder());
	}
	_appendEager() {
		let e = new G(), t = this._mapPosToBlock(this.displayValue.length)?.index;
		if (t == null) return e;
		this._blocks[t].isFilled && ++t;
		for (let n = t; n < this._blocks.length; ++n) {
			let t = this._blocks[n]._appendEager();
			if (!t.inserted) break;
			e.aggregate(t);
		}
		return e;
	}
	_appendCharRaw(e, t) {
		t === void 0 && (t = {});
		let n = this._mapPosToBlock(this.displayValue.length), r = new G();
		if (!n) return r;
		for (let a = n.index, o; o = this._blocks[a]; ++a) {
			var i;
			let n = o._appendChar(e, {
				...t,
				_beforeTailState: (i = t._beforeTailState) == null || (i = i._blocks) == null ? void 0 : i[a]
			});
			if (r.aggregate(n), n.consumed) break;
		}
		return r;
	}
	extractTail(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length);
		let n = new sn();
		return e === t || this._forEachBlocksInRange(e, t, (e, t, r, i) => {
			let a = e.extractTail(r, i);
			a.stop = this._findStopBefore(t), a.from = this._blockStartPos(t), a instanceof sn && (a.blockIndex = t), n.extend(a);
		}), n;
	}
	extractInput(e, t, n) {
		if (e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), n === void 0 && (n = {}), e === t) return "";
		let r = "";
		return this._forEachBlocksInRange(e, t, (e, t, i, a) => {
			r += e.extractInput(i, a, n);
		}), r;
	}
	_findStopBefore(e) {
		let t;
		for (let n = 0; n < this._stops.length; ++n) {
			let r = this._stops[n];
			if (r <= e) t = r;
			else break;
		}
		return t;
	}
	_appendPlaceholder(e) {
		let t = new G();
		if (this.lazy && e == null) return t;
		let n = this._mapPosToBlock(this.displayValue.length);
		if (!n) return t;
		let r = n.index, i = e ?? this._blocks.length;
		return this._blocks.slice(r, i).forEach((n) => {
			n.lazy && e == null || t.aggregate(n._appendPlaceholder(n._blocks?.length));
		}), t;
	}
	_mapPosToBlock(e) {
		let t = "";
		for (let n = 0; n < this._blocks.length; ++n) {
			let r = this._blocks[n], i = t.length;
			if (t += r.displayValue, e <= t.length) return {
				index: n,
				offset: e - i
			};
		}
	}
	_blockStartPos(e) {
		return this._blocks.slice(0, e).reduce((e, t) => e += t.displayValue.length, 0);
	}
	_forEachBlocksInRange(e, t, n) {
		t === void 0 && (t = this.displayValue.length);
		let r = this._mapPosToBlock(e);
		if (r) {
			let e = this._mapPosToBlock(t), i = e && r.index === e.index, a = r.offset, o = e && i ? e.offset : this._blocks[r.index].displayValue.length;
			if (n(this._blocks[r.index], r.index, a, o), e && !i) {
				for (let t = r.index + 1; t < e.index; ++t) n(this._blocks[t], t, 0, this._blocks[t].displayValue.length);
				n(this._blocks[e.index], e.index, 0, e.offset);
			}
		}
	}
	remove(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length);
		let n = super.remove(e, t);
		return this._forEachBlocksInRange(e, t, (e, t, r, i) => {
			n.aggregate(e.remove(r, i));
		}), n;
	}
	nearestInputPos(e, t) {
		if (t === void 0 && (t = U.NONE), !this._blocks.length) return 0;
		let n = new cn(this, e);
		if (t === U.NONE) return n.pushRightBeforeInput() || (n.popState(), n.pushLeftBeforeInput()) ? n.pos : this.displayValue.length;
		if (t === U.LEFT || t === U.FORCE_LEFT) {
			if (t === U.LEFT) {
				if (n.pushRightBeforeFilled(), n.ok && n.pos === e) return e;
				n.popState();
			}
			if (n.pushLeftBeforeInput(), n.pushLeftBeforeRequired(), n.pushLeftBeforeFilled(), t === U.LEFT) {
				if (n.pushRightBeforeInput(), n.pushRightBeforeRequired(), n.ok && n.pos <= e || (n.popState(), n.ok && n.pos <= e)) return n.pos;
				n.popState();
			}
			return n.ok ? n.pos : t === U.FORCE_LEFT ? 0 : (n.popState(), n.ok || (n.popState(), n.ok) ? n.pos : 0);
		}
		return t === U.RIGHT || t === U.FORCE_RIGHT ? (n.pushRightBeforeInput(), n.pushRightBeforeRequired(), n.pushRightBeforeFilled() ? n.pos : t === U.FORCE_RIGHT ? this.displayValue.length : (n.popState(), n.ok || (n.popState(), n.ok) ? n.pos : this.nearestInputPos(e, U.LEFT))) : e;
	}
	totalInputPositions(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length);
		let n = 0;
		return this._forEachBlocksInRange(e, t, (e, t, r, i) => {
			n += e.totalInputPositions(r, i);
		}), n;
	}
	maskedBlock(e) {
		return this.maskedBlocks(e)[0];
	}
	maskedBlocks(e) {
		let t = this._maskedBlocks[e];
		return t ? t.map((e) => this._blocks[e]) : [];
	}
	pad(e) {
		let t = new G();
		return this._forEachBlocksInRange(0, this.displayValue.length, (n) => t.aggregate(n.pad(e))), t;
	}
};
dn.DEFAULTS = {
	...on.DEFAULTS,
	lazy: !0,
	placeholderChar: "_"
}, dn.STOP_CHAR = "`", dn.ESCAPE_CHAR = "\\", dn.InputDefinition = un, dn.FixedDefinition = ln, W.MaskedPattern = dn;
// ../../../node_modules/imask/esm/masked/range.js
var fn = class extends dn {
	get _matchFrom() {
		return this.maxLength - String(this.from).length;
	}
	constructor(e) {
		super(e);
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		let { to: t = this.to || 0, from: n = this.from || 0, maxLength: r = this.maxLength || 0, autofix: i = this.autofix, ...a } = e;
		this.to = t, this.from = n, this.maxLength = Math.max(String(t).length, r), this.autofix = i;
		let o = String(this.from).padStart(this.maxLength, "0"), s = String(this.to).padStart(this.maxLength, "0"), c = 0;
		for (; c < s.length && s[c] === o[c];) ++c;
		a.mask = s.slice(0, c).replace(/0/g, "\\0") + "0".repeat(this.maxLength - c), super._update(a);
	}
	get isComplete() {
		return super.isComplete && !!this.value;
	}
	boundaries(e) {
		let t = "", n = "", [, r, i] = e.match(/^(\D*)(\d*)(\D*)/) || [];
		return i && (t = "0".repeat(r.length) + i, n = "9".repeat(r.length) + i), t = t.padEnd(this.maxLength, "0"), n = n.padEnd(this.maxLength, "9"), [t, n];
	}
	doPrepareChar(e, t) {
		t === void 0 && (t = {});
		let n;
		return [e, n] = super.doPrepareChar(e.replace(/\D/g, ""), t), e || (n.skip = !this.isComplete), [e, n];
	}
	_appendCharRaw(e, t) {
		if (t === void 0 && (t = {}), !this.autofix || this.value.length + 1 > this.maxLength) return super._appendCharRaw(e, t);
		let n = String(this.from).padStart(this.maxLength, "0"), r = String(this.to).padStart(this.maxLength, "0"), [i, a] = this.boundaries(this.value + e);
		return Number(a) < this.from ? super._appendCharRaw(n[this.value.length], t) : Number(i) > this.to ? !t.tail && this.autofix === "pad" && this.value.length + 1 < this.maxLength ? super._appendCharRaw(n[this.value.length], t).aggregate(this._appendCharRaw(e, t)) : super._appendCharRaw(r[this.value.length], t) : super._appendCharRaw(e, t);
	}
	doValidate(e) {
		let t = this.value;
		if (t.search(/[^0]/) === -1 && t.length <= this._matchFrom) return !0;
		let [n, r] = this.boundaries(t);
		return this.from <= Number(r) && Number(n) <= this.to && super.doValidate(e);
	}
	pad(e) {
		let t = new G();
		if (this.value.length === this.maxLength) return t;
		let n = this.value, r = this.maxLength - this.value.length;
		if (r) {
			this.reset();
			for (let n = 0; n < r; ++n) t.aggregate(super._appendCharRaw("0", e));
			n.split("").forEach((e) => this._appendCharRaw(e));
		}
		return t;
	}
};
W.MaskedRange = fn;
// ../../../node_modules/imask/esm/masked/date.js
var pn = "d{.}`m{.}`Y", mn = class e extends dn {
	static extractPatternOptions(e) {
		let { mask: t, pattern: n, ...r } = e;
		return {
			...r,
			mask: Vt(t) ? t : n
		};
	}
	constructor(t) {
		super(e.extractPatternOptions({
			...e.DEFAULTS,
			...t
		}));
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(t) {
		let { mask: n, pattern: r, blocks: i, ...a } = {
			...e.DEFAULTS,
			...t
		}, o = Object.assign({}, e.GET_DEFAULT_BLOCKS());
		t.min && (o.Y.from = t.min.getFullYear()), t.max && (o.Y.to = t.max.getFullYear()), t.min && t.max && o.Y.from === o.Y.to && (o.m.from = t.min.getMonth() + 1, o.m.to = t.max.getMonth() + 1, o.m.from === o.m.to && (o.d.from = t.min.getDate(), o.d.to = t.max.getDate())), Object.assign(o, this.blocks, i), super._update({
			...a,
			mask: Vt(n) ? n : r,
			blocks: o
		});
	}
	doValidate(e) {
		let t = this.date;
		return super.doValidate(e) && (!this.isComplete || this.isDateExist(this.value) && t != null && (this.min == null || this.min <= t) && (this.max == null || t <= this.max));
	}
	isDateExist(e) {
		return this.format(this.parse(e, this), this).indexOf(e) >= 0;
	}
	get date() {
		return this.typedValue;
	}
	set date(e) {
		this.typedValue = e;
	}
	get typedValue() {
		return this.isComplete ? super.typedValue : null;
	}
	set typedValue(e) {
		super.typedValue = e;
	}
	maskEquals(e) {
		return e === Date || super.maskEquals(e);
	}
	optionsIsChanged(t) {
		return super.optionsIsChanged(e.extractPatternOptions(t));
	}
};
mn.GET_DEFAULT_BLOCKS = () => ({
	d: {
		mask: fn,
		from: 1,
		to: 31,
		maxLength: 2
	},
	m: {
		mask: fn,
		from: 1,
		to: 12,
		maxLength: 2
	},
	Y: {
		mask: fn,
		from: 1900,
		to: 9999
	}
}), mn.DEFAULTS = {
	...dn.DEFAULTS,
	mask: Date,
	pattern: pn,
	format: (e, t) => e ? [
		String(e.getDate()).padStart(2, "0"),
		String(e.getMonth() + 1).padStart(2, "0"),
		e.getFullYear()
	].join(".") : "",
	parse: (e, t) => {
		let [n, r, i] = e.split(".").map(Number);
		return new Date(i, r - 1, n);
	}
}, W.MaskedDate = mn;
// ../../../node_modules/imask/esm/masked/dynamic.js
var hn = class e extends on {
	constructor(t) {
		super({
			...e.DEFAULTS,
			...t
		}), this.currentMask = void 0;
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		super._update(e), "mask" in e && (this.exposeMask = void 0, this.compiledMasks = Array.isArray(e.mask) ? e.mask.map((e) => {
			let { expose: t, ...n } = Yt(e), r = Xt({
				overwrite: this._overwrite,
				eager: this._eager,
				skipInvalid: this._skipInvalid,
				...n
			});
			return t && (this.exposeMask = r), r;
		}) : []);
	}
	_appendCharRaw(e, t) {
		t === void 0 && (t = {});
		let n = this._applyDispatch(e, t);
		return this.currentMask && n.aggregate(this.currentMask._appendChar(e, this.currentMaskFlags(t))), n;
	}
	_applyDispatch(e, t, n) {
		e === void 0 && (e = ""), t === void 0 && (t = {}), n === void 0 && (n = "");
		let r = t.tail && t._beforeTailState != null ? t._beforeTailState._value : this.value, i = this.rawInputValue, a = t.tail && t._beforeTailState != null ? t._beforeTailState._rawInputValue : i, o = i.slice(a.length), s = this.currentMask, c = new G(), l = s?.state;
		return this.currentMask = this.doDispatch(e, { ...t }, n), this.currentMask && (this.currentMask === s ? l && (this.currentMask.state = l) : (this.currentMask.reset(), a && (this.currentMask.append(a, { raw: !0 }), c.tailShift = this.currentMask.value.length - r.length), o && (c.tailShift += this.currentMask.append(o, {
			raw: !0,
			tail: !0
		}).tailShift))), c;
	}
	_appendPlaceholder() {
		let e = this._applyDispatch();
		return this.currentMask && e.aggregate(this.currentMask._appendPlaceholder()), e;
	}
	_appendEager() {
		let e = this._applyDispatch();
		return this.currentMask && e.aggregate(this.currentMask._appendEager()), e;
	}
	appendTail(e) {
		let t = new G();
		return e && t.aggregate(this._applyDispatch("", {}, e)), t.aggregate(this.currentMask ? this.currentMask.appendTail(e) : super.appendTail(e));
	}
	currentMaskFlags(e) {
		return {
			...e,
			_beforeTailState: e._beforeTailState?.currentMaskRef === this.currentMask && e._beforeTailState?.currentMask || e._beforeTailState
		};
	}
	doDispatch(e, t, n) {
		return t === void 0 && (t = {}), n === void 0 && (n = ""), this.dispatch(e, this, t, n);
	}
	doValidate(e) {
		return super.doValidate(e) && (!this.currentMask || this.currentMask.doValidate(this.currentMaskFlags(e)));
	}
	doPrepare(e, t) {
		t === void 0 && (t = {});
		let [n, r] = super.doPrepare(e, t);
		if (this.currentMask) {
			let e;
			[n, e] = super.doPrepare(n, this.currentMaskFlags(t)), r = r.aggregate(e);
		}
		return [n, r];
	}
	doPrepareChar(e, t) {
		t === void 0 && (t = {});
		let [n, r] = super.doPrepareChar(e, t);
		if (this.currentMask) {
			let e;
			[n, e] = super.doPrepareChar(n, this.currentMaskFlags(t)), r = r.aggregate(e);
		}
		return [n, r];
	}
	reset() {
		var e;
		(e = this.currentMask) == null || e.reset(), this.compiledMasks.forEach((e) => e.reset());
	}
	get value() {
		return this.exposeMask ? this.exposeMask.value : this.currentMask ? this.currentMask.value : "";
	}
	set value(e) {
		this.exposeMask ? (this.exposeMask.value = e, this.currentMask = this.exposeMask, this._applyDispatch()) : super.value = e;
	}
	get unmaskedValue() {
		return this.exposeMask ? this.exposeMask.unmaskedValue : this.currentMask ? this.currentMask.unmaskedValue : "";
	}
	set unmaskedValue(e) {
		this.exposeMask ? (this.exposeMask.unmaskedValue = e, this.currentMask = this.exposeMask, this._applyDispatch()) : super.unmaskedValue = e;
	}
	get typedValue() {
		return this.exposeMask ? this.exposeMask.typedValue : this.currentMask ? this.currentMask.typedValue : "";
	}
	set typedValue(e) {
		if (this.exposeMask) {
			this.exposeMask.typedValue = e, this.currentMask = this.exposeMask, this._applyDispatch();
			return;
		}
		let t = String(e);
		this.currentMask && (this.currentMask.typedValue = e, t = this.currentMask.unmaskedValue), this.unmaskedValue = t;
	}
	get displayValue() {
		return this.currentMask ? this.currentMask.displayValue : "";
	}
	get isComplete() {
		return !!this.currentMask?.isComplete;
	}
	get isFilled() {
		return !!this.currentMask?.isFilled;
	}
	remove(e, t) {
		let n = new G();
		return this.currentMask && n.aggregate(this.currentMask.remove(e, t)).aggregate(this._applyDispatch()), n;
	}
	get state() {
		return {
			...super.state,
			_rawInputValue: this.rawInputValue,
			compiledMasks: this.compiledMasks.map((e) => e.state),
			currentMaskRef: this.currentMask,
			currentMask: this.currentMask?.state
		};
	}
	set state(e) {
		let { compiledMasks: t, currentMaskRef: n, currentMask: r, ...i } = e;
		t && this.compiledMasks.forEach((e, n) => e.state = t[n]), n != null && (this.currentMask = n, this.currentMask.state = r), super.state = i;
	}
	extractInput(e, t, n) {
		return this.currentMask ? this.currentMask.extractInput(e, t, n) : "";
	}
	extractTail(e, t) {
		return this.currentMask ? this.currentMask.extractTail(e, t) : super.extractTail(e, t);
	}
	doCommit() {
		this.currentMask && this.currentMask.doCommit(), super.doCommit();
	}
	nearestInputPos(e, t) {
		return this.currentMask ? this.currentMask.nearestInputPos(e, t) : super.nearestInputPos(e, t);
	}
	get overwrite() {
		return this.currentMask ? this.currentMask.overwrite : this._overwrite;
	}
	set overwrite(e) {
		this._overwrite = e;
	}
	get eager() {
		return this.currentMask ? this.currentMask.eager : this._eager;
	}
	set eager(e) {
		this._eager = e;
	}
	get skipInvalid() {
		return this.currentMask ? this.currentMask.skipInvalid : this._skipInvalid;
	}
	set skipInvalid(e) {
		this._skipInvalid = e;
	}
	get autofix() {
		return this.currentMask ? this.currentMask.autofix : this._autofix;
	}
	set autofix(e) {
		this._autofix = e;
	}
	maskEquals(e) {
		return Array.isArray(e) ? this.compiledMasks.every((t, n) => {
			if (!e[n]) return;
			let { mask: r, ...i } = e[n];
			return Kt(t, i) && t.maskEquals(r);
		}) : super.maskEquals(e);
	}
	typedValueEquals(e) {
		return !!this.currentMask?.typedValueEquals(e);
	}
};
hn.DEFAULTS = {
	...on.DEFAULTS,
	dispatch: (e, t, n, r) => {
		if (!t.compiledMasks.length) return;
		let i = t.rawInputValue, a = t.compiledMasks.map((a, o) => {
			let s = t.currentMask === a, c = s ? a.displayValue.length : a.nearestInputPos(a.displayValue.length, U.FORCE_LEFT);
			return a.rawInputValue === i ? s || a.remove(c) : (a.reset(), a.append(i, { raw: !0 })), a.append(e, t.currentMaskFlags(n)), a.appendTail(r), {
				index: o,
				weight: a.rawInputValue.length,
				totalInputPositions: a.totalInputPositions(0, Math.max(c, a.nearestInputPos(a.displayValue.length, U.FORCE_LEFT)))
			};
		});
		return a.sort((e, t) => t.weight - e.weight || t.totalInputPositions - e.totalInputPositions), t.compiledMasks[a[0].index];
	}
}, W.MaskedDynamic = hn;
// ../../../node_modules/imask/esm/masked/enum.js
var gn = class e extends dn {
	constructor(t) {
		super({
			...e.DEFAULTS,
			...t
		});
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		let { enum: t, ...n } = e;
		if (t) {
			let e = t.map((e) => e.length), r = Math.min(...e), i = Math.max(...e) - r;
			n.mask = "*".repeat(r), i && (n.mask += "[" + "*".repeat(i) + "]"), this.enum = t;
		}
		super._update(n);
	}
	_appendCharRaw(e, t) {
		t === void 0 && (t = {});
		let n = Math.min(this.nearestInputPos(0, U.FORCE_RIGHT), this.value.length), r = this.enum.filter((t) => this.matchValue(t, this.unmaskedValue + e, n));
		if (r.length) {
			r.length === 1 && this._forEachBlocksInRange(0, this.value.length, (e, n) => {
				let i = r[0][n];
				n >= this.value.length || i === e.value || (e.reset(), e._appendChar(i, t));
			});
			let e = super._appendCharRaw(r[0][this.value.length], t);
			return r.length === 1 && r[0].slice(this.unmaskedValue.length).split("").forEach((t) => e.aggregate(super._appendCharRaw(t))), e;
		}
		return new G({ skip: !this.isComplete });
	}
	extractTail(e, t) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), new an("", e);
	}
	remove(e, t) {
		if (e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), e === t) return new G();
		let n = Math.min(super.nearestInputPos(0, U.FORCE_RIGHT), this.value.length), r;
		for (r = e; r >= 0 && !(this.enum.filter((e) => this.matchValue(e, this.value.slice(n, r), n)).length > 1); --r);
		let i = super.remove(r, t);
		return i.tailShift += r - e, i;
	}
	get isComplete() {
		return this.enum.indexOf(this.value) >= 0;
	}
};
gn.DEFAULTS = {
	...dn.DEFAULTS,
	matchValue: (e, t, n) => e.indexOf(t, n) === n
}, W.MaskedEnum = gn, W.MaskedFunction = class extends on {
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		super._update({
			...e,
			validate: e.mask
		});
	}
};
// ../../../node_modules/imask/esm/masked/number.js
var _n, vn = class e extends on {
	constructor(t) {
		super({
			...e.DEFAULTS,
			...t
		});
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		super._update(e), this._updateRegExps();
	}
	_updateRegExps() {
		let e = "^" + (this.allowNegative ? "[+|\\-]?" : ""), t = (this.scale ? "(" + Gt(this.radix) + "\\d{0," + this.scale + "})?" : "") + "$";
		this._numberRegExp = RegExp(e + "\\d*" + t), this._mapToRadixRegExp = RegExp("[" + this.mapToRadix.map(Gt).join("") + "]", "g"), this._thousandsSeparatorRegExp = new RegExp(Gt(this.thousandsSeparator), "g");
	}
	_removeThousandsSeparators(e) {
		return e.replace(this._thousandsSeparatorRegExp, "");
	}
	_insertThousandsSeparators(e) {
		let t = e.split(this.radix);
		return t[0] = t[0].replace(/\B(?=(\d{3})+(?!\d))/g, this.thousandsSeparator), t.join(this.radix);
	}
	doPrepareChar(e, t) {
		t === void 0 && (t = {});
		let [n, r] = super.doPrepareChar(this._removeThousandsSeparators(this.scale && this.mapToRadix.length && (t.input && t.raw || !t.input && !t.raw) ? e.replace(this._mapToRadixRegExp, this.radix) : e), t);
		return e && !n && (r.skip = !0), n && !this.allowPositive && !this.value && n !== "-" && r.aggregate(this._appendChar("-")), [n, r];
	}
	_separatorsCount(e, t) {
		t === void 0 && (t = !1);
		let n = 0;
		for (let r = 0; r < e; ++r) this._value.indexOf(this.thousandsSeparator, r) === r && (++n, t && (e += this.thousandsSeparator.length));
		return n;
	}
	_separatorsCountFromSlice(e) {
		return e === void 0 && (e = this._value), this._separatorsCount(this._removeThousandsSeparators(e).length, !0);
	}
	extractInput(e, t, n) {
		return e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), [e, t] = this._adjustRangeWithSeparators(e, t), this._removeThousandsSeparators(super.extractInput(e, t, n));
	}
	_appendCharRaw(t, n) {
		n === void 0 && (n = {});
		let r = n.tail && n._beforeTailState ? n._beforeTailState._value : this._value, i = this._separatorsCountFromSlice(r);
		this._value = this._removeThousandsSeparators(this.value);
		let a = this._value;
		this._value += t;
		let o = this.number, s = !isNaN(o), c = !1;
		if (s) {
			let t;
			this.min != null && this.min < 0 && this.number < this.min && (t = this.min), this.max != null && this.max > 0 && this.number > this.max && (t = this.max), t != null && (this.autofix ? (this._value = this.format(t, this).replace(e.UNMASKED_RADIX, this.radix), c ||= a === this._value && !n.tail) : s = !1), s &&= !!this._value.match(this._numberRegExp);
		}
		let l;
		s ? l = new G({
			inserted: this._value.slice(a.length),
			rawInserted: c ? "" : t,
			skip: c
		}) : (this._value = a, l = new G()), this._value = this._insertThousandsSeparators(this._value);
		let u = n.tail && n._beforeTailState ? n._beforeTailState._value : this._value, d = this._separatorsCountFromSlice(u);
		return l.tailShift += (d - i) * this.thousandsSeparator.length, l;
	}
	_findSeparatorAround(e) {
		if (this.thousandsSeparator) {
			let t = e - this.thousandsSeparator.length + 1, n = this.value.indexOf(this.thousandsSeparator, t);
			if (n <= e) return n;
		}
		return -1;
	}
	_adjustRangeWithSeparators(e, t) {
		let n = this._findSeparatorAround(e);
		n >= 0 && (e = n);
		let r = this._findSeparatorAround(t);
		return r >= 0 && (t = r + this.thousandsSeparator.length), [e, t];
	}
	remove(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length), [e, t] = this._adjustRangeWithSeparators(e, t);
		let n = this.value.slice(0, e), r = this.value.slice(t), i = this._separatorsCount(n.length);
		return this._value = this._insertThousandsSeparators(this._removeThousandsSeparators(n + r)), new G({ tailShift: (this._separatorsCountFromSlice(n) - i) * this.thousandsSeparator.length });
	}
	nearestInputPos(e, t) {
		if (!this.thousandsSeparator) return e;
		switch (t) {
			case U.NONE:
			case U.LEFT:
			case U.FORCE_LEFT: {
				let n = this._findSeparatorAround(e - 1);
				if (n >= 0) {
					let r = n + this.thousandsSeparator.length;
					if (e < r || this.value.length <= r || t === U.FORCE_LEFT) return n;
				}
				break;
			}
			case U.RIGHT:
			case U.FORCE_RIGHT: {
				let t = this._findSeparatorAround(e);
				if (t >= 0) return t + this.thousandsSeparator.length;
			}
		}
		return e;
	}
	doCommit() {
		if (this.value) {
			let e = this.number, t = e;
			this.min != null && (t = Math.max(t, this.min)), this.max != null && (t = Math.min(t, this.max)), t !== e && (this.unmaskedValue = this.format(t, this));
			let n = this.value;
			this.normalizeZeros && (n = this._normalizeZeros(n)), this.padFractionalZeros && this.scale > 0 && (n = this._padFractionalZeros(n)), this._value = n;
		}
		super.doCommit();
	}
	_normalizeZeros(e) {
		let t = this._removeThousandsSeparators(e).split(this.radix);
		return t[0] = t[0].replace(/^(\D*)(0*)(\d*)/, (e, t, n, r) => t + r), e.length && !/\d$/.test(t[0]) && (t[0] += "0"), t.length > 1 && (t[1] = t[1].replace(/0*$/, ""), t[1].length || (t.length = 1)), this._insertThousandsSeparators(t.join(this.radix));
	}
	_padFractionalZeros(e) {
		if (!e) return e;
		let t = e.split(this.radix);
		return t.length < 2 && t.push(""), t[1] = t[1].padEnd(this.scale, "0"), t.join(this.radix);
	}
	doSkipInvalid(t, n, r) {
		n === void 0 && (n = {});
		let i = this.scale === 0 && t !== this.thousandsSeparator && (t === this.radix || t === e.UNMASKED_RADIX || this.mapToRadix.includes(t));
		return super.doSkipInvalid(t, n, r) && !i;
	}
	get unmaskedValue() {
		return this._removeThousandsSeparators(this._normalizeZeros(this.value)).replace(this.radix, e.UNMASKED_RADIX);
	}
	set unmaskedValue(e) {
		super.unmaskedValue = e;
	}
	get typedValue() {
		return this.parse(this.unmaskedValue, this);
	}
	set typedValue(t) {
		this.rawInputValue = this.format(t, this).replace(e.UNMASKED_RADIX, this.radix);
	}
	get number() {
		return this.typedValue;
	}
	set number(e) {
		this.typedValue = e;
	}
	get allowNegative() {
		return this.min != null && this.min < 0 || this.max != null && this.max < 0;
	}
	get allowPositive() {
		return this.min != null && this.min > 0 || this.max != null && this.max > 0;
	}
	typedValueEquals(t) {
		return (super.typedValueEquals(t) || e.EMPTY_VALUES.includes(t) && e.EMPTY_VALUES.includes(this.typedValue)) && (t !== 0 || this.value !== "");
	}
};
_n = vn, vn.UNMASKED_RADIX = ".", vn.EMPTY_VALUES = [...on.EMPTY_VALUES, 0], vn.DEFAULTS = {
	...on.DEFAULTS,
	mask: Number,
	radix: ",",
	thousandsSeparator: "",
	mapToRadix: [_n.UNMASKED_RADIX],
	min: -(2 ** 53 - 1),
	max: 2 ** 53 - 1,
	scale: 2,
	normalizeZeros: !0,
	padFractionalZeros: !1,
	parse: Number,
	format: (e) => e.toLocaleString("en-US", {
		useGrouping: !1,
		maximumFractionDigits: 20
	})
}, W.MaskedNumber = vn;
// ../../../node_modules/imask/esm/masked/pipe.js
var yn = {
	MASKED: "value",
	UNMASKED: "unmaskedValue",
	TYPED: "typedValue"
};
function bn(e, t, n) {
	t === void 0 && (t = yn.MASKED), n === void 0 && (n = yn.MASKED);
	let r = Xt(e);
	return (e) => r.runIsolated((r) => (r[t] = e, r[n]));
}
W.PIPE_TYPE = yn, W.createPipe = bn, W.pipe = function(e, t, n, r) {
	return bn(t, n, r)(e);
}, W.RepeatBlock = class extends dn {
	get repeatFrom() {
		return (Array.isArray(this.repeat) ? this.repeat[0] : this.repeat === 1e400 ? 0 : this.repeat) ?? 0;
	}
	get repeatTo() {
		return (Array.isArray(this.repeat) ? this.repeat[1] : this.repeat) ?? 1e400;
	}
	constructor(e) {
		super(e);
	}
	updateOptions(e) {
		super.updateOptions(e);
	}
	_update(e) {
		let { repeat: t, ...n } = Yt(e);
		this._blockOpts = Object.assign({}, this._blockOpts, n);
		let r = Xt(this._blockOpts);
		this.repeat = t ?? r.repeat ?? this.repeat ?? 1e400, super._update({
			mask: "m".repeat(Math.max(this.repeatTo === 1e400 && this._blocks?.length || 0, this.repeatFrom)),
			blocks: { m: r },
			eager: r.eager,
			overwrite: r.overwrite,
			skipInvalid: r.skipInvalid,
			lazy: r.lazy,
			placeholderChar: r.placeholderChar,
			displayChar: r.displayChar
		});
	}
	_allocateBlock(e) {
		if (e < this._blocks.length) return this._blocks[e];
		if (this.repeatTo === 1e400 || this._blocks.length < this.repeatTo) return this._blocks.push(Xt(this._blockOpts)), this.mask += "m", this._blocks[this._blocks.length - 1];
	}
	_appendCharRaw(e, t) {
		t === void 0 && (t = {});
		let n = new G();
		for (let s = (r = (i = this._mapPosToBlock(this.displayValue.length))?.index) ?? Math.max(this._blocks.length - 1, 0), c, l; c = (a = this._blocks[s]) ?? (l = !l && this._allocateBlock(s)); ++s) {
			var r, i, a, o;
			let u = c._appendChar(e, {
				...t,
				_beforeTailState: (o = t._beforeTailState) == null || (o = o._blocks) == null ? void 0 : o[s]
			});
			if (u.skip && l) {
				this._blocks.pop(), this.mask = this.mask.slice(1);
				break;
			}
			if (n.aggregate(u), u.consumed) break;
		}
		return n;
	}
	_trimEmptyTail(e, t) {
		e === void 0 && (e = 0);
		let n = Math.max(this._mapPosToBlock(e)?.index || 0, this.repeatFrom, 0), r;
		t != null && (r = this._mapPosToBlock(t)?.index), r ??= this._blocks.length - 1;
		let i = 0;
		for (let e = r; n <= e && !this._blocks[e].unmaskedValue; --e, ++i);
		i && (this._blocks.splice(r - i + 1, i), this.mask = this.mask.slice(i));
	}
	reset() {
		super.reset(), this._trimEmptyTail();
	}
	remove(e, t) {
		e === void 0 && (e = 0), t === void 0 && (t = this.displayValue.length);
		let n = super.remove(e, t);
		return this._trimEmptyTail(e, t), n;
	}
	totalInputPositions(e, t) {
		return e === void 0 && (e = 0), t == null && this.repeatTo === 1e400 ? 1e400 : super.totalInputPositions(e, t);
	}
	get state() {
		return super.state;
	}
	set state(e) {
		this._blocks.length = e._blocks.length, this.mask = this.mask.slice(0, this._blocks.length), super.state = e;
	}
};
// ../../../node_modules/imask/esm/index.js
try {
	globalThis.IMask = W;
} catch {}
// ../../../node_modules/react-imask/esm/mixin.js
var xn = {
	mask: H.default.oneOfType([
		H.default.array,
		H.default.func,
		H.default.string,
		H.default.instanceOf(RegExp),
		H.default.oneOf([
			Date,
			Number,
			W.Masked
		]),
		H.default.instanceOf(W.Masked)
	]),
	value: H.default.any,
	unmask: H.default.oneOfType([H.default.bool, H.default.oneOf(["typed"])]),
	prepare: H.default.func,
	prepareChar: H.default.func,
	validate: H.default.func,
	commit: H.default.func,
	overwrite: H.default.oneOfType([H.default.bool, H.default.oneOf(["shift"])]),
	eager: H.default.oneOfType([H.default.bool, H.default.oneOf(["append", "remove"])]),
	skipInvalid: H.default.bool,
	onAccept: H.default.func,
	onComplete: H.default.func,
	placeholderChar: H.default.string,
	displayChar: H.default.string,
	lazy: H.default.bool,
	definitions: H.default.object,
	blocks: H.default.object,
	enum: H.default.arrayOf(H.default.string),
	maxLength: H.default.number,
	from: H.default.number,
	to: H.default.number,
	pattern: H.default.string,
	format: H.default.func,
	parse: H.default.func,
	autofix: H.default.oneOfType([H.default.bool, H.default.oneOf(["pad"])]),
	radix: H.default.string,
	thousandsSeparator: H.default.string,
	mapToRadix: H.default.arrayOf(H.default.string),
	scale: H.default.number,
	normalizeZeros: H.default.bool,
	padFractionalZeros: H.default.bool,
	min: H.default.oneOfType([H.default.number, H.default.instanceOf(Date)]),
	max: H.default.oneOfType([H.default.number, H.default.instanceOf(Date)]),
	dispatch: H.default.func,
	inputRef: H.default.oneOfType([H.default.func, H.default.shape({ current: H.default.object })])
}, Sn = Object.keys(xn).filter((e) => e !== "value"), Cn = [
	"value",
	"unmask",
	"onAccept",
	"onComplete",
	"inputRef"
], wn = Sn.filter((e) => Cn.indexOf(e) < 0);
function Tn(e) {
	var t = class extends B.Component {
		constructor(e) {
			super(e), this._inputRef = this._inputRef.bind(this);
		}
		componentDidMount() {
			this.props.mask && this.initMask();
		}
		componentDidUpdate() {
			let e = this.props, t = this._extractMaskOptionsFromProps(e);
			if (t.mask) this.maskRef ? (this.maskRef.updateOptions(t), "value" in e && e.value !== void 0 && (this.maskValue = e.value)) : this.initMask(t);
			else if (this.destroyMask(), "value" in e && e.value !== void 0) {
				var n;
				(n = this.element) != null && n.isContentEditable && this.element.tagName !== "INPUT" && this.element.tagName !== "TEXTAREA" ? this.element.textContent = e.value : this.element.value = e.value;
			}
		}
		componentWillUnmount() {
			this.destroyMask();
		}
		_inputRef(e) {
			this.element = e, this.props.inputRef && (Object.prototype.hasOwnProperty.call(this.props.inputRef, "current") ? this.props.inputRef.current = e : this.props.inputRef(e));
		}
		initMask(e) {
			e === void 0 && (e = this._extractMaskOptionsFromProps(this.props)), this.maskRef = W(this.element, e).on("accept", this._onAccept.bind(this)).on("complete", this._onComplete.bind(this)), "value" in this.props && this.props.value !== void 0 && (this.maskValue = this.props.value);
		}
		destroyMask() {
			this.maskRef && (this.maskRef.destroy(), delete this.maskRef);
		}
		_extractMaskOptionsFromProps(e) {
			let { ...t } = e;
			return Object.keys(t).filter((e) => wn.indexOf(e) < 0).forEach((e) => {
				delete t[e];
			}), t;
		}
		_extractNonMaskProps(e) {
			let { ...t } = e;
			return Sn.forEach((e) => {
				e !== "maxLength" && delete t[e];
			}), "defaultValue" in t || (t.defaultValue = e.mask ? "" : t.value), delete t.value, t;
		}
		get maskValue() {
			return this.maskRef ? this.props.unmask === "typed" ? this.maskRef.typedValue : this.props.unmask ? this.maskRef.unmaskedValue : this.maskRef.value : "";
		}
		set maskValue(e) {
			this.maskRef && (e = e == null && this.props.unmask !== "typed" ? "" : e, this.props.unmask === "typed" ? this.maskRef.typedValue = e : this.props.unmask ? this.maskRef.unmaskedValue = e : this.maskRef.value = e);
		}
		_onAccept(e) {
			this.props.onAccept && this.maskRef && this.props.onAccept(this.maskValue, this.maskRef, e);
		}
		_onComplete(e) {
			this.props.onComplete && this.maskRef && this.props.onComplete(this.maskValue, this.maskRef, e);
		}
		render() {
			return B.createElement(e, {
				...this._extractNonMaskProps(this.props),
				inputRef: this._inputRef
			});
		}
	};
	let n = (t.displayName = void 0, t.propTypes = void 0, t);
	return n.displayName = "IMask(" + (e.displayName || e.name || "Component") + ")", n.propTypes = xn, B.forwardRef((e, t) => B.createElement(n, {
		...e,
		ref: t
	}));
}
// ../../../node_modules/react-imask/esm/input.js
var En = Tn((e) => {
	let { inputRef: t, ...n } = e;
	return B.createElement("input", {
		...n,
		ref: t
	});
}), Dn = B.forwardRef((e, t) => B.createElement(En, {
	...e,
	ref: t
})), On = (e = {}) => Object.entries(e).reduce((e, [t, n]) => (n !== void 0 && (e[t] = n), e), {}), kn = (...e) => (t) => {
	e.filter((e) => typeof e == "function").forEach((e) => e(t));
}, An = ({ defaultValue: e, value: t }) => {
	let [n, r] = (0, B.useState)(!!e || e === 0);
	return [!!t || t === 0 || n, (e) => r(!!e.target.value)];
}, jn = (e, t) => {
	let [n, r] = (0, B.useState)(t || []), i = (e) => (r((t) => [...t, e]), e), a = () => {
		let t = ie(`${e}-`);
		return i(t);
	}, o = (e) => {
		r((t) => t.filter((t) => t !== e));
	};
	return [n, (e) => {
		let [t, n] = (0, B.useState)(e);
		return (0, B.useEffect)(() => (e ? i(e) : t || n(a()), () => o(t)), [t, e]), t;
	}];
}, Mn = (e) => e, Nn = /*#__PURE__*/ B.createContext({
	getControlProps: Mn,
	useSetIsControlGroupEffect: () => {},
	getLabelProps: Mn,
	getDescriptorProps: Mn,
	hasFormGroupProvider: !1
}), Pn = () => B.useContext(Nn);
function Fn(e) {
	let [t, n] = (0, B.useState)(e);
	return [t, (e) => {
		(0, B.useEffect)(() => n(e), [e]);
	}];
}
function In({ children: e, controlId: t, isInvalid: n, isValid: r, size: i }) {
	let a = (0, B.useMemo)(() => t || ie("form-field"), [t]), [o, s] = jn(a), [c, l] = jn(a), [u, d] = Fn(!1), f = {
		getControlProps: (0, B.useCallback)((e) => {
			let t = u ? c : void 0;
			return On({
				...e,
				"aria-describedby": (0, V.default)(e["aria-describedby"], o) || void 0,
				"aria-labelledby": (0, V.default)(e["aria-labelledby"], t) || void 0,
				id: a
			});
		}, [
			u,
			o,
			c,
			a
		]),
		getLabelProps: (e) => {
			let t = l(e?.id);
			return u ? {
				...e,
				id: t
			} : {
				...e,
				htmlFor: a
			};
		},
		getDescriptorProps: (e) => {
			let t = s(e?.id);
			return {
				...e,
				id: t
			};
		},
		useSetIsControlGroupEffect: d,
		isControlGroup: u,
		controlId: a,
		isInvalid: n,
		isValid: r,
		size: i,
		hasFormGroupProvider: !0
	};
	return /*#__PURE__*/ B.createElement(Nn.Provider, { value: f }, e);
}
// ../../../node_modules/@openedx/paragon/dist/Form/constants.js
var Ln = {
	SMALL: "sm",
	LARGE: "lg"
}, Rn = {
	DEFAULT: "default",
	VALID: "valid",
	INVALID: "invalid",
	WARNING: "warning",
	CRITERIA_EMPTY: "criteria-empty",
	CRITERIA_VALID: "criteria-valid",
	CRITERIA_INVALID: "criteria-invalid"
}, zn = {
	[Rn.DEFAULT]: null,
	[Rn.VALID]: ee,
	[Rn.INVALID]: P,
	[Rn.WARNING]: m,
	[Rn.CRITERIA_EMPTY]: i,
	[Rn.CRITERIA_VALID]: se,
	[Rn.CRITERIA_INVALID]: j
}, Bn = ({ isInvalid: e, isValid: t }) => t ? Rn.VALID : e ? Rn.INVALID : Rn.DEFAULT;
function Vn({ type: e, customIcon: n }) {
	if (n) return n;
	let r = zn[e];
	return r ? /*#__PURE__*/ B.createElement(t, { src: r }) : null;
}
Vn.propTypes = {
	type: H.default.oneOf(Object.values(Rn)),
	customIcon: H.default.node
}, Vn.defaultProps = {
	type: void 0,
	customIcon: void 0
};
function Hn({ children: e, type: t, icon: n, muted: r, hasIcon: i, ...a }) {
	let o = (0, V.default)(a.className, "pgn__form-text", `pgn__form-text-${t}`, { "text-muted": r });
	return /*#__PURE__*/ B.createElement("div", {
		...a,
		className: o
	}, i && /*#__PURE__*/ B.createElement(Vn, {
		customIcon: n,
		type: t
	}), /*#__PURE__*/ B.createElement("div", null, e));
}
Hn.propTypes = {
	children: H.default.node.isRequired,
	className: H.default.string,
	hasIcon: H.default.bool,
	type: H.default.oneOf([
		"default",
		"valid",
		"invalid",
		"warning",
		"criteria-empty",
		"criteria-valid",
		"criteria-invalid"
	]),
	icon: H.default.node,
	muted: H.default.bool
}, Hn.defaultProps = {
	hasIcon: !0,
	type: "default",
	icon: void 0,
	className: void 0,
	muted: !1
};
// ../../../node_modules/@openedx/paragon/dist/Form/FormControlFeedback.js
function Un({ children: e, ...t }) {
	let { getDescriptorProps: n, isInvalid: r, isValid: i } = Pn(), a = n(t), o = (0, V.default)("pgn__form-control-description", t.className), s = t.type || Bn({
		isInvalid: r,
		isValid: i
	});
	return /*#__PURE__*/ B.createElement(Hn, {
		...a,
		className: o,
		type: s
	}, e);
}
Un.propTypes = {
	children: H.default.node.isRequired,
	className: H.default.string,
	hasIcon: H.default.bool,
	type: H.default.oneOf([
		"default",
		"valid",
		"invalid",
		"warning",
		"criteria-empty",
		"criteria-valid",
		"criteria-invalid"
	]),
	icon: H.default.node,
	muted: H.default.bool
}, Un.defaultProps = {
	hasIcon: !0,
	type: void 0,
	icon: void 0,
	className: void 0,
	muted: !1
};
// ../../../node_modules/@openedx/paragon/dist/Form/FormControlFloatingLabel.js
function Wn({ children: e }) {
	let { controlId: t } = Pn();
	return /*#__PURE__*/ B.createElement("div", { className: "pgn__form-control-floating-label" }, /*#__PURE__*/ B.createElement("div", { className: "pgn__form-control-floating-label-content" }, /*#__PURE__*/ B.createElement("label", {
		className: "pgn__form-control-floating-label-text",
		htmlFor: t
	}, e)));
}
// ../../../node_modules/@openedx/paragon/dist/Form/FormControlDecorator.js
function Gn({ children: e, location: t = "leading" }) {
	return /*#__PURE__*/ B.createElement("div", { className: `pgn__form-control-decorator pgn__form-control-decorator-${t}` }, e);
}
// ../../../node_modules/@openedx/paragon/dist/Form/FormControlDecoratorGroup.js
function Kn({ children: e, leadingElement: t, trailingElement: n, floatingLabel: r, className: i, ...a }) {
	let o = Pn(a), s = a.size || o.size;
	return /*#__PURE__*/ B.createElement("div", {
		className: (0, V.default)("pgn__form-control-decorator-group", {
			"has-prepended-node": !!t,
			"has-appended-node": !!n,
			"has-leading-element": !!t,
			"has-trailing-element": !!n,
			"has-floating-label": !!r,
			"pgn__form-control-decorator-group-lg": s === Ln.LARGE,
			"pgn__form-control-decorator-group-sm": s === Ln.SMALL
		}, i),
		...a
	}, e, t && /*#__PURE__*/ B.createElement(Gn, { location: "leading" }, t), n && /*#__PURE__*/ B.createElement(Gn, { location: "trailing" }, n), r && /*#__PURE__*/ B.createElement(Wn, null, r));
}
Kn.propTypes = {
	children: H.default.node.isRequired,
	leadingElement: H.default.node,
	trailingElement: H.default.node,
	floatingLabel: H.default.node,
	className: H.default.string,
	size: H.default.oneOf([Ln.SMALL, Ln.LARGE])
}, Kn.defaultProps = {
	leadingElement: void 0,
	trailingElement: void 0,
	floatingLabel: void 0,
	className: void 0,
	size: void 0
};
// ../../../node_modules/@openedx/paragon/dist/Form/FormControl.js
var qn = /*#__PURE__*/ B.forwardRef(({ as: e, className: t, controlClassName: n, leadingElement: r, trailingElement: i, floatingLabel: a, autoResize: o, onChange: s, inputMask: c, ...l }, u) => {
	let { isInvalid: d, isValid: f, getControlProps: p, ...m } = Pn(), h = B.useRef(), g = u || h, _ = l.size || m.size, [v, y] = An({
		defaultValue: l.defaultValue,
		value: l.value
	}), b = (0, B.useCallback)(() => {
		e === "textarea" && o && (!g.current.initialHeight && !g.current.offsets && (g.current.initialHeight = g.current.offsetHeight, g.current.offsets = g.current.offsetHeight - g.current.clientHeight), g.current.style.height = `${g.current.initialHeight}px`, g.current.style.height = `${g.current.scrollHeight + g.current.offsets}px`);
	}, [
		e,
		o,
		g
	]);
	(0, B.useEffect)(() => {
		b();
	}, [b]);
	let x = p({
		...l,
		onBlur: kn(y, l.onBlur)
	});
	return /*#__PURE__*/ B.createElement(Kn, {
		size: _,
		leadingElement: r,
		trailingElement: i,
		floatingLabel: a,
		className: t
	}, /*#__PURE__*/ B.createElement(nt, {
		as: c ? Dn : e,
		ref: g,
		size: _,
		isInvalid: d,
		isValid: f,
		className: (0, V.default)(n, { "has-value": v }),
		onChange: (e) => {
			b(), s && s(e);
		},
		mask: c,
		...x
	}));
});
qn.Feedback = Un, qn.Description = Un, qn.propTypes = {
	className: H.default.string,
	as: H.default.elementType,
	onChange: H.default.func,
	defaultValue: H.default.oneOfType([H.default.string, H.default.number]),
	value: H.default.oneOfType([H.default.string, H.default.number]),
	id: H.default.string,
	controlClassName: H.default.string,
	size: H.default.oneOf(["sm", "lg"]),
	leadingElement: H.default.node,
	trailingElement: H.default.node,
	floatingLabel: H.default.node,
	plaintext: H.default.bool,
	isValid: H.default.bool,
	isInvalid: H.default.bool,
	autoResize: H.default.bool,
	inputMask: H.default.string
}, qn.defaultProps = {
	as: "input",
	className: void 0,
	id: void 0,
	controlClassName: void 0,
	onChange: void 0,
	defaultValue: void 0,
	value: void 0,
	size: void 0,
	leadingElement: void 0,
	trailingElement: void 0,
	floatingLabel: void 0,
	plaintext: !1,
	isValid: void 0,
	isInvalid: void 0,
	autoResize: !1,
	inputMask: void 0
};
// ../../../node_modules/@openedx/paragon/dist/Form/FormLabel.js
function Jn({ children: e, isInline: t = !1, ...n }) {
	let { size: r, isControlGroup: i, getLabelProps: a } = Pn(), o = (0, V.default)("pgn__form-label", {
		"pgn__form-label-inline": t,
		"pgn__form-label-lg": r === Ln.LARGE,
		"pgn__form-label-sm": r === Ln.SMALL
	}, n.className), s = a({
		...n,
		className: o
	}), c = i ? "p" : "label";
	return /*#__PURE__*/ B.createElement(c, s, e);
}
var Yn = /*#__PURE__*/ B.createContext({
	getRadioControlProps: (e) => e,
	hasRadioSetProvider: !1
}), Xn = () => (0, B.useContext)(Yn);
function Zn({ children: e, name: t, onBlur: n, onFocus: r, onChange: i, value: a, defaultValue: o }) {
	let s = !o && a !== void 0, c = {
		name: t,
		value: a,
		defaultValue: o,
		getRadioControlProps: (e) => ({
			...e,
			name: t,
			/* istanbul ignore next */
			onBlur: e.onBlur ? kn(n, e.onBlur) : n,
			/* istanbul ignore next */
			onFocus: e.onFocus ? kn(r, e.onFocus) : r,
			/* istanbul ignore next */
			onChange: e.onChange ? kn(i, e.onChange) : i,
			checked: s ? a === e.value : void 0,
			defaultChecked: s ? void 0 : o === e.value
		}),
		onBlur: n,
		onFocus: r,
		onChange: i,
		hasRadioSetProvider: !0
	};
	return /*#__PURE__*/ B.createElement(Yn.Provider, { value: c }, e);
}
Zn.propTypes = {
	children: H.default.node.isRequired,
	name: H.default.string.isRequired,
	onBlur: H.default.func,
	onFocus: H.default.func,
	onChange: H.default.func,
	value: H.default.string,
	defaultValue: H.default.string
}, Zn.defaultProps = {
	onBlur: void 0,
	onFocus: void 0,
	onChange: void 0,
	value: void 0,
	defaultValue: void 0
};
// ../../../node_modules/@openedx/paragon/dist/Form/FormRadio.js
var Qn = /*#__PURE__*/ B.forwardRef((e, t) => {
	let { getControlProps: n } = Pn(), { getRadioControlProps: r, hasRadioSetProvider: i } = Xn(), a = n({
		...e,
		className: (0, V.default)("pgn__form-radio-input", e.className)
	});
	return i && (a = r(a)), /*#__PURE__*/ B.createElement("input", {
		...a,
		type: "radio",
		ref: t
	});
});
Qn.propTypes = { className: H.default.string }, Qn.defaultProps = { className: void 0 };
var $n = /*#__PURE__*/ B.forwardRef(({ children: e, className: t, controlClassName: n, labelClassName: r, description: i, isInvalid: a, isValid: o, ...s }, c) => /*#__PURE__*/ B.createElement(In, {
	controlId: s.id,
	isInvalid: a,
	isValid: o
}, /*#__PURE__*/ B.createElement("div", { className: (0, V.default)("pgn__form-radio", t, {
	"pgn__form-control-valid": o,
	"pgn__form-control-invalid": a,
	"pgn__form-control-disabled": s.disabled
}) }, /*#__PURE__*/ B.createElement(Qn, {
	ref: c,
	className: n,
	...s
}), /*#__PURE__*/ B.createElement("div", null, /*#__PURE__*/ B.createElement(Jn, { className: r }, e), i && /*#__PURE__*/ B.createElement(Un, { hasIcon: !1 }, i)))));
$n.propTypes = {
	id: H.default.string,
	children: H.default.node.isRequired,
	className: H.default.string,
	controlClassName: H.default.string,
	labelClassName: H.default.string,
	description: H.default.node,
	isInvalid: H.default.bool,
	isValid: H.default.bool,
	disabled: H.default.bool
}, $n.defaultProps = {
	id: void 0,
	className: void 0,
	controlClassName: void 0,
	labelClassName: void 0,
	description: void 0,
	isInvalid: !1,
	isValid: !1,
	disabled: !1
};
// ../../../node_modules/@openedx/paragon/dist/Form/FormControlSet.js
function er({ as: e, className: t, isInline: n, children: r, ...i }) {
	return /*#__PURE__*/ B.createElement(e, {
		className: (0, V.default)(t, {
			"pgn__form-control-set": !n,
			"pgn__form-control-set-inline": n
		}),
		...i
	}, r);
}
er.propTypes = {
	as: H.default.elementType,
	className: H.default.string,
	isInline: H.default.bool,
	children: H.default.node
}, er.defaultProps = {
	as: "div",
	className: void 0,
	isInline: !1,
	children: null
};
// ../../../node_modules/@openedx/paragon/dist/Form/FormRadioSet.js
function tr({ children: e, name: t, value: n, defaultValue: r, isInline: i, onChange: a, onFocus: o, onBlur: s, ...c }) {
	let { getControlProps: l, useSetIsControlGroupEffect: u } = Pn();
	u(!0);
	let d = l(c);
	return /*#__PURE__*/ B.createElement(Zn, {
		name: t,
		value: n,
		defaultValue: r,
		onFocus: o,
		onBlur: s,
		onChange: a
	}, /*#__PURE__*/ B.createElement(er, {
		role: "radiogroup",
		isInline: i,
		...d
	}, e));
}
tr.propTypes = {
	children: H.default.node.isRequired,
	className: H.default.string,
	name: H.default.string.isRequired,
	value: H.default.string,
	defaultValue: H.default.string,
	isInline: H.default.bool,
	onChange: H.default.func,
	onFocus: H.default.func,
	onBlur: H.default.func
}, tr.defaultProps = {
	className: void 0,
	value: void 0,
	defaultValue: void 0,
	isInline: !1,
	onChange: void 0,
	onFocus: void 0,
	onBlur: void 0
};
// ../../../node_modules/@openedx/paragon/node_modules/uuid/dist/esm-browser/rng.js
var nr, rr = /* @__PURE__ */ new Uint8Array(16);
function ir() {
	if (!nr && (nr = typeof crypto < "u" && crypto.getRandomValues && crypto.getRandomValues.bind(crypto), !nr)) throw Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
	return nr(rr);
}
// ../../../node_modules/@openedx/paragon/node_modules/uuid/dist/esm-browser/stringify.js
var ar = [];
for (let e = 0; e < 256; ++e) ar.push((e + 256).toString(16).slice(1));
function or(e, t = 0) {
	return ar[e[t + 0]] + ar[e[t + 1]] + ar[e[t + 2]] + ar[e[t + 3]] + "-" + ar[e[t + 4]] + ar[e[t + 5]] + "-" + ar[e[t + 6]] + ar[e[t + 7]] + "-" + ar[e[t + 8]] + ar[e[t + 9]] + "-" + ar[e[t + 10]] + ar[e[t + 11]] + ar[e[t + 12]] + ar[e[t + 13]] + ar[e[t + 14]] + ar[e[t + 15]];
}
var sr = { randomUUID: typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto) };
// ../../../node_modules/@openedx/paragon/node_modules/uuid/dist/esm-browser/v4.js
function cr(e, t, n) {
	if (sr.randomUUID && !t && !e) return sr.randomUUID();
	e ||= {};
	let r = e.random || (e.rng || ir)();
	if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
		n ||= 0;
		for (let e = 0; e < 16; ++e) t[n + e] = r[e];
		return t;
	}
	return or(r);
}
// ../../../node_modules/@openedx/paragon/dist/utils/propTypes/utils.js
var lr = (e, t, n) => ((r, i, a, ...o) => t(r) && r[i] === void 0 ? /* @__PURE__ */ Error(`${a}: ${i} is required when ${n}`) : e(r, i, a, ...o)), ur = (e, t) => t.every((t) => e[t] !== void 0), dr = (e, t) => lr(e, (e) => Array.isArray(t) ? ur(e, t) : e[t] === !0, `${t} ${Array.isArray(t) ? "are defined" : "is truthy"}`), fr = /*#__PURE__*/ B.forwardRef(({ className: e, screenReaderText: t, ...n }, r) => {
	let i = {
		...n,
		className: (0, V.default)("pgn__spinner", e),
		role: t ? "status" : void 0
	};
	return /*#__PURE__*/ B.createElement(St, {
		...i,
		ref: r
	}, t && /*#__PURE__*/ B.createElement("span", { className: "sr-only" }, t));
});
// ../../../node_modules/@openedx/paragon/dist/hooks/useArrowKeyNavigationHook.js
function pr({ event: e, currentIndex: t, activeElement: n }) {
	t !== -1 && (n.click(), e.preventDefault());
}
function mr({ event: e, currentIndex: t, availableElements: n }) {
	t === -1 && n[0].focus();
	let r;
	(e.key === "ArrowDown" || e.key === "ArrowRight") && (r = n[(t + 1) % n.length]), (e.key === "ArrowUp" || e.key === "ArrowLeft") && (r = t - 1 < 0 ? n[t - 1 + n.length] : n[t - 1]), e.key === "End" && (r = n[n.length - 1]), e.key === "Home" && ([r] = n), r?.focus(), e.preventDefault();
}
function hr({ event: e, ignoredKeys: t = [], parentNode: n, selectors: r = "a,button,input" }) {
	if (!n) return;
	let { key: i } = e;
	if (![
		"ArrowUp",
		"ArrowDown",
		"ArrowRight",
		"ArrowLeft",
		"Enter",
		"Home",
		"End"
	].includes(i) || t.includes(i)) return;
	let { activeElement: a } = document;
	if (!n.contains(a)) return;
	let o = n.querySelectorAll(r);
	if (!o.length) return;
	let s = Array.from(o).findIndex((e) => e === a);
	i === "Enter" && a && pr({
		event: e,
		currentIndex: s,
		activeElement: a
	}), mr({
		event: e,
		currentIndex: s,
		availableElements: o
	});
}
function gr(e = {}) {
	let { selectors: t, ignoredKeys: n } = e, r = (0, B.useRef)();
	return (0, B.useEffect)(() => {
		let e = (e) => {
			hr({
				event: e,
				ignoredKeys: n,
				parentNode: r.current,
				selectors: t
			});
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [n, t]), r;
}
// ../../../node_modules/@openedx/paragon/dist/Form/messages.js
var _r = pe({
	iconButtonOpened: {
		id: "pgn.FormAutosuggest.iconButtonOpened",
		defaultMessage: "Open the options menu",
		description: "A message shown in case when the autosuggest menu is closed."
	},
	iconButtonClosed: {
		id: "pgn.FormAutosuggest.iconButtonClosed",
		defaultMessage: "Close the options menu",
		description: "A message shown in case when the autosuggest menu is opened."
	}
}), vr = /*#__PURE__*/ (0, B.forwardRef)(({ children: e, arrowKeyNavigationSelector: n, ignoredArrowKeysNames: i, screenReaderText: a, value: o, isLoading: s, isValueRequired: c, valueRequiredErrorMessageText: l, isSelectionRequired: u, selectionRequiredErrorMessageText: d, hasCustomError: f, customErrorMessageText: p, onChange: m, helpMessage: h, ...g }, _) => {
	let y = A(), b = (0, B.useRef)(), x = gr({
		selectors: n,
		ignoredKeys: i
	}), [S, C] = (0, B.useState)(!1), [w, T] = (0, B.useState)(!1), [E, D] = (0, B.useState)(!1), [O, k] = (0, B.useState)(!1), [j, M] = (0, B.useState)(o?.userProvidedText || ""), [N, ee] = (0, B.useState)([]), [te, P] = (0, B.useState)(null), [ne, re] = (0, B.useState)(!0), [ie, F] = (0, B.useState)(""), ae = (e) => {
		P(e);
	}, I = () => {
		ee([]), C(!1), P(null);
	}, L = (e, t) => {
		let n = e.currentTarget.getAttribute("data-value"), r = e.currentTarget.id;
		D(!0), k(!0), M(n), m && (!o || o && n !== o.selectionValue) && m({
			userProvidedText: n,
			selectionValue: n,
			selectionId: r
		}), I(), t && t(e);
	};
	function R(t = "") {
		let n = B.Children.map(e, (e) => {
			let { children: t, onClick: n, ...r } = e.props, i = e.props.id ?? cr();
			return /*#__PURE__*/ B.cloneElement(e, {
				...r,
				children: t,
				"data-value": t,
				onClick: (e) => L(e, n),
				id: i,
				onFocus: () => ae(i)
			});
		});
		return t.length > 0 && (n = n.filter((e) => e.props.children.toLowerCase().includes(t.toLowerCase()))), n;
	}
	let oe = () => {
		ee(R(j)), re(!0), F(""), C(!0);
	}, z = /*#__PURE__*/ B.createElement(fe, {
		className: "pgn__form-autosuggest__icon-button",
		"data-testid": "autosuggest-iconbutton",
		tabIndex: "-1",
		src: S ? r : v,
		iconAs: t,
		size: "sm",
		variant: "secondary",
		alt: S ? y.formatMessage(_r.iconButtonClosed) : y.formatMessage(_r.iconButtonOpened),
		onClick: () => {
			S ? I() : oe();
		}
	}), se = () => {
		T(!0);
	}, ce = () => {
		f ? (re(!1), F(p)) : c && !E ? (re(!1), F(l)) : E && u && !O ? (re(!1), F(d)) : (re(!0), F(""));
	};
	(0, B.useImperativeHandle)(_, () => ({ updateErrorStateAndErrorMessage: ce }));
	let le = () => {
		T(!1), I(), ce();
	}, ue = (e) => {
		w && (e.key === "Escape" ? (e.preventDefault(), b && b.current.focus(), I()) : e.key === "Tab" && le());
	}, de = (e) => {
		x.current && !x.current.contains(e.target) && w && le();
	};
	(0, B.useEffect)(() => (document.addEventListener("keydown", ue), document.addEventListener("click", de, !0), () => {
		document.removeEventListener("click", de, !0), document.removeEventListener("keydown", ue);
	})), (0, B.useEffect)(() => {
		M(o ? o.userProvidedText ?? "" : ""), D(!!o && !!o.userProvidedText), k(!!o && !!o.selectionValue);
	}, [o]);
	let pe = () => {
		oe();
	}, me = (e) => {
		let t = e.target.value;
		if (!t.length) {
			M(""), D(!1), k(!1), ee([]), I(), m && m({
				userProvidedText: "",
				selectionValue: "",
				selectionId: ""
			});
			return;
		}
		D(!0);
		let n = R(t);
		ee(n);
		let r = n.find((e) => e.props.children.toLowerCase() === t.toLowerCase());
		r ? (k(!0), M(r.props.children), m && m({
			userProvidedText: r.props.children,
			selectionValue: r.props.children,
			selectionId: r.props.id
		})) : (k(!1), M(t), m && m({
			userProvidedText: t,
			selectionValue: "",
			selectionId: ""
		}));
	}, { getControlProps: he } = Pn(), ge = he(g);
	return /*#__PURE__*/ B.createElement("div", {
		className: "pgn__form-autosuggest__wrapper",
		ref: x,
		onFocus: se
	}, /*#__PURE__*/ B.createElement("div", {
		"aria-live": "assertive",
		className: "sr-only",
		"data-testid": "autosuggest-screen-reader-options-count"
	}, `${N.length} options found`), /*#__PURE__*/ B.createElement(In, {
		controlId: ge.id,
		isInvalid: !ne
	}, /*#__PURE__*/ B.createElement(qn, {
		ref: b,
		"aria-expanded": (N.length > 0).toString(),
		"aria-owns": "pgn__form-autosuggest__dropdown-box",
		role: "combobox",
		"aria-autocomplete": "list",
		autoComplete: "off",
		value: j,
		"aria-invalid": ie,
		"aria-activedescendant": te,
		onChange: me,
		onClick: pe,
		trailingElement: z,
		"data-testid": "autosuggest-textbox-input",
		...ge
	}), h && ne && /*#__PURE__*/ B.createElement(Un, { type: "default" }, h), !ne && /*#__PURE__*/ B.createElement(Un, {
		type: "invalid",
		"feedback-for": ge.name
	}, ie)), /*#__PURE__*/ B.createElement("ul", {
		id: "pgn__form-autosuggest__dropdown-box",
		className: "pgn__form-autosuggest__dropdown",
		role: "listbox"
	}, s ? /*#__PURE__*/ B.createElement("div", { className: "pgn__form-autosuggest__dropdown-loading" }, /*#__PURE__*/ B.createElement(fr, {
		animation: "border",
		variant: "dark",
		screenReaderText: a,
		"data-testid": "autosuggest-loading-spinner"
	})) : N.length > 0 && N));
});
vr.defaultProps = {
	arrowKeyNavigationSelector: "a:not(:disabled),li:not(:disabled, .btn-icon),input:not(:disabled)",
	ignoredArrowKeysNames: ["ArrowRight", "ArrowLeft"],
	isLoading: !1,
	className: null,
	floatingLabel: null,
	onChange: null,
	helpMessage: "",
	placeholder: "",
	value: null,
	isValueRequired: !1,
	valueRequiredErrorMessageText: null,
	isSelectionRequired: !1,
	selectionRequiredErrorMessageText: null,
	hasCustomError: !1,
	customErrorMessageText: null,
	readOnly: !1,
	children: null,
	name: "form-autosuggest",
	screenReaderText: "loading"
}, vr.propTypes = {
	arrowKeyNavigationSelector: H.default.string,
	ignoredArrowKeysNames: H.default.arrayOf(H.default.string),
	isLoading: H.default.bool,
	className: H.default.string,
	floatingLabel: H.default.string,
	onChange: H.default.func,
	helpMessage: H.default.string,
	placeholder: H.default.string,
	value: H.default.shape({
		userProvidedText: H.default.string,
		selectionValue: H.default.string,
		selectionId: H.default.string
	}),
	isValueRequired: H.default.bool,
	valueRequiredErrorMessageText: dr(H.default.string, "isValueRequired"),
	isSelectionRequired: H.default.bool,
	selectionRequiredErrorMessageText: dr(H.default.string, "isSelectionRequired"),
	hasCustomError: H.default.bool,
	customErrorMessageText: dr(H.default.string, "hasCustomError"),
	name: H.default.string,
	readOnly: H.default.bool,
	children: H.default.node,
	screenReaderText: H.default.string
};
// ../../../node_modules/@openedx/paragon/dist/Menu/MenuItem.js
function yr({ as: e = "button", children: n, defaultSelected: r = !1, iconAfter: i, iconBefore: a, ...o }) {
	let s = (0, V.default)(o.className, "pgn__menu-item");
	return /*#__PURE__*/ (0, B.createElement)(e, {
		...o,
		className: s
	}, /*#__PURE__*/ B.createElement(B.Fragment, null, a && /*#__PURE__*/ B.createElement(t, {
		className: "btn-icon-before",
		src: a
	}), /*#__PURE__*/ B.createElement("span", { className: "pgn__menu-item-text" }, n), /*#__PURE__*/ B.createElement("span", { className: "pgn__menu-item-content-spacer" }), i && /*#__PURE__*/ B.createElement(t, {
		className: "btn-icon-after",
		src: i
	})));
}
var br = /*#__PURE__*/ B.createContext({
	getCheckboxControlProps: (e) => e,
	hasCheckboxSetProvider: !1
}), xr = () => (0, B.useContext)(br);
function Sr({ children: e, name: t, onBlur: n, onFocus: r, onChange: i, value: a, defaultValue: o }) {
	let s = !o && Array.isArray(a), c = {
		name: t,
		value: a,
		defaultValue: o,
		getCheckboxControlProps: (e) => ({
			...e,
			name: t,
			/* istanbul ignore next */
			onBlur: e.onBlur ? kn(n, e.onBlur) : n,
			/* istanbul ignore next */
			onFocus: e.onFocus ? kn(r, e.onFocus) : r,
			/* istanbul ignore next */
			onChange: e.onChange ? kn(i, e.onChange) : i,
			checked: s ? a.includes(e.value) : void 0,
			defaultChecked: s ? void 0 : o && o.includes(e.value)
		}),
		onBlur: n,
		onFocus: r,
		onChange: i,
		hasCheckboxSetProvider: !0
	};
	return /*#__PURE__*/ B.createElement(br.Provider, { value: c }, e);
}
Sr.propTypes = {
	children: H.default.node.isRequired,
	name: H.default.string,
	onBlur: H.default.func,
	onFocus: H.default.func,
	onChange: H.default.func,
	value: H.default.arrayOf(H.default.string),
	defaultValue: H.default.arrayOf(H.default.string)
}, Sr.defaultProps = {
	onBlur: void 0,
	name: void 0,
	onFocus: void 0,
	onChange: void 0,
	value: void 0,
	defaultValue: void 0
};
// ../../../node_modules/@openedx/paragon/dist/Form/FormCheckbox.js
var Cr = /*#__PURE__*/ B.forwardRef(({ isIndeterminate: e, ...t }, n) => {
	let { getCheckboxControlProps: r, hasCheckboxSetProvider: i } = xr(), a = B.useRef(), o = n || a, { getControlProps: s } = Pn(), c = s({
		...t,
		className: (0, V.default)("pgn__form-checkbox-input", t.className)
	});
	return i && (c = r(c)), B.useEffect(() => {
		o.current && (o.current.indeterminate = e);
	}, [o, e]), /*#__PURE__*/ B.createElement("input", {
		type: "checkbox",
		...c,
		ref: o
	});
});
Cr.propTypes = {
	isIndeterminate: H.default.bool,
	className: H.default.string
}, Cr.defaultProps = {
	isIndeterminate: !1,
	className: void 0
};
var wr = /*#__PURE__*/ B.forwardRef(({ children: e, className: t, controlClassName: n, labelClassName: r, description: i, isInvalid: a, isValid: o, controlAs: s, floatLabelLeft: c, ...l }, u) => {
	let { hasCheckboxSetProvider: d } = xr(), { hasFormGroupProvider: f, useSetIsControlGroupEffect: p, getControlProps: m } = Pn();
	p(!0);
	let h = f && !d ? {
		...m({}),
		role: "group"
	} : {}, g = /*#__PURE__*/ B.createElement(s, {
		...l,
		className: n,
		ref: u
	});
	return /*#__PURE__*/ B.createElement(In, {
		controlId: l.id,
		isInvalid: a,
		isValid: o
	}, /*#__PURE__*/ B.createElement("div", {
		className: (0, V.default)("pgn__form-checkbox", t, {
			"pgn__form-control-valid": o,
			"pgn__form-control-invalid": a,
			"pgn__form-control-disabled": l.disabled,
			"pgn__form-control-label-left": !!c
		}),
		...h
	}, g, /*#__PURE__*/ B.createElement("div", null, /*#__PURE__*/ B.createElement(Jn, { className: r }, e), i && /*#__PURE__*/ B.createElement(Un, { hasIcon: !1 }, i))));
});
wr.propTypes = {
	id: H.default.string,
	children: H.default.node.isRequired,
	className: H.default.string,
	controlClassName: H.default.string,
	labelClassName: H.default.string,
	description: H.default.node,
	isInvalid: H.default.bool,
	isValid: H.default.bool,
	controlAs: H.default.elementType,
	floatLabelLeft: H.default.bool,
	disabled: H.default.bool
}, wr.defaultProps = {
	id: void 0,
	className: void 0,
	controlClassName: void 0,
	labelClassName: void 0,
	description: void 0,
	isInvalid: !1,
	isValid: !1,
	controlAs: Cr,
	floatLabelLeft: !1,
	disabled: !1
};
// ../../../node_modules/@openedx/paragon/dist/Form/FormSwitch.js
var Tr = /*#__PURE__*/ B.forwardRef(({ isIndeterminate: e, ...t }, n) => {
	let r = B.useRef(), i = n || r, { getControlProps: a } = Pn(), o = a({
		...t,
		className: (0, V.default)("pgn__form-switch-input", t.className)
	});
	return B.useEffect(() => {
		i.current && (i.current.indeterminate = e);
	}, [i, e]), /*#__PURE__*/ B.createElement("input", {
		type: "checkbox",
		...o,
		ref: i
	});
});
Tr.propTypes = {
	isIndeterminate: H.default.bool,
	className: H.default.string
}, Tr.defaultProps = {
	isIndeterminate: !1,
	className: void 0
};
var Er = /*#__PURE__*/ B.forwardRef(({ children: e, className: t, helperText: n, ...r }, i) => /*#__PURE__*/ B.createElement("div", { className: "d-inline-flex flex-column" }, /*#__PURE__*/ B.createElement(wr, {
	className: (0, V.default)("pgn__form-switch", t),
	...r,
	role: "switch",
	ref: i,
	controlAs: Tr,
	isValid: null,
	isInvalid: null,
	description: null
}, e), n && /*#__PURE__*/ B.createElement("div", { className: "pgn__form-switch-helper-text" }, n)));
Er.propTypes = {
	children: H.default.node.isRequired,
	className: H.default.string,
	labelClassName: H.default.string,
	helperText: H.default.node,
	floatLabelLeft: H.default.bool
}, Er.defaultProps = {
	className: void 0,
	labelClassName: void 0,
	helperText: void 0,
	floatLabelLeft: !1
};
// ../../../node_modules/@openedx/paragon/dist/Form/FormCheckboxSet.js
function Dr({ children: e, name: t, value: n, defaultValue: r, isInline: i, onChange: a, onFocus: o, onBlur: s, ...c }) {
	let { getControlProps: l, useSetIsControlGroupEffect: u } = Pn();
	u(!0);
	let d = l(c);
	return /*#__PURE__*/ B.createElement(Sr, {
		name: t,
		value: n,
		defaultValue: r,
		onFocus: o,
		onBlur: s,
		onChange: a
	}, /*#__PURE__*/ B.createElement(er, {
		role: "group",
		isInline: i,
		...d
	}, e));
}
Dr.propTypes = {
	children: H.default.node.isRequired,
	className: H.default.string,
	name: H.default.string.isRequired,
	value: H.default.arrayOf(H.default.string),
	defaultValue: H.default.arrayOf(H.default.string),
	isInline: H.default.bool,
	onChange: H.default.func,
	onFocus: H.default.func,
	onBlur: H.default.func
}, Dr.defaultProps = {
	className: void 0,
	value: void 0,
	defaultValue: void 0,
	isInline: !1,
	onChange: void 0,
	onFocus: void 0,
	onBlur: void 0
};
// ../../../node_modules/@openedx/paragon/dist/Form/FormSwitchSet.js
var Or = Dr, K = mt;
K.Control = qn, K.Radio = $n, K.RadioSet = tr, K.Autosuggest = vr, K.AutosuggestOption = function({ children: e, className: t, onClick: n, ...r }) {
	return /*#__PURE__*/ B.createElement(yr, {
		as: "li",
		"data-testid": "autosuggest-optionitem",
		role: "option",
		tabIndex: -1,
		onClick: n,
		className: (0, V.default)(t, "dropdown-item"),
		...r
	}, e);
}, K.Checkbox = wr, K.CheckboxSet = Dr, K.Switch = Er, K.SwitchSet = Or, K.Label = Jn, K.Group = function({ children: e, controlId: t, isInvalid: n = !1, isValid: r = !1, size: i, as: a, ...o }) {
	return /*#__PURE__*/ B.createElement(a ?? "div", {
		...o,
		className: (0, V.default)("pgn__form-group", o.className)
	}, /*#__PURE__*/ B.createElement(In, {
		controlId: t,
		isInvalid: n,
		isValid: r,
		size: i
	}, e));
}, K.Text = Hn;
// ../../../node_modules/@openedx/paragon/dist/Modal/ModalContext.js
var kr = /*#__PURE__*/ B.createContext({
	onClose: () => {},
	isOpen: !1,
	isBlocking: !1
});
function Ar({ onClose: e, isOpen: t, isBlocking: n = !1, children: r = null }) {
	let i = (0, B.useMemo)(() => ({
		onClose: e,
		isOpen: t,
		isBlocking: n
	}), [
		e,
		t,
		n
	]);
	return /*#__PURE__*/ B.createElement(kr.Provider, { value: i }, r);
}
// ../../../node_modules/@openedx/paragon/dist/Modal/ModalCloseButton.js
var jr = /*#__PURE__*/ (0, B.forwardRef)(({ as: e = F, children: t = null, className: n, onClick: r, ...i }, a) => {
	let { onClose: o } = (0, B.useContext)(kr), s = e, c = {
		...i,
		className: (0, V.default)("pgn__modal-close-button", n),
		onClick: () => {
			o(), r && r();
		},
		ref: a
	};
	return /*#__PURE__*/ (0, B.createElement)(s, c, t);
});
jr.displayName = "ModalCloseButton";
// ../../../node_modules/tslib/tslib.es6.mjs
var Mr = function() {
	return Mr = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n], t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}, Mr.apply(this, arguments);
};
function Nr(e, t) {
	var n = {};
	for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
	return n;
}
function Pr() {
	for (var e = 0, t = 0, n = arguments.length; t < n; t++) e += arguments[t].length;
	for (var r = Array(e), i = 0, t = 0; t < n; t++) for (var a = arguments[t], o = 0, s = a.length; o < s; o++, i++) r[i] = a[o];
	return r;
}
function Fr(e, t, n) {
	if (n || arguments.length === 2) for (var r = 0, i = t.length, a; r < i; r++) (a || !(r in t)) && (a ||= Array.prototype.slice.call(t, 0, r), a[r] = t[r]);
	return e.concat(a || Array.prototype.slice.call(t));
}
// ../../../node_modules/react-remove-scroll-bar/dist/es2015/constants.js
var Ir = "right-scroll-bar-position", Lr = "width-before-scroll-bar", Rr = "with-scroll-bars-hidden", zr = "--removed-body-scroll-bar-size";
// ../../../node_modules/use-callback-ref/dist/es2015/assignRef.js
function Br(e, t) {
	return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
// ../../../node_modules/use-callback-ref/dist/es2015/useRef.js
function Vr(e, t) {
	var n = (0, B.useState)(function() {
		return {
			value: e,
			callback: t,
			facade: {
				get current() {
					return n.value;
				},
				set current(e) {
					var t = n.value;
					t !== e && (n.value = e, n.callback(e, t));
				}
			}
		};
	})[0];
	return n.callback = t, n.facade;
}
// ../../../node_modules/use-callback-ref/dist/es2015/useMergeRef.js
var Hr = typeof window < "u" ? B.useLayoutEffect : B.useEffect, Ur = /* @__PURE__ */ new WeakMap();
function Wr(e, t) {
	var n = Vr(t || null, function(t) {
		return e.forEach(function(e) {
			return Br(e, t);
		});
	});
	return Hr(function() {
		var t = Ur.get(n);
		if (t) {
			var r = new Set(t), i = new Set(e), a = n.current;
			r.forEach(function(e) {
				i.has(e) || Br(e, null);
			}), i.forEach(function(e) {
				r.has(e) || Br(e, a);
			});
		}
		Ur.set(n, e);
	}, [e]), n;
}
// ../../../node_modules/use-sidecar/dist/es2015/medium.js
function Gr(e) {
	return e;
}
function Kr(e, t) {
	t === void 0 && (t = Gr);
	var n = [], r = !1;
	return {
		read: function() {
			if (r) throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
			return n.length ? n[n.length - 1] : e;
		},
		useMedium: function(e) {
			var i = t(e, r);
			return n.push(i), function() {
				n = n.filter(function(e) {
					return e !== i;
				});
			};
		},
		assignSyncMedium: function(e) {
			for (r = !0; n.length;) {
				var t = n;
				n = [], t.forEach(e);
			}
			n = {
				push: function(t) {
					return e(t);
				},
				filter: function() {
					return n;
				}
			};
		},
		assignMedium: function(e) {
			r = !0;
			var t = [];
			if (n.length) {
				var i = n;
				n = [], i.forEach(e), t = n;
			}
			var a = function() {
				var n = t;
				t = [], n.forEach(e);
			}, o = function() {
				return Promise.resolve().then(a);
			};
			o(), n = {
				push: function(e) {
					t.push(e), o();
				},
				filter: function(e) {
					return t = t.filter(e), n;
				}
			};
		}
	};
}
function qr(e, t) {
	return t === void 0 && (t = Gr), Kr(e, t);
}
function Jr(e) {
	e === void 0 && (e = {});
	var t = Kr(null);
	return t.options = Mr({
		async: !0,
		ssr: !1
	}, e), t;
}
// ../../../node_modules/use-sidecar/dist/es2015/exports.js
var Yr = function(e) {
	var t = e.sideCar, n = Nr(e, ["sideCar"]);
	if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
	var r = t.read();
	if (!r) throw Error("Sidecar medium not found");
	return B.createElement(r, Mr({}, n));
};
Yr.isSideCarExport = !0;
function Xr(e, t) {
	return e.useMedium(t), Yr;
}
// ../../../node_modules/react-remove-scroll/dist/es2015/medium.js
var Zr = Jr(), Qr = function() {}, $r = B.forwardRef(function(e, t) {
	var n = B.useRef(null), r = B.useState({
		onScrollCapture: Qr,
		onWheelCapture: Qr,
		onTouchMoveCapture: Qr
	}), i = r[0], a = r[1], o = e.forwardProps, s = e.children, c = e.className, l = e.removeScrollBar, u = e.enabled, d = e.shards, f = e.sideCar, p = e.noRelative, m = e.noIsolation, h = e.inert, g = e.allowPinchZoom, _ = e.as, v = _ === void 0 ? "div" : _, y = e.gapMode, b = Nr(e, [
		"forwardProps",
		"children",
		"className",
		"removeScrollBar",
		"enabled",
		"shards",
		"sideCar",
		"noRelative",
		"noIsolation",
		"inert",
		"allowPinchZoom",
		"as",
		"gapMode"
	]), x = f, S = Wr([n, t]), C = Mr(Mr({}, b), i);
	return B.createElement(B.Fragment, null, u && B.createElement(x, {
		sideCar: Zr,
		removeScrollBar: l,
		shards: d,
		noRelative: p,
		noIsolation: m,
		inert: h,
		setCallbacks: a,
		allowPinchZoom: !!g,
		lockRef: n,
		gapMode: y
	}), o ? B.cloneElement(B.Children.only(s), Mr(Mr({}, C), { ref: S })) : B.createElement(v, Mr({}, C, {
		className: c,
		ref: S
	}), s));
});
$r.defaultProps = {
	enabled: !0,
	removeScrollBar: !0,
	inert: !1
}, $r.classNames = {
	fullWidth: Lr,
	zeroRight: Ir
};
// ../../../node_modules/focus-lock/dist/es2015/constants.js
var ei = "data-focus-lock", ti = "data-focus-lock-disabled", ni = "data-no-focus-lock", ri = "data-autofocus-inside", ii = "data-no-autofocus", ai = {
	width: "1px",
	height: "0px",
	padding: 0,
	overflow: "hidden",
	position: "fixed",
	top: "1px",
	left: "1px"
}, oi = qr({}, function(e) {
	return {
		target: e.target,
		currentTarget: e.currentTarget
	};
}), si = qr(), ci = qr(), li = Jr({
	async: !0,
	ssr: typeof document < "u"
}), ui = /*#__PURE__*/ (0, B.createContext)(void 0), di = [], fi = /*#__PURE__*/ (0, B.forwardRef)(function(e, t) {
	var n, r = (0, B.useState)(), i = r[0], a = r[1], o = (0, B.useRef)(), s = (0, B.useRef)(!1), c = (0, B.useRef)(null), l = (0, B.useState)({})[1], u = e.children, d = e.disabled, f = d !== void 0 && d, p = e.noFocusGuards, m = p !== void 0 && p, h = e.persistentFocus, _ = h !== void 0 && h, v = e.crossFrame, y = v === void 0 || v, b = e.autoFocus, x = b === void 0 || b;
	e.allowTextSelection;
	var S = e.group, C = e.className, w = e.whiteList, T = e.hasPositiveIndices, E = e.shards, D = E === void 0 ? di : E, O = e.as, k = O === void 0 ? "div" : O, A = e.lockProps, j = A === void 0 ? {} : A, M = e.sideCar, N = e.returnFocus, ee = N !== void 0 && N, te = e.focusOptions, P = e.onActivation, ne = e.onDeactivation, re = (0, B.useState)({})[0], ie = (0, B.useCallback)(function(e) {
		var t = e.captureFocusRestore;
		if (!c.current) {
			var n = document?.activeElement;
			c.current = n, n !== document.body && (c.current = t(n));
		}
		o.current && P && P(o.current), s.current = !0, l();
	}, [P]), F = (0, B.useCallback)(function() {
		s.current = !1, ne && ne(o.current), l();
	}, [ne]), ae = (0, B.useCallback)(function(e) {
		var t = c.current;
		if (t) {
			var n = (typeof t == "function" ? t() : t) || document.body, r = typeof ee == "function" ? ee(n) : ee;
			if (r) {
				var i = typeof r == "object" ? r : void 0;
				c.current = null, e ? Promise.resolve().then(function() {
					return n.focus(i);
				}) : n.focus(i);
			}
		}
	}, [ee]), I = (0, B.useCallback)(function(e) {
		s.current && oi.useMedium(e);
	}, []), L = si.useMedium, R = (0, B.useCallback)(function(e) {
		o.current !== e && (o.current = e, a(e));
	}, []), oe = g((n = {}, n[ti] = f && "disabled", n[ei] = S, n), j), z = m !== !0, se = z && m !== "tail", ce = Wr([t, R]), le = (0, B.useMemo)(function() {
		return {
			observed: o,
			shards: D,
			enabled: !f,
			get active() {
				return s.current;
			}
		};
	}, [
		f,
		s,
		D,
		o
	]);
	return /*#__PURE__*/ B.createElement(B.Fragment, null, z && [/*#__PURE__*/ B.createElement("div", {
		key: "guard-first",
		"data-focus-guard": !0,
		tabIndex: f ? -1 : 0,
		style: ai
	}), T ? /*#__PURE__*/ B.createElement("div", {
		key: "guard-nearest",
		"data-focus-guard": !0,
		tabIndex: f ? -1 : 1,
		style: ai
	}) : null], !f && /*#__PURE__*/ B.createElement(M, {
		id: re,
		sideCar: li,
		observed: i,
		disabled: f,
		persistentFocus: _,
		crossFrame: y,
		autoFocus: x,
		whiteList: w,
		shards: D,
		onActivation: ie,
		onDeactivation: F,
		returnFocus: ae,
		focusOptions: te,
		noFocusGuards: m
	}), /*#__PURE__*/ B.createElement(k, g({ ref: ce }, oe, {
		className: C,
		onBlur: L,
		onFocus: I
	}), /*#__PURE__*/ B.createElement(ui.Provider, { value: le }, u)), se && /*#__PURE__*/ B.createElement("div", {
		"data-focus-guard": !0,
		tabIndex: f ? -1 : 0,
		style: ai
	}));
});
fi.propTypes = {};
// ../../../node_modules/react-focus-lock/dist/es2015/util.js
function pi(e) {
	setTimeout(e, 1);
}
var mi = function(e) {
	return e && "current" in e ? e.current : e;
}, hi = fi, gi = Jr(), _i = "data-focus-on-hidden", vi = { preventScroll: !0 }, yi = B.forwardRef(function(e, t) {
	var n = B.useState(!1), r = n[0], i = n[1], a = B.useState(null), o = a[0], s = a[1], c = e.children, l = e.autoFocus, u = e.shards, d = e.crossFrame, f = e.enabled, p = f === void 0 || f, m = e.scrollLock, h = m === void 0 || m, g = e.focusLock, _ = g === void 0 || g, v = e.returnFocus, y = v === void 0 || v, b = e.inert, x = e.allowPinchZoom, S = e.sideCar, C = e.className, w = e.shouldIgnore, T = e.preventScrollOnFocus, E = e.style, D = e.as, O = e.gapMode, k = Nr(e, [
		"children",
		"autoFocus",
		"shards",
		"crossFrame",
		"enabled",
		"scrollLock",
		"focusLock",
		"returnFocus",
		"inert",
		"allowPinchZoom",
		"sideCar",
		"className",
		"shouldIgnore",
		"preventScrollOnFocus",
		"style",
		"as",
		"gapMode"
	]), A = S, j = Mr(Mr({}, r), {
		as: D,
		style: E,
		sideCar: S,
		shards: u,
		allowPinchZoom: x,
		gapMode: O,
		inert: b,
		enabled: p && h
	}), M = B.useCallback(function(e) {
		s(e);
	}, []), N = B.useCallback(function() {
		s(null);
	}, []);
	return B.createElement(B.Fragment, null, B.createElement(hi, {
		ref: t,
		sideCar: S,
		disabled: !(p && _),
		returnFocus: y,
		autoFocus: l,
		shards: u,
		crossFrame: d,
		onActivation: M,
		onDeactivation: N,
		className: C,
		whiteList: w,
		lockProps: j,
		focusOptions: T ? vi : void 0,
		as: $r
	}, c), p && B.createElement(A, Mr({}, k, {
		sideCar: gi,
		setLockProps: i,
		shards: u,
		activeNode: o
	})));
});
// ../../../node_modules/@babel/runtime/helpers/esm/typeof.js
function bi(e) {
	"@babel/helpers - typeof";
	return bi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, bi(e);
}
// ../../../node_modules/@babel/runtime/helpers/esm/toPrimitive.js
function xi(e, t) {
	if (bi(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (bi(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// ../../../node_modules/@babel/runtime/helpers/esm/toPropertyKey.js
function Si(e) {
	var t = xi(e, "string");
	return bi(t) == "symbol" ? t : t + "";
}
// ../../../node_modules/@babel/runtime/helpers/esm/defineProperty.js
function Ci(e, t, n) {
	return (t = Si(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// ../../../node_modules/react-clientside-effect/lib/index.es.js
function wi(e, t) {
	function n(e) {
		return e.displayName || e.name || "Component";
	}
	return function(r) {
		var i = [], a;
		function o() {
			a = e(i.map(function(e) {
				return e.props;
			})), t(a);
		}
		var s = /*#__PURE__*/ function(e) {
			C(t, e);
			function t() {
				return e.apply(this, arguments) || this;
			}
			t.peek = function() {
				return a;
			};
			var n = t.prototype;
			return n.componentDidMount = function() {
				i.push(this), o();
			}, n.componentDidUpdate = function() {
				o();
			}, n.componentWillUnmount = function() {
				var e = i.indexOf(this);
				i.splice(e, 1), o();
			}, n.render = function() {
				return /*#__PURE__*/ B.createElement(r, this.props);
			}, t;
		}(B.PureComponent);
		return Ci(s, "displayName", "SideEffect(" + n(r) + ")"), s;
	};
}
// ../../../node_modules/focus-lock/dist/es2015/utils/array.js
var Ti = function(e) {
	for (var t = Array(e.length), n = 0; n < e.length; ++n) t[n] = e[n];
	return t;
}, Ei = function(e) {
	return Array.isArray(e) ? e : [e];
}, Di = function(e) {
	return Array.isArray(e) ? e[0] : e;
}, Oi = function(e) {
	if (e.nodeType !== Node.ELEMENT_NODE) return !1;
	var t = window.getComputedStyle(e, null);
	return !t || !t.getPropertyValue ? !1 : t.getPropertyValue("display") === "none" || t.getPropertyValue("visibility") === "hidden";
}, ki = function(e) {
	return e.parentNode && e.parentNode.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? e.parentNode.host : e.parentNode;
}, Ai = function(e) {
	return e === document || e && e.nodeType === Node.DOCUMENT_NODE;
}, ji = function(e) {
	return e.hasAttribute("inert");
}, Mi = function(e, t) {
	return !e || Ai(e) || !Oi(e) && !ji(e) && t(ki(e));
}, Ni = function(e, t) {
	var n = e.get(t);
	if (n !== void 0) return n;
	var r = Mi(t, Ni.bind(void 0, e));
	return e.set(t, r), r;
}, Pi = function(e, t) {
	return e && !Ai(e) ? Vi(e) ? t(ki(e)) : !1 : !0;
}, Fi = function(e, t) {
	var n = e.get(t);
	if (n !== void 0) return n;
	var r = Pi(t, Fi.bind(void 0, e));
	return e.set(t, r), r;
}, Ii = function(e) {
	return e.dataset;
}, Li = function(e) {
	return e.tagName === "BUTTON";
}, Ri = function(e) {
	return e.tagName === "INPUT";
}, zi = function(e) {
	return Ri(e) && e.type === "radio";
}, Bi = function(e) {
	return !Ri(e) && !Li(e) || e.type !== "hidden" && !e.disabled;
}, Vi = function(e) {
	var t = e.getAttribute(ii);
	return ![
		!0,
		"true",
		""
	].includes(t);
}, Hi = function(e) {
	return !!(e && Ii(e)?.focusGuard);
}, Ui = function(e) {
	return !Hi(e);
}, Wi = function(e) {
	return !!e;
}, Gi = function(e, t) {
	var n = Math.max(0, e.tabIndex), r = Math.max(0, t.tabIndex), i = n - r, a = e.index - t.index;
	if (i) {
		if (!n) return 1;
		if (!r) return -1;
	}
	return i || a;
}, Ki = function(e) {
	return e.tabIndex < 0 && !e.hasAttribute("tabindex") ? 0 : e.tabIndex;
}, qi = function(e, t, n) {
	return Ti(e).map(function(e, t) {
		var r = Ki(e);
		return {
			node: e,
			index: t,
			tabIndex: n && r === -1 ? (e.dataset || {}).focusGuard ? 0 : -1 : r
		};
	}).filter(function(e) {
		return !t || e.tabIndex >= 0;
	}).sort(Gi);
}, Ji = "button:enabled,select:enabled,textarea:enabled,input:enabled,a[href],area[href],summary,iframe,object,embed,audio[controls],video[controls],[tabindex],[contenteditable],[autofocus]", Yi = `${Ji}, [data-focus-guard]`, Xi = function(e, t) {
	return Ti((e.shadowRoot || e).children).reduce(function(e, n) {
		return e.concat(n.matches(t ? Yi : Ji) ? [n] : [], Xi(n));
	}, []);
}, Zi = function(e, t) {
	return e instanceof HTMLIFrameElement && e.contentDocument?.body ? Qi([e.contentDocument.body], t) : [e];
}, Qi = function(e, t) {
	return e.reduce(function(e, n) {
		var r, i = Xi(n, t), a = (r = []).concat.apply(r, i.map(function(e) {
			return Zi(e, t);
		}));
		return e.concat(a, n.parentNode ? Ti(n.parentNode.querySelectorAll(Ji)).filter(function(e) {
			return e === n;
		}) : []);
	}, []);
}, $i = function(e) {
	return Ti(e.querySelectorAll(`[${ri}]`)).map(function(e) {
		return Qi([e]);
	}).reduce(function(e, t) {
		return e.concat(t);
	}, []);
}, ea = function(e, t) {
	return Ti(e).filter(function(e) {
		return Ni(t, e);
	}).filter(function(e) {
		return Bi(e);
	});
}, ta = function(e, t) {
	return t === void 0 && (t = /* @__PURE__ */ new Map()), Ti(e).filter(function(e) {
		return Fi(t, e);
	});
}, na = function(e, t, n) {
	return qi(ea(Qi(e, n), t), !0, n);
}, ra = function(e, t) {
	return qi(ea(Qi(e), t), !1);
}, ia = function(e, t) {
	return ea($i(e), t);
}, aa = function(e, t) {
	return e.shadowRoot ? aa(e.shadowRoot, t) : Object.getPrototypeOf(e).contains !== void 0 && Object.getPrototypeOf(e).contains.call(e, t) ? !0 : Ti(e.children).some(function(e) {
		if (e instanceof HTMLIFrameElement) {
			var n = e.contentDocument?.body;
			return n ? aa(n, t) : !1;
		}
		return aa(e, t);
	});
}, oa = function(e) {
	for (var t = /* @__PURE__ */ new Set(), n = e.length, r = 0; r < n; r += 1) for (var i = r + 1; i < n; i += 1) {
		var a = e[r].compareDocumentPosition(e[i]);
		(a & Node.DOCUMENT_POSITION_CONTAINED_BY) > 0 && t.add(i), (a & Node.DOCUMENT_POSITION_CONTAINS) > 0 && t.add(r);
	}
	return e.filter(function(e, n) {
		return !t.has(n);
	});
}, sa = function(e) {
	return e.parentNode ? sa(e.parentNode) : e;
}, ca = function(e) {
	return Ei(e).filter(Boolean).reduce(function(e, t) {
		var n = t.getAttribute(ei);
		return e.push.apply(e, n ? oa(Ti(sa(t).querySelectorAll(`[${ei}="${n}"]:not([${ti}="disabled"])`))) : [t]), e;
	}, []);
}, la = function(e) {
	try {
		return e();
	} catch {
		return;
	}
}, ua = function(e) {
	if (e === void 0 && (e = document), e && e.activeElement) {
		var t = e.activeElement;
		return t.shadowRoot ? ua(t.shadowRoot) : t instanceof HTMLIFrameElement && la(function() {
			return t.contentWindow.document;
		}) ? ua(t.contentWindow.document) : t;
	}
}, da = function(e, t) {
	return e === t;
}, fa = function(e, t) {
	return !!Ti(e.querySelectorAll("iframe")).some(function(e) {
		return da(e, t);
	});
}, pa = function(e, t) {
	return t === void 0 && (t = ua(Di(e).ownerDocument)), !t || t.dataset && t.dataset.focusGuard ? !1 : ca(e).some(function(e) {
		return aa(e, t) || fa(e, t);
	});
}, ma = function(e) {
	e === void 0 && (e = document);
	var t = ua(e);
	return t ? Ti(e.querySelectorAll(`[${ni}]`)).some(function(e) {
		return aa(e, t);
	}) : !1;
}, ha = function(e, t) {
	return t.filter(zi).filter(function(t) {
		return t.name === e.name;
	}).filter(function(e) {
		return e.checked;
	})[0] || e;
}, ga = function(e, t) {
	return zi(e) && e.name ? ha(e, t) : e;
}, _a = function(e) {
	var t = /* @__PURE__ */ new Set();
	return e.forEach(function(n) {
		return t.add(ga(n, e));
	}), e.filter(function(e) {
		return t.has(e);
	});
}, va = function(e) {
	return e[0] && e.length > 1 ? ga(e[0], e) : e[0];
}, ya = function(e, t) {
	return e.indexOf(ga(t, e));
}, ba = "NEW_FOCUS", xa = function(e, t, n, r, i) {
	var a = e.length, o = e[0], s = e[a - 1], c = Hi(r);
	if (!(r && e.indexOf(r) >= 0)) {
		var l = r === void 0 ? -1 : n.indexOf(r), u = i ? n.indexOf(i) : l, d = i ? e.indexOf(i) : -1;
		if (l === -1) return d === -1 ? ba : d;
		if (d === -1) return ba;
		var f = l - u, p = n.indexOf(o), m = n.indexOf(s), h = _a(n), g = r === void 0 ? -1 : h.indexOf(r), _ = i ? h.indexOf(i) : g, v = h.filter(function(e) {
			return e.tabIndex >= 0;
		}), y = r === void 0 ? -1 : v.indexOf(r), b = i ? v.indexOf(i) : y, x = y >= 0 && b >= 0 ? b - y : _ - g;
		if (!f && d >= 0 || t.length === 0) return d;
		var S = ya(e, t[0]), C = ya(e, t[t.length - 1]);
		if (l <= p && c && Math.abs(f) > 1) return C;
		if (l >= m && c && Math.abs(f) > 1) return S;
		if (f && Math.abs(x) > 1) return d;
		if (l <= p) return C;
		if (l > m) return S;
		if (f) return Math.abs(f) > 1 ? d : (a + d + f) % a;
	}
}, Sa = function(e) {
	return function(t) {
		var n = Ii(t)?.autofocus;
		return t.autofocus || n !== void 0 && n !== "false" || e.indexOf(t) >= 0;
	};
}, Ca = function(e, t, n) {
	var r = ta(e.map(function(e) {
		return e.node;
	}).filter(Sa(n)));
	return r && r.length ? va(r) : va(ta(t));
}, wa = function(e, t) {
	return t === void 0 && (t = []), t.push(e), e.parentNode && wa(e.parentNode.host || e.parentNode, t), t;
}, Ta = function(e, t) {
	for (var n = wa(e), r = wa(t), i = 0; i < n.length; i += 1) {
		var a = n[i];
		if (r.indexOf(a) >= 0) return a;
	}
	return !1;
}, Ea = function(e, t, n) {
	var r = Ei(e), i = Ei(t), a = r[0], o = !1;
	return i.filter(Boolean).forEach(function(e) {
		o = Ta(o || e, e) || o, n.filter(Boolean).forEach(function(e) {
			var t = Ta(a, e);
			t && (o = !o || aa(t, o) ? t : Ta(t, o));
		});
	}), o;
}, Da = function(e, t) {
	return e.reduce(function(e, n) {
		return e.concat(ia(n, t));
	}, []);
}, Oa = function(e, t) {
	var n = /* @__PURE__ */ new Map();
	return t.forEach(function(e) {
		return n.set(e.node, e);
	}), e.map(function(e) {
		return n.get(e);
	}).filter(Wi);
}, ka = function(e, t) {
	var n = ua(Ei(e).length > 0 ? document : Di(e).ownerDocument), r = ca(e).filter(Ui), i = Ea(n || e, e, r), a = /* @__PURE__ */ new Map(), o = ra(r, a), s = o.filter(function(e) {
		return Ui(e.node);
	});
	if (s[0]) {
		var c = ra([i], a).map(function(e) {
			return e.node;
		}), l = Oa(c, s), u = l.map(function(e) {
			return e.node;
		}), d = l.filter(function(e) {
			return e.tabIndex >= 0;
		}).map(function(e) {
			return e.node;
		}), f = xa(u, d, c, n, t);
		if (f === "NEW_FOCUS") {
			var p = Ca(o, d, Da(r, a)) || Ca(o, u, Da(r, a));
			if (p) return { node: p };
			console.warn("focus-lock: cannot find any node to move focus into");
		} else return f === void 0 ? f : l[f];
	}
}, Aa = function(e) {
	var t = ca(e).filter(Ui), n = qi(Qi([Ea(e, e, t)], !0), !0, !0), r = Qi(t, !1);
	return n.map(function(e) {
		var t = e.node;
		return {
			node: t,
			index: e.index,
			lockItem: r.indexOf(t) >= 0,
			guard: Hi(t)
		};
	});
}, ja = function(e, t) {
	e && ("focus" in e && e.focus(t), "contentWindow" in e && e.contentWindow && e.contentWindow.focus());
}, Ma = 0, Na = !1, Pa = function(e, t, n) {
	n === void 0 && (n = {});
	var r = ka(e, t);
	if (!Na && r) {
		if (Ma > 2) {
			console.error("FocusLock: focus-fighting detected. Only one focus management system could be active. See https://github.com/theKashey/focus-lock/#focus-fighting"), Na = !0, setTimeout(function() {
				Na = !1;
			}, 1);
			return;
		}
		Ma++, ja(r.node, n.focusOptions), Ma--;
	}
};
// ../../../node_modules/focus-lock/dist/es2015/return-focus.js
function Fa(e) {
	if (!e) return null;
	if (typeof WeakRef > "u") return function() {
		return e || null;
	};
	var t = e ? new WeakRef(e) : null;
	return function() {
		return t?.deref() || null;
	};
}
var Ia = function(e) {
	if (!e) return null;
	for (var t = [], n = e; n && n !== document.body;) t.push({
		current: Fa(n),
		parent: Fa(n.parentElement),
		left: Fa(n.previousElementSibling),
		right: Fa(n.nextElementSibling)
	}), n = n.parentElement;
	return {
		element: Fa(e),
		stack: t,
		ownerDocument: e.ownerDocument
	};
}, La = function(e) {
	if (e) for (var t = e.stack, n = e.ownerDocument, r = /* @__PURE__ */ new Map(), i = 0, a = t; i < a.length; i++) {
		var o = a[i], s = o.parent?.call(o);
		if (s && n.contains(s)) {
			for (var c = o.left?.call(o), l = o.current(), u = s.contains(l) ? l : void 0, d = o.right?.call(o), f = na([s], r), p = u ?? c?.nextElementSibling ?? d ?? c; p;) {
				for (var m = 0, h = f; m < h.length; m++) {
					var g = h[m];
					if (p?.contains(g.node)) return g.node;
				}
				p = p.nextElementSibling;
			}
			if (f.length) return f[0].node;
		}
	}
}, Ra = function(e) {
	var t = Ia(e);
	return function() {
		return La(t);
	};
}, za = function(e, t, n) {
	if (!e || !t) return console.error("no element or scope given"), {};
	var r = Ei(t);
	if (r.every(function(t) {
		return !aa(t, e);
	})) return console.error("Active element is not contained in the scope"), {};
	var i = n ? na(r, /* @__PURE__ */ new Map()) : ra(r, /* @__PURE__ */ new Map()), a = i.findIndex(function(t) {
		return t.node === e;
	});
	if (a !== -1) return {
		prev: i[a - 1],
		next: i[a + 1],
		first: i[0],
		last: i[i.length - 1]
	};
}, Ba = function(e, t) {
	var n = t ? na(Ei(e), /* @__PURE__ */ new Map()) : ra(Ei(e), /* @__PURE__ */ new Map());
	return {
		first: n[0],
		last: n[n.length - 1]
	};
}, Va = function(e) {
	return Object.assign({
		scope: document.body,
		cycle: !0,
		onlyTabbable: !0
	}, e);
}, Ha = function(e, t, n) {
	t === void 0 && (t = {});
	var r = Va(t), i = za(e, r.scope, r.onlyTabbable);
	if (i) {
		var a = n(i, r.cycle);
		a && ja(a.node, r.focusOptions);
	}
}, Ua = function(e, t) {
	t === void 0 && (t = {}), Ha(e, t, function(e, t) {
		var n = e.next, r = e.first;
		return n || t && r;
	});
}, Wa = function(e, t) {
	t === void 0 && (t = {}), Ha(e, t, function(e, t) {
		var n = e.prev, r = e.last;
		return n || t && r;
	});
}, Ga = function(e, t, n) {
	var r = Ba(e, t.onlyTabbable ?? !0)[n];
	r && ja(r.node, t.focusOptions);
}, Ka = function(e, t) {
	t === void 0 && (t = {}), Ga(e, t, "first");
}, qa = function(e, t) {
	t === void 0 && (t = {}), Ga(e, t, "last");
}, Ja = function() {
	return document && document.activeElement === document.body;
}, Ya = function() {
	return Ja() || ma();
}, Xa = null, Za = null, Qa = function() {
	return null;
}, $a = null, eo = !1, to = !1, no = function() {
	return !0;
}, ro = function(e) {
	return (Xa.whiteList || no)(e);
}, io = function(e, t) {
	$a = {
		observerNode: e,
		portaledElement: t
	};
}, ao = function(e) {
	return $a && $a.portaledElement === e;
};
function oo(e, t, n, r) {
	var i = null, a = e;
	do {
		var o = r[a];
		if (o.guard) o.node.dataset.focusAutoGuard && (i = o);
		else if (o.lockItem) {
			if (a !== e) return;
			i = null;
		} else break;
	} while ((a += n) !== t);
	i && (i.node.tabIndex = 0);
}
var so = function(e) {
	return e ? !!eo : eo === "meanwhile";
}, co = function e(t, n, r) {
	return n && (n.host === t && (!n.activeElement || r.contains(n.activeElement)) || n.parentNode && e(t, n.parentNode, r));
}, lo = function(e, t) {
	return t.some(function(t) {
		return co(e, t, t);
	});
}, uo = function(e) {
	return ra(e, /* @__PURE__ */ new Map());
}, fo = function(e) {
	return !uo([e.parentNode]).some(function(t) {
		return t.node === e;
	});
}, po = function() {
	var e = !1;
	if (Xa) {
		var t = Xa, n = t.observed, r = t.persistentFocus, i = t.autoFocus, a = t.shards, o = t.crossFrame, s = t.focusOptions, c = t.noFocusGuards, l = n || $a && $a.portaledElement;
		if (Ja() && Za && Za !== document.body && (!document.body.contains(Za) || fo(Za))) {
			var u = Qa();
			u && u.focus();
		}
		var d = document && document.activeElement;
		if (l) {
			var f = [l].concat(a.map(mi).filter(Boolean));
			if ((!d || ro(d)) && (r || function() {
				if (!so(o) || !c || !Za || to) return !1;
				var e = uo(f), t = e.findIndex(function(e) {
					return e.node === Za;
				});
				return t === 0 || t === e.length - 1;
			}() || !Ya() || !Za && i) && (l && !(pa(f) || d && lo(d, f) || ao(d, l)) && (document && !Za && d && !i ? (d.blur && d.blur(), document.body.focus()) : (e = Pa(f, Za, { focusOptions: s }), $a = {})), Za = document && document.activeElement, Za !== document.body && (Qa = Ra(Za)), eo = !1), document && d !== document.activeElement && document.querySelector("[data-focus-auto-guard]")) {
				var p = document && document.activeElement, m = Aa(f), h = m.map(function(e) {
					return e.node;
				}).indexOf(p);
				h > -1 && (m.filter(function(e) {
					var t = e.guard, n = e.node;
					return t && n.dataset.focusAutoGuard;
				}).forEach(function(e) {
					return e.node.removeAttribute("tabIndex");
				}), oo(h, m.length, 1, m), oo(h, -1, -1, m));
			}
		}
	}
	return e;
}, mo = function(e) {
	po() && e && (e.stopPropagation(), e.preventDefault());
}, ho = function() {
	return pi(po);
}, go = function(e) {
	var t = e.target, n = e.currentTarget;
	n.contains(t) || io(n, t);
}, _o = function() {
	return null;
}, vo = function() {
	to = !0;
}, yo = function() {
	to = !1, eo = "just", pi(function() {
		eo = "meanwhile";
	});
}, bo = function() {
	document.addEventListener("focusin", mo), document.addEventListener("focusout", ho), window.addEventListener("focus", vo), window.addEventListener("blur", yo);
}, xo = function() {
	document.removeEventListener("focusin", mo), document.removeEventListener("focusout", ho), window.removeEventListener("focus", vo), window.removeEventListener("blur", yo);
};
function So(e) {
	return e.filter(function(e) {
		return !e.disabled;
	});
}
var Co = {
	moveFocusInside: Pa,
	focusInside: pa,
	focusNextElement: Ua,
	focusPrevElement: Wa,
	focusFirstElement: Ka,
	focusLastElement: qa,
	captureFocusRestore: Ra
};
function wo(e) {
	var t = e.slice(-1)[0];
	t && !Xa && bo();
	var n = Xa, r = n && t && t.id === n.id;
	Xa = t, n && !r && (n.onDeactivation(), e.filter(function(e) {
		return e.id === n.id;
	}).length || n.returnFocus(!t)), t ? (Za = null, r && n.observed === t.observed || t.onActivation(Co), po(!0), pi(po)) : (xo(), Za = null);
}
oi.assignSyncMedium(go), si.assignMedium(ho), ci.assignMedium(function(e) {
	return e(Co);
}), Xr(li, wi(So, wo)(_o));
// ../../../node_modules/get-nonce/dist/es2015/index.js
var To = function() {
	if (typeof __webpack_nonce__ < "u") return __webpack_nonce__;
};
// ../../../node_modules/react-style-singleton/dist/es2015/singleton.js
function Eo() {
	if (!document) return null;
	var e = document.createElement("style");
	e.type = "text/css";
	var t = To();
	return t && e.setAttribute("nonce", t), e;
}
function Do(e, t) {
	e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function Oo(e) {
	(document.head || document.getElementsByTagName("head")[0]).appendChild(e);
}
var ko = function() {
	var e = 0, t = null;
	return {
		add: function(n) {
			e == 0 && (t = Eo()) && (Do(t, n), Oo(t)), e++;
		},
		remove: function() {
			e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
		}
	};
}, Ao = function() {
	var e = ko();
	return function(t, n) {
		B.useEffect(function() {
			return e.add(t), function() {
				e.remove();
			};
		}, [t && n]);
	};
}, jo = function() {
	var e = Ao();
	return function(t) {
		return e(t.styles, t.dynamic), null;
	};
}, Mo = {
	left: 0,
	top: 0,
	right: 0,
	gap: 0
}, No = function(e) {
	return parseInt(e || "", 10) || 0;
}, Po = function(e) {
	var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], i = t[e === "padding" ? "paddingRight" : "marginRight"];
	return [
		No(n),
		No(r),
		No(i)
	];
}, Fo = function(e) {
	if (e === void 0 && (e = "margin"), typeof window > "u") return Mo;
	var t = Po(e), n = document.documentElement.clientWidth, r = window.innerWidth;
	return {
		left: t[0],
		top: t[1],
		right: t[2],
		gap: Math.max(0, r - n + t[2] - t[0])
	};
}, Io = jo(), Lo = "data-scroll-locked", Ro = function(e, t, n, r) {
	var i = e.left, a = e.top, o = e.right, s = e.gap;
	return n === void 0 && (n = "margin"), `
  .${Rr} {
   overflow: hidden ${r};
   padding-right: ${s}px ${r};
  }
  body[${Lo}] {
    overflow: hidden ${r};
    overscroll-behavior: contain;
    ${[
		t && `position: relative ${r};`,
		n === "margin" && `
    padding-left: ${i}px;
    padding-top: ${a}px;
    padding-right: ${o}px;
    margin-left:0;
    margin-top:0;
    margin-right: ${s}px ${r};
    `,
		n === "padding" && `padding-right: ${s}px ${r};`
	].filter(Boolean).join("")}
  }
  
  .${Ir} {
    right: ${s}px ${r};
  }
  
  .${Lr} {
    margin-right: ${s}px ${r};
  }
  
  .${Ir} .${Ir} {
    right: 0 ${r};
  }
  
  .${Lr} .${Lr} {
    margin-right: 0 ${r};
  }
  
  body[${Lo}] {
    ${zr}: ${s}px;
  }
`;
}, zo = function() {
	var e = parseInt(document.body.getAttribute("data-scroll-locked") || "0", 10);
	return isFinite(e) ? e : 0;
}, Bo = function() {
	B.useEffect(function() {
		return document.body.setAttribute(Lo, (zo() + 1).toString()), function() {
			var e = zo() - 1;
			e <= 0 ? document.body.removeAttribute(Lo) : document.body.setAttribute(Lo, e.toString());
		};
	}, []);
}, Vo = function(e) {
	var t = e.noRelative, n = e.noImportant, r = e.gapMode, i = r === void 0 ? "margin" : r;
	Bo();
	var a = B.useMemo(function() {
		return Fo(i);
	}, [i]);
	return B.createElement(Io, { styles: Ro(a, !t, i, n ? "" : "!important") });
}, Ho = !1;
if (typeof window < "u") try {
	var Uo = Object.defineProperty({}, "passive", { get: function() {
		return Ho = !0, !0;
	} });
	window.addEventListener("test", Uo, Uo), window.removeEventListener("test", Uo, Uo);
} catch {
	Ho = !1;
}
var Wo = Ho ? { passive: !1 } : !1, Go = function(e) {
	return e.tagName === "TEXTAREA";
}, Ko = function(e, t) {
	if (!(e instanceof Element)) return !1;
	var n = window.getComputedStyle(e);
	return n[t] !== "hidden" && !(n.overflowY === n.overflowX && !Go(e) && n[t] === "visible");
}, qo = function(e) {
	return Ko(e, "overflowY");
}, Jo = function(e) {
	return Ko(e, "overflowX");
}, Yo = function(e, t) {
	var n = t.ownerDocument, r = t;
	do {
		if (typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host), Qo(e, r)) {
			var i = $o(e, r);
			if (i[1] > i[2]) return !0;
		}
		r = r.parentNode;
	} while (r && r !== n.body);
	return !1;
}, Xo = function(e) {
	return [
		e.scrollTop,
		e.scrollHeight,
		e.clientHeight
	];
}, Zo = function(e) {
	return [
		e.scrollLeft,
		e.scrollWidth,
		e.clientWidth
	];
}, Qo = function(e, t) {
	return e === "v" ? qo(t) : Jo(t);
}, $o = function(e, t) {
	return e === "v" ? Xo(t) : Zo(t);
}, es = function(e, t) {
	return e === "h" && t === "rtl" ? -1 : 1;
}, ts = function(e, t, n, r, i) {
	var a = es(e, window.getComputedStyle(t).direction), o = a * r, s = n.target, c = t.contains(s), l = !1, u = o > 0, d = 0, f = 0;
	do {
		if (!s) break;
		var p = $o(e, s), m = p[0], h = p[1] - p[2] - a * m;
		(m || h) && Qo(e, s) && (d += h, f += m);
		var g = s.parentNode;
		s = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
	} while (!c && s !== document.body || c && (t.contains(s) || t === s));
	return (u && (i && Math.abs(d) < 1 || !i && o > d) || !u && (i && Math.abs(f) < 1 || !i && -o > f)) && (l = !0), l;
}, ns = function(e) {
	return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, rs = function(e) {
	return [e.deltaX, e.deltaY];
}, is = function(e) {
	return e && "current" in e ? e.current : e;
}, as = function(e, t) {
	return e[0] === t[0] && e[1] === t[1];
}, os = function(e) {
	return `
  .block-interactivity-${e} {pointer-events: none;}
  .allow-interactivity-${e} {pointer-events: all;}
`;
}, ss = 0, cs = [];
function ls(e) {
	var t = B.useRef([]), n = B.useRef([0, 0]), r = B.useRef(), i = B.useState(ss++)[0], a = B.useState(jo)[0], o = B.useRef(e);
	B.useEffect(function() {
		o.current = e;
	}, [e]), B.useEffect(function() {
		if (e.inert) {
			document.body.classList.add(`block-interactivity-${i}`);
			var t = Fr([e.lockRef.current], (e.shards || []).map(is), !0).filter(Boolean);
			return t.forEach(function(e) {
				return e.classList.add(`allow-interactivity-${i}`);
			}), function() {
				document.body.classList.remove(`block-interactivity-${i}`), t.forEach(function(e) {
					return e.classList.remove(`allow-interactivity-${i}`);
				});
			};
		}
	}, [
		e.inert,
		e.lockRef.current,
		e.shards
	]);
	var s = B.useCallback(function(e, t) {
		if ("touches" in e && e.touches.length === 2 || e.type === "wheel" && e.ctrlKey) return !o.current.allowPinchZoom;
		var i = ns(e), a = n.current, s = "deltaX" in e ? e.deltaX : a[0] - i[0], c = "deltaY" in e ? e.deltaY : a[1] - i[1], l, u = e.target, d = Math.abs(s) > Math.abs(c) ? "h" : "v";
		if ("touches" in e && d === "h" && u.type === "range") return !1;
		var f = window.getSelection(), p = f && f.anchorNode;
		if (p && (p === u || p.contains(u))) return !1;
		var m = Yo(d, u);
		if (!m) return !0;
		if (m ? l = d : (l = d === "v" ? "h" : "v", m = Yo(d, u)), !m) return !1;
		if (!r.current && "changedTouches" in e && (s || c) && (r.current = l), !l) return !0;
		var h = r.current || l;
		return ts(h, t, e, h === "h" ? s : c, !0);
	}, []), c = B.useCallback(function(e) {
		var n = e;
		if (cs.length && cs[cs.length - 1] === a) {
			var r = "deltaY" in n ? rs(n) : ns(n), i = t.current.filter(function(e) {
				return e.name === n.type && (e.target === n.target || n.target === e.shadowParent) && as(e.delta, r);
			})[0];
			if (i && i.should) n.cancelable && n.preventDefault();
			else if (!i) {
				var c = (o.current.shards || []).map(is).filter(Boolean).filter(function(e) {
					return e.contains(n.target);
				});
				(c.length > 0 ? s(n, c[0]) : !o.current.noIsolation) && n.cancelable && n.preventDefault();
			}
		}
	}, []), l = B.useCallback(function(e, n, r, i) {
		var a = {
			name: e,
			delta: n,
			target: r,
			should: i,
			shadowParent: us(r)
		};
		t.current.push(a), setTimeout(function() {
			t.current = t.current.filter(function(e) {
				return e !== a;
			});
		}, 1);
	}, []), u = B.useCallback(function(e) {
		n.current = ns(e), r.current = void 0;
	}, []), d = B.useCallback(function(t) {
		l(t.type, rs(t), t.target, s(t, e.lockRef.current));
	}, []), f = B.useCallback(function(t) {
		l(t.type, ns(t), t.target, s(t, e.lockRef.current));
	}, []);
	B.useEffect(function() {
		return cs.push(a), e.setCallbacks({
			onScrollCapture: d,
			onWheelCapture: d,
			onTouchMoveCapture: f
		}), document.addEventListener("wheel", c, Wo), document.addEventListener("touchmove", c, Wo), document.addEventListener("touchstart", u, Wo), function() {
			cs = cs.filter(function(e) {
				return e !== a;
			}), document.removeEventListener("wheel", c, Wo), document.removeEventListener("touchmove", c, Wo), document.removeEventListener("touchstart", u, Wo);
		};
	}, []);
	var p = e.removeScrollBar, m = e.inert;
	return B.createElement(B.Fragment, null, m ? B.createElement(a, { styles: os(i) }) : null, p ? B.createElement(Vo, {
		noRelative: e.noRelative,
		gapMode: e.gapMode
	}) : null);
}
function us(e) {
	for (var t = null; e !== null;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
	return t;
}
Xr(Zr, ls);
// ../../../node_modules/aria-hidden/dist/es2015/index.js
var ds = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, fs = /* @__PURE__ */ new WeakMap(), ps = /* @__PURE__ */ new WeakMap(), ms = {}, hs = 0, gs = function(e) {
	return e && (e.host || gs(e.parentNode));
}, _s = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = gs(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, vs = function(e, t, n, r) {
	var i = _s(t, Array.isArray(e) ? e : [e]);
	ms[n] || (ms[n] = /* @__PURE__ */ new WeakMap());
	var a = ms[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		e && !s.has(e) && (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		e && !c.has(e) && Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (fs.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				fs.set(e, c), a.set(e, l), o.push(e), c === 1 && i && ps.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), hs++, function() {
		o.forEach(function(e) {
			var t = fs.get(e) - 1, i = a.get(e) - 1;
			fs.set(e, t), a.set(e, i), t || (ps.has(e) || e.removeAttribute(r), ps.delete(e)), i || e.removeAttribute(n);
		}), hs--, hs || (fs = /* @__PURE__ */ new WeakMap(), fs = /* @__PURE__ */ new WeakMap(), ps = /* @__PURE__ */ new WeakMap(), ms = {});
	};
}, ys = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || ds(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), vs(r, i, n, "aria-hidden")) : function() {
		return null;
	};
}, bs = jo(), xs = "\n [" + _i + "] {\n   pointer-events: none !important;\n }\n", Ss = function() {
	return B.createElement(bs, { styles: xs });
}, Cs = function(e) {
	return "current" in e ? e.current : e;
};
function ws(e) {
	var t = e.setLockProps, n = e.onEscapeKey, r = e.onClickOutside, i = e.shards, a = e.onActivation, o = e.onDeactivation, s = e.noIsolation, c = e.activeNode, l = (0, B.useRef)(null), u = (0, B.useRef)(0);
	return B.useEffect(function() {
		var e = function(e) {
			e.defaultPrevented || (e.code === "Escape" || e.key === "Escape" || e.keyCode === 27) && n && n(e);
		}, t = function(e) {
			e.defaultPrevented || e.target === l.current || e instanceof MouseEvent && e.button !== 0 || i && i.map(Cs).some(function(t) {
				return t && t.contains(e.target) || t === e.target;
			}) || r && r(e);
		}, a = function(e) {
			t(e), u.current = e.touches.length;
		}, o = function(e) {
			u.current = e.touches.length;
		};
		if (c) return c.ownerDocument.addEventListener("keydown", e), c.ownerDocument.addEventListener("mousedown", t), c.ownerDocument.addEventListener("touchstart", a), c.ownerDocument.addEventListener("touchend", o), function() {
			c.ownerDocument.removeEventListener("keydown", e), c.ownerDocument.removeEventListener("mousedown", t), c.ownerDocument.removeEventListener("touchstart", a), c.ownerDocument.removeEventListener("touchend", o);
		};
	}, [
		c,
		r,
		n
	]), (0, B.useEffect)(function() {
		if (c) return a && a(c), function() {
			o && o();
		};
	}, [!!c]), (0, B.useEffect)(function() {
		if (!s && c) return ys(Pr([c], (i || []).map(Cs)), c.ownerDocument.body, _i);
	}, [c, s]), (0, B.useEffect)(function() {
		return t({
			onMouseDown: function(e) {
				l.current = e.target;
			},
			onTouchStart: function(e) {
				l.current = e.target;
			}
		}), function() {
			t(!1);
		};
	}, []), B.createElement(Ss, null);
}
// ../../../node_modules/react-focus-on/dist/es2015/sidecar.js
var Ts = Xr(gi, ws), Es = function(e) {
	return B.createElement(Ts, Mr({}, e));
}, Ds = B.forwardRef(function(e, t) {
	return B.createElement(yi, Mr({}, e, {
		ref: t,
		sideCar: Es
	}));
}), Os = /* @__PURE__ */ ce(_e()), ks = class extends B.Component {
	constructor(e) {
		// istanbul ignore if
		if (super(e), this.rootName = "paragon-portal-root", typeof document > "u") this.rootElement = null;
		else if (document.getElementById(this.rootName)) this.rootElement = document.getElementById(this.rootName);
		else {
			let e = document.createElement("div");
			e.setAttribute("id", this.rootName), this.rootElement = document.body.appendChild(e);
		}
	}
	render() {
		// istanbul ignore next
		return this.rootElement ? /*#__PURE__*/ Os.createPortal(this.props.children, this.rootElement) : null;
	}
};
// ../../../node_modules/@openedx/paragon/dist/Modal/ModalLayer.js
function As({ onClick: e }) {
	return /*#__PURE__*/ B.createElement("div", {
		className: "pgn__modal-backdrop",
		onClick: e,
		onKeyDown: e,
		"data-testid": "modal-backdrop",
		role: "presentation"
	});
}
// istanbul ignore next
function js({ children: e = null }) {
	return /*#__PURE__*/ B.createElement("div", { className: "pgn__modal-content-container" }, e);
}
function Ms({ children: e, onClose: t, isOpen: n, isBlocking: r = !1, zIndex: i }) {
	if ((0, B.useEffect)(() => (n ? document.body.classList.add("pgn__hidden-scroll-padding-right") : document.body.classList.remove("pgn__hidden-scroll-padding-right"), () => {
		document.body.classList.remove("pgn__hidden-scroll-padding-right");
	}), [n]), !n) return null;
	let a = r ? void 0 : t;
	return /*#__PURE__*/ B.createElement(Ar, {
		onClose: t,
		isOpen: n,
		isBlocking: r
	}, /*#__PURE__*/ B.createElement(ks, null, /*#__PURE__*/ B.createElement(Ds, {
		allowPinchZoom: !0,
		scrollLock: !0,
		enabled: n,
		onEscapeKey: a,
		onClickOutside: a,
		className: (0, V.default)("pgn__modal-layer", i ? `zindex-${i}` : "")
	}, /*#__PURE__*/ B.createElement(js, null, /*#__PURE__*/ B.createElement(As, { onClick: a }), e))));
}
// ../../../node_modules/@openedx/paragon/dist/Modal/ModalDialogHeader.js
var Ns = /*#__PURE__*/ B.forwardRef(({ as: e = "div", children: t, ...n }, r) => /*#__PURE__*/ B.createElement(e, {
	...n,
	ref: r,
	className: (0, V.default)("pgn__modal-header", n.className)
}, t));
// ../../../node_modules/@openedx/paragon/dist/Modal/ModalDialogTitle.js
function Ps({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ B.createElement(e, {
		...n,
		className: (0, V.default)("pgn__modal-title", n.className)
	}, t);
}
Ps.propTypes = {
	as: H.default.elementType,
	children: H.default.node.isRequired,
	className: H.default.string
}, Ps.defaultProps = {
	as: "h2",
	className: void 0
};
// ../../../node_modules/@openedx/paragon/dist/Modal/ModalDialogFooter.js
function Fs({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ B.createElement(e, {
		...n,
		className: (0, V.default)("pgn__modal-footer", n.className)
	}, t);
}
Fs.propTypes = {
	as: H.default.elementType,
	children: H.default.node.isRequired,
	className: H.default.string
}, Fs.defaultProps = {
	as: "div",
	className: void 0
};
// ../../../node_modules/@openedx/paragon/dist/hooks/useIsVisibleHook.js
var Is = (e = !0) => {
	let t = (0, B.useRef)(null), [n, r] = (0, B.useState)(e);
	return (0, B.useEffect)(() => {
		try {
			if (t.current) {
				let e = new IntersectionObserver((e) => {
					e.forEach(({ isIntersecting: e }) => {
						r(e);
					});
				}, {});
				return e.observe(t.current), () => {
					e.disconnect();
				};
			}
		} catch (e) {
			if (!(e instanceof ReferenceError)) throw e;
		}
		return () => {};
	}, []), [n, t];
};
// ../../../node_modules/@openedx/paragon/dist/Modal/ModalDialogBody.js
function Ls({ as: e, children: t, ...n }) {
	let [r, i] = Is(), [a, o] = Is(), s = (0, V.default)("pgn__modal-body", n.className, {
		"pgn__modal-body-scroll-top": r,
		"pgn__modal-body-scroll-bottom": a
	});
	return /*#__PURE__*/ B.createElement(e, {
		...n,
		className: s
	}, /*#__PURE__*/ B.createElement(B.Fragment, null, /*#__PURE__*/ B.createElement("div", { ref: i }), /*#__PURE__*/ B.createElement("div", { className: "pgn__modal-body-content" }, t), /*#__PURE__*/ B.createElement("div", { ref: o })));
}
Ls.propTypes = {
	as: H.default.elementType,
	children: H.default.node.isRequired,
	className: H.default.string
}, Ls.defaultProps = {
	as: "div",
	className: void 0
};
// ../../../node_modules/@openedx/paragon/dist/Modal/ModalDialogHeroContent.js
function Rs({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ B.createElement(e, {
		...n,
		className: (0, V.default)("pgn__modal-hero-content", n.className)
	}, t);
}
Rs.propTypes = {
	as: H.default.elementType,
	children: H.default.node.isRequired,
	className: H.default.string
}, Rs.defaultProps = {
	as: "div",
	className: void 0
};
// ../../../node_modules/@openedx/paragon/dist/Modal/ModalDialogHeroBackground.js
function zs({ as: e, backgroundSrc: t, children: n, ...r }) {
	return /*#__PURE__*/ B.createElement(e, {
		...r,
		className: (0, V.default)("pgn__modal-hero-bg", r.className),
		style: {
			backgroundImage: t ? `url(${t})` : void 0,
			...r.style
		}
	}, n);
}
zs.propTypes = {
	as: H.default.elementType,
	backgroundSrc: H.default.string,
	children: H.default.node,
	className: H.default.string,
	style: H.default.shape({})
}, zs.defaultProps = {
	as: "div",
	backgroundSrc: void 0,
	children: null,
	className: void 0,
	style: {}
};
// ../../../node_modules/@openedx/paragon/dist/Modal/ModalDialogHero.js
function Bs({ as: e, children: t, ...n }) {
	return /*#__PURE__*/ B.createElement(e, {
		...n,
		className: (0, V.default)("pgn__modal-hero", n.className)
	}, t);
}
Bs.propTypes = {
	as: H.default.elementType,
	children: H.default.node.isRequired,
	className: H.default.string
}, Bs.defaultProps = {
	as: "div",
	className: void 0
}, Bs.Content = Rs, Bs.Background = zs;
// ../../../node_modules/@openedx/paragon/dist/Modal/messages.js
var Vs = pe({ closeButtonText: {
	id: "pgn.Modal.closeButon",
	defaultMessage: "Close",
	description: "Accessible name for the close button in the modal dialog"
} });
// ../../../node_modules/@openedx/paragon/dist/Modal/ModalDialog.js
function Hs({ children: e, title: n, isOpen: r = !1, onClose: i, size: a = "md", variant: o = "default", hasCloseButton: s = !0, closeLabel: c, isFullscreenScroll: l = !1, className: u, isFullscreenOnMobile: d = !1, isBlocking: p = !1, zIndex: m, isOverflowVisible: h }) {
	let g = A(), _ = c || g.formatMessage(Vs.closeButtonText), v = f({ query: "(max-width: 767.98px)" }), y = d && v;
	return /*#__PURE__*/ B.createElement(Ms, {
		isOpen: r,
		onClose: i,
		isBlocking: p,
		zIndex: m
	}, /*#__PURE__*/ B.createElement("div", {
		role: "dialog",
		"aria-label": n,
		className: (0, V.default)("pgn__modal", {
			[`pgn__modal-${y ? "fullscreen" : a}`]: a,
			[`pgn__modal-${o}`]: o,
			"pgn__modal-scroll-fullscreen": l,
			"pgn__modal-visible-overflow": h
		}, u)
	}, s && /*#__PURE__*/ B.createElement("div", { className: "pgn__modal-close-container" }, /*#__PURE__*/ B.createElement(jr, {
		as: fe,
		iconAs: t,
		invertColors: o === "dark",
		src: P,
		alt: _
	})), e));
}
Hs.Header = Ns, Hs.Title = Ps, Hs.Footer = Fs, Hs.CloseButton = jr, Hs.Body = Ls, Hs.Hero = Bs;
// ../../../node_modules/@openedx/paragon/dist/Stack/index.js
var Us = /*#__PURE__*/ (0, B.forwardRef)(({ direction: e = "vertical", gap: t = 0, reversed: n = !1, children: r, className: i, ...a }, o) => /*#__PURE__*/ B.createElement("div", {
	ref: o,
	className: (0, V.default)(e === "horizontal" ? "pgn__hstack" : "pgn__vstack", t ? `pgn__stack-gap--${t}` : "", n ? "pgn__stack-reversed" : "", i),
	...a
}, r)), Ws = (0, B.createContext)({
	blockId: "",
	contextKey: "",
	isLibrary: !1,
	staticRootUrl: ""
}), Gs = function(e) {
	return Ks(e) && !qs(e);
};
function Ks(e) {
	return !!e && typeof e == "object";
}
function qs(e) {
	var t = Object.prototype.toString.call(e);
	return t === "[object RegExp]" || t === "[object Date]" || Ys(e);
}
var Js = typeof Symbol == "function" && Symbol.for ? Symbol.for("react.element") : 60103;
function Ys(e) {
	return e.$$typeof === Js;
}
function Xs(e) {
	return Array.isArray(e) ? [] : {};
}
function Zs(e, t) {
	return t.clone !== !1 && t.isMergeableObject(e) ? ec(Xs(e), e, t) : e;
}
function Qs(e, t, n) {
	return e.concat(t).map(function(e) {
		return Zs(e, n);
	});
}
function $s(e, t, n) {
	var r = {};
	return n.isMergeableObject(e) && Object.keys(e).forEach(function(t) {
		r[t] = Zs(e[t], n);
	}), Object.keys(t).forEach(function(i) {
		r[i] = !n.isMergeableObject(t[i]) || !e[i] ? Zs(t[i], n) : ec(e[i], t[i], n);
	}), r;
}
function ec(e, t, n) {
	n ||= {}, n.arrayMerge = n.arrayMerge || Qs, n.isMergeableObject = n.isMergeableObject || Gs;
	var r = Array.isArray(t);
	return r === Array.isArray(e) ? r ? n.arrayMerge(e, t, n) : $s(e, t, n) : Zs(t, n);
}
ec.all = function(e, t) {
	if (!Array.isArray(e)) throw Error("first argument should be an array");
	return e.reduce(function(e, n) {
		return ec(e, n, t);
	}, {});
};
var tc = ec, nc = typeof global == "object" && global && global.Object === Object && global, rc = typeof self == "object" && self && self.Object === Object && self, ic = nc || rc || Function("return this")(), ac = ic.Symbol, oc = Object.prototype, sc = oc.hasOwnProperty, cc = oc.toString, lc = ac ? ac.toStringTag : void 0;
function uc(e) {
	var t = sc.call(e, lc), n = e[lc];
	try {
		e[lc] = void 0;
		var r = !0;
	} catch {}
	var i = cc.call(e);
	return r && (t ? e[lc] = n : delete e[lc]), i;
}
// ../../../node_modules/lodash-es/_objectToString.js
var dc = Object.prototype.toString;
function fc(e) {
	return dc.call(e);
}
// ../../../node_modules/lodash-es/_baseGetTag.js
var pc = "[object Null]", mc = "[object Undefined]", hc = ac ? ac.toStringTag : void 0;
function gc(e) {
	return e == null ? e === void 0 ? mc : pc : hc && hc in Object(e) ? uc(e) : fc(e);
}
// ../../../node_modules/lodash-es/_overArg.js
function _c(e, t) {
	return function(n) {
		return e(t(n));
	};
}
// ../../../node_modules/lodash-es/_getPrototype.js
var vc = _c(Object.getPrototypeOf, Object);
// ../../../node_modules/lodash-es/isObjectLike.js
function yc(e) {
	return typeof e == "object" && !!e;
}
// ../../../node_modules/lodash-es/isPlainObject.js
var bc = "[object Object]", xc = Function.prototype, Sc = Object.prototype, Cc = xc.toString, wc = Sc.hasOwnProperty, Tc = Cc.call(Object);
function Ec(e) {
	if (!yc(e) || gc(e) != bc) return !1;
	var t = vc(e);
	if (t === null) return !0;
	var n = wc.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && Cc.call(n) == Tc;
}
// ../../../node_modules/lodash-es/eq.js
function Dc(e, t) {
	return e === t || e !== e && t !== t;
}
// ../../../node_modules/lodash-es/_assocIndexOf.js
function Oc(e, t) {
	for (var n = e.length; n--;) if (Dc(e[n][0], t)) return n;
	return -1;
}
// ../../../node_modules/lodash-es/_listCacheDelete.js
var kc = Array.prototype.splice;
// ../../../node_modules/lodash-es/_ListCache.js
function Ac(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Ac.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, Ac.prototype.delete = function(e) {
	var t = this.__data__, n = Oc(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : kc.call(t, n, 1), --this.size, !0);
}, Ac.prototype.get = function(e) {
	var t = this.__data__, n = Oc(t, e);
	return n < 0 ? void 0 : t[n][1];
}, Ac.prototype.has = function(e) {
	return Oc(this.__data__, e) > -1;
}, Ac.prototype.set = function(e, t) {
	var n = this.__data__, r = Oc(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
// ../../../node_modules/lodash-es/isObject.js
function jc(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// ../../../node_modules/lodash-es/isFunction.js
var Mc = "[object AsyncFunction]", Nc = "[object Function]", Pc = "[object GeneratorFunction]", Fc = "[object Proxy]";
function Ic(e) {
	if (!jc(e)) return !1;
	var t = gc(e);
	return t == Nc || t == Pc || t == Mc || t == Fc;
}
// ../../../node_modules/lodash-es/_coreJsData.js
var Lc = ic["__core-js_shared__"], Rc = function() {
	var e = /[^.]+$/.exec(Lc && Lc.keys && Lc.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function zc(e) {
	return !!Rc && Rc in e;
}
// ../../../node_modules/lodash-es/_toSource.js
var Bc = Function.prototype.toString;
function Vc(e) {
	if (e != null) {
		try {
			return Bc.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
// ../../../node_modules/lodash-es/_baseIsNative.js
var Hc = /[\\^$.*+?()[\]{}|]/g, Uc = /^\[object .+?Constructor\]$/, Wc = Function.prototype, Gc = Object.prototype, Kc = Wc.toString, qc = Gc.hasOwnProperty, Jc = RegExp("^" + Kc.call(qc).replace(Hc, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function Yc(e) {
	return !jc(e) || zc(e) ? !1 : (Ic(e) ? Jc : Uc).test(Vc(e));
}
// ../../../node_modules/lodash-es/_getValue.js
function Xc(e, t) {
	return e?.[t];
}
// ../../../node_modules/lodash-es/_getNative.js
function Zc(e, t) {
	var n = Xc(e, t);
	return Yc(n) ? n : void 0;
}
// ../../../node_modules/lodash-es/_Map.js
var Qc = Zc(ic, "Map"), $c = Zc(Object, "create"), el = "__lodash_hash_undefined__", tl = Object.prototype.hasOwnProperty, nl = Object.prototype.hasOwnProperty, rl = "__lodash_hash_undefined__";
// ../../../node_modules/lodash-es/_Hash.js
function il(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
il.prototype.clear = function() {
	this.__data__ = $c ? $c(null) : {}, this.size = 0;
}, il.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, il.prototype.get = function(e) {
	var t = this.__data__;
	if ($c) {
		var n = t[e];
		return n === el ? void 0 : n;
	}
	return tl.call(t, e) ? t[e] : void 0;
}, il.prototype.has = function(e) {
	var t = this.__data__;
	return $c ? t[e] !== void 0 : nl.call(t, e);
}, il.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = $c && t === void 0 ? rl : t, this;
};
// ../../../node_modules/lodash-es/_isKeyable.js
function al(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
// ../../../node_modules/lodash-es/_getMapData.js
function ol(e, t) {
	var n = e.__data__;
	return al(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
// ../../../node_modules/lodash-es/_MapCache.js
function sl(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
sl.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new il(),
		map: new (Qc || Ac)(),
		string: new il()
	};
}, sl.prototype.delete = function(e) {
	var t = ol(this, e).delete(e);
	return this.size -= +!!t, t;
}, sl.prototype.get = function(e) {
	return ol(this, e).get(e);
}, sl.prototype.has = function(e) {
	return ol(this, e).has(e);
}, sl.prototype.set = function(e, t) {
	var n = ol(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
// ../../../node_modules/lodash-es/_stackSet.js
var cl = 200;
// ../../../node_modules/lodash-es/_Stack.js
function ll(e) {
	var t = this.__data__ = new Ac(e);
	this.size = t.size;
}
ll.prototype.clear = function() {
	this.__data__ = new Ac(), this.size = 0;
}, ll.prototype.delete = function(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}, ll.prototype.get = function(e) {
	return this.__data__.get(e);
}, ll.prototype.has = function(e) {
	return this.__data__.has(e);
}, ll.prototype.set = function(e, t) {
	var n = this.__data__;
	if (n instanceof Ac) {
		var r = n.__data__;
		if (!Qc || r.length < cl - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new sl(r);
	}
	return n.set(e, t), this.size = n.size, this;
};
// ../../../node_modules/lodash-es/_arrayEach.js
function ul(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
// ../../../node_modules/lodash-es/_defineProperty.js
var dl = function() {
	try {
		var e = Zc(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
// ../../../node_modules/lodash-es/_baseAssignValue.js
function fl(e, t, n) {
	t == "__proto__" && dl ? dl(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
// ../../../node_modules/lodash-es/_assignValue.js
var pl = Object.prototype.hasOwnProperty;
function ml(e, t, n) {
	var r = e[t];
	(!(pl.call(e, t) && Dc(r, n)) || n === void 0 && !(t in e)) && fl(e, t, n);
}
// ../../../node_modules/lodash-es/_copyObject.js
function hl(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? fl(n, s, c) : ml(n, s, c);
	}
	return n;
}
// ../../../node_modules/lodash-es/_baseTimes.js
function gl(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
// ../../../node_modules/lodash-es/_baseIsArguments.js
var _l = "[object Arguments]";
function vl(e) {
	return yc(e) && gc(e) == _l;
}
// ../../../node_modules/lodash-es/isArguments.js
var yl = Object.prototype, bl = yl.hasOwnProperty, xl = yl.propertyIsEnumerable, Sl = vl(function() {
	return arguments;
}()) ? vl : function(e) {
	return yc(e) && bl.call(e, "callee") && !xl.call(e, "callee");
}, Cl = Array.isArray;
// ../../../node_modules/lodash-es/stubFalse.js
function wl() {
	return !1;
}
// ../../../node_modules/lodash-es/isBuffer.js
var Tl = typeof exports == "object" && exports && !exports.nodeType && exports, El = Tl && typeof module == "object" && module && !module.nodeType && module, Dl = El && El.exports === Tl ? ic.Buffer : void 0, Ol = (Dl ? Dl.isBuffer : void 0) || wl, kl = 0x1fffffffffffff, Al = /^(?:0|[1-9]\d*)$/;
function jl(e, t) {
	var n = typeof e;
	return t ??= kl, !!t && (n == "number" || n != "symbol" && Al.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
// ../../../node_modules/lodash-es/isLength.js
var Ml = 0x1fffffffffffff;
function Nl(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Ml;
}
// ../../../node_modules/lodash-es/_baseIsTypedArray.js
var Pl = "[object Arguments]", Fl = "[object Array]", Il = "[object Boolean]", Ll = "[object Date]", Rl = "[object Error]", zl = "[object Function]", Bl = "[object Map]", Vl = "[object Number]", Hl = "[object Object]", Ul = "[object RegExp]", Wl = "[object Set]", Gl = "[object String]", Kl = "[object WeakMap]", ql = "[object ArrayBuffer]", Jl = "[object DataView]", Yl = "[object Float32Array]", Xl = "[object Float64Array]", Zl = "[object Int8Array]", Ql = "[object Int16Array]", $l = "[object Int32Array]", eu = "[object Uint8Array]", tu = "[object Uint8ClampedArray]", nu = "[object Uint16Array]", ru = "[object Uint32Array]", q = {};
q[Yl] = q[Xl] = q[Zl] = q[Ql] = q[$l] = q[eu] = q[tu] = q[nu] = q[ru] = !0, q[Pl] = q[Fl] = q[ql] = q[Il] = q[Jl] = q[Ll] = q[Rl] = q[zl] = q[Bl] = q[Vl] = q[Hl] = q[Ul] = q[Wl] = q[Gl] = q[Kl] = !1;
function iu(e) {
	return yc(e) && Nl(e.length) && !!q[gc(e)];
}
// ../../../node_modules/lodash-es/_baseUnary.js
function au(e) {
	return function(t) {
		return e(t);
	};
}
// ../../../node_modules/lodash-es/_nodeUtil.js
var ou = typeof exports == "object" && exports && !exports.nodeType && exports, su = ou && typeof module == "object" && module && !module.nodeType && module, cu = su && su.exports === ou && nc.process, lu = function() {
	try {
		return su && su.require && su.require("util").types || cu && cu.binding && cu.binding("util");
	} catch {}
}(), uu = lu && lu.isTypedArray, du = uu ? au(uu) : iu, fu = Object.prototype.hasOwnProperty;
function pu(e, t) {
	var n = Cl(e), r = !n && Sl(e), i = !n && !r && Ol(e), a = !n && !r && !i && du(e), o = n || r || i || a, s = o ? gl(e.length, String) : [], c = s.length;
	for (var l in e) (t || fu.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || jl(l, c))) && s.push(l);
	return s;
}
// ../../../node_modules/lodash-es/_isPrototype.js
var mu = Object.prototype;
function hu(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || mu);
}
// ../../../node_modules/lodash-es/_nativeKeys.js
var gu = _c(Object.keys, Object), _u = Object.prototype.hasOwnProperty;
function vu(e) {
	if (!hu(e)) return gu(e);
	var t = [];
	for (var n in Object(e)) _u.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
// ../../../node_modules/lodash-es/isArrayLike.js
function yu(e) {
	return e != null && Nl(e.length) && !Ic(e);
}
// ../../../node_modules/lodash-es/keys.js
function bu(e) {
	return yu(e) ? pu(e) : vu(e);
}
// ../../../node_modules/lodash-es/_baseAssign.js
function xu(e, t) {
	return e && hl(t, bu(t), e);
}
// ../../../node_modules/lodash-es/_nativeKeysIn.js
function Su(e) {
	var t = [];
	if (e != null) for (var n in Object(e)) t.push(n);
	return t;
}
// ../../../node_modules/lodash-es/_baseKeysIn.js
var Cu = Object.prototype.hasOwnProperty;
function wu(e) {
	if (!jc(e)) return Su(e);
	var t = hu(e), n = [];
	for (var r in e) (r != "constructor" || !t && Cu.call(e, r)) && n.push(r);
	return n;
}
// ../../../node_modules/lodash-es/keysIn.js
function Tu(e) {
	return yu(e) ? pu(e, !0) : wu(e);
}
// ../../../node_modules/lodash-es/_baseAssignIn.js
function Eu(e, t) {
	return e && hl(t, Tu(t), e);
}
// ../../../node_modules/lodash-es/_cloneBuffer.js
var Du = typeof exports == "object" && exports && !exports.nodeType && exports, Ou = Du && typeof module == "object" && module && !module.nodeType && module, ku = Ou && Ou.exports === Du ? ic.Buffer : void 0, Au = ku ? ku.allocUnsafe : void 0;
function ju(e, t) {
	if (t) return e.slice();
	var n = e.length, r = Au ? Au(n) : new e.constructor(n);
	return e.copy(r), r;
}
// ../../../node_modules/lodash-es/_copyArray.js
function Mu(e, t) {
	var n = -1, r = e.length;
	for (t ||= Array(r); ++n < r;) t[n] = e[n];
	return t;
}
// ../../../node_modules/lodash-es/_arrayFilter.js
function Nu(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
// ../../../node_modules/lodash-es/stubArray.js
function Pu() {
	return [];
}
// ../../../node_modules/lodash-es/_getSymbols.js
var Fu = Object.prototype.propertyIsEnumerable, Iu = Object.getOwnPropertySymbols, Lu = Iu ? function(e) {
	return e == null ? [] : (e = Object(e), Nu(Iu(e), function(t) {
		return Fu.call(e, t);
	}));
} : Pu;
// ../../../node_modules/lodash-es/_copySymbols.js
function Ru(e, t) {
	return hl(e, Lu(e), t);
}
// ../../../node_modules/lodash-es/_arrayPush.js
function zu(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
// ../../../node_modules/lodash-es/_getSymbolsIn.js
var Bu = Object.getOwnPropertySymbols ? function(e) {
	for (var t = []; e;) zu(t, Lu(e)), e = vc(e);
	return t;
} : Pu;
// ../../../node_modules/lodash-es/_copySymbolsIn.js
function Vu(e, t) {
	return hl(e, Bu(e), t);
}
// ../../../node_modules/lodash-es/_baseGetAllKeys.js
function Hu(e, t, n) {
	var r = t(e);
	return Cl(e) ? r : zu(r, n(e));
}
// ../../../node_modules/lodash-es/_getAllKeys.js
function Uu(e) {
	return Hu(e, bu, Lu);
}
// ../../../node_modules/lodash-es/_getAllKeysIn.js
function Wu(e) {
	return Hu(e, Tu, Bu);
}
// ../../../node_modules/lodash-es/_DataView.js
var Gu = Zc(ic, "DataView"), Ku = Zc(ic, "Promise"), qu = Zc(ic, "Set"), Ju = Zc(ic, "WeakMap"), Yu = "[object Map]", Xu = "[object Object]", Zu = "[object Promise]", Qu = "[object Set]", $u = "[object WeakMap]", ed = "[object DataView]", td = Vc(Gu), nd = Vc(Qc), rd = Vc(Ku), id = Vc(qu), ad = Vc(Ju), od = gc;
(Gu && od(new Gu(/* @__PURE__ */ new ArrayBuffer(1))) != ed || Qc && od(new Qc()) != Yu || Ku && od(Ku.resolve()) != Zu || qu && od(new qu()) != Qu || Ju && od(new Ju()) != $u) && (od = function(e) {
	var t = gc(e), n = t == Xu ? e.constructor : void 0, r = n ? Vc(n) : "";
	if (r) switch (r) {
		case td: return ed;
		case nd: return Yu;
		case rd: return Zu;
		case id: return Qu;
		case ad: return $u;
	}
	return t;
});
var sd = od, cd = Object.prototype.hasOwnProperty;
function ld(e) {
	var t = e.length, n = new e.constructor(t);
	return t && typeof e[0] == "string" && cd.call(e, "index") && (n.index = e.index, n.input = e.input), n;
}
// ../../../node_modules/lodash-es/_Uint8Array.js
var ud = ic.Uint8Array;
// ../../../node_modules/lodash-es/_cloneArrayBuffer.js
function dd(e) {
	var t = new e.constructor(e.byteLength);
	return new ud(t).set(new ud(e)), t;
}
// ../../../node_modules/lodash-es/_cloneDataView.js
function fd(e, t) {
	var n = t ? dd(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.byteLength);
}
// ../../../node_modules/lodash-es/_cloneRegExp.js
var pd = /\w*$/;
function md(e) {
	var t = new e.constructor(e.source, pd.exec(e));
	return t.lastIndex = e.lastIndex, t;
}
// ../../../node_modules/lodash-es/_cloneSymbol.js
var hd = ac ? ac.prototype : void 0, gd = hd ? hd.valueOf : void 0;
function _d(e) {
	return gd ? Object(gd.call(e)) : {};
}
// ../../../node_modules/lodash-es/_cloneTypedArray.js
function vd(e, t) {
	var n = t ? dd(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.length);
}
// ../../../node_modules/lodash-es/_initCloneByTag.js
var yd = "[object Boolean]", bd = "[object Date]", xd = "[object Map]", Sd = "[object Number]", Cd = "[object RegExp]", wd = "[object Set]", Td = "[object String]", Ed = "[object Symbol]", Dd = "[object ArrayBuffer]", Od = "[object DataView]", kd = "[object Float32Array]", Ad = "[object Float64Array]", jd = "[object Int8Array]", Md = "[object Int16Array]", Nd = "[object Int32Array]", Pd = "[object Uint8Array]", Fd = "[object Uint8ClampedArray]", Id = "[object Uint16Array]", Ld = "[object Uint32Array]";
function Rd(e, t, n) {
	var r = e.constructor;
	switch (t) {
		case Dd: return dd(e);
		case yd:
		case bd: return new r(+e);
		case Od: return fd(e, n);
		case kd:
		case Ad:
		case jd:
		case Md:
		case Nd:
		case Pd:
		case Fd:
		case Id:
		case Ld: return vd(e, n);
		case xd: return new r();
		case Sd:
		case Td: return new r(e);
		case Cd: return md(e);
		case wd: return new r();
		case Ed: return _d(e);
	}
}
// ../../../node_modules/lodash-es/_baseCreate.js
var zd = Object.create, Bd = function() {
	function e() {}
	return function(t) {
		if (!jc(t)) return {};
		if (zd) return zd(t);
		e.prototype = t;
		var n = new e();
		return e.prototype = void 0, n;
	};
}();
// ../../../node_modules/lodash-es/_initCloneObject.js
function Vd(e) {
	return typeof e.constructor == "function" && !hu(e) ? Bd(vc(e)) : {};
}
// ../../../node_modules/lodash-es/_baseIsMap.js
var Hd = "[object Map]";
function Ud(e) {
	return yc(e) && sd(e) == Hd;
}
// ../../../node_modules/lodash-es/isMap.js
var Wd = lu && lu.isMap, Gd = Wd ? au(Wd) : Ud, Kd = "[object Set]";
function qd(e) {
	return yc(e) && sd(e) == Kd;
}
// ../../../node_modules/lodash-es/isSet.js
var Jd = lu && lu.isSet, Yd = Jd ? au(Jd) : qd, Xd = 1, Zd = 2, Qd = 4, $d = "[object Arguments]", ef = "[object Array]", tf = "[object Boolean]", nf = "[object Date]", rf = "[object Error]", af = "[object Function]", of = "[object GeneratorFunction]", sf = "[object Map]", cf = "[object Number]", lf = "[object Object]", uf = "[object RegExp]", df = "[object Set]", ff = "[object String]", pf = "[object Symbol]", mf = "[object WeakMap]", hf = "[object ArrayBuffer]", gf = "[object DataView]", _f = "[object Float32Array]", vf = "[object Float64Array]", yf = "[object Int8Array]", bf = "[object Int16Array]", xf = "[object Int32Array]", Sf = "[object Uint8Array]", Cf = "[object Uint8ClampedArray]", wf = "[object Uint16Array]", Tf = "[object Uint32Array]", J = {};
J[$d] = J[ef] = J[hf] = J[gf] = J[tf] = J[nf] = J[_f] = J[vf] = J[yf] = J[bf] = J[xf] = J[sf] = J[cf] = J[lf] = J[uf] = J[df] = J[ff] = J[pf] = J[Sf] = J[Cf] = J[wf] = J[Tf] = !0, J[rf] = J[af] = J[mf] = !1;
function Ef(e, t, n, r, i, a) {
	var o, s = t & Xd, c = t & Zd, l = t & Qd;
	if (n && (o = i ? n(e, r, i, a) : n(e)), o !== void 0) return o;
	if (!jc(e)) return e;
	var u = Cl(e);
	if (u) {
		if (o = ld(e), !s) return Mu(e, o);
	} else {
		var d = sd(e), f = d == af || d == of;
		if (Ol(e)) return ju(e, s);
		if (d == lf || d == $d || f && !i) {
			if (o = c || f ? {} : Vd(e), !s) return c ? Vu(e, Eu(o, e)) : Ru(e, xu(o, e));
		} else {
			if (!J[d]) return i ? e : {};
			o = Rd(e, d, s);
		}
	}
	a ||= new ll();
	var p = a.get(e);
	if (p) return p;
	a.set(e, o), Yd(e) ? e.forEach(function(r) {
		o.add(Ef(r, t, n, r, e, a));
	}) : Gd(e) && e.forEach(function(r, i) {
		o.set(i, Ef(r, t, n, i, e, a));
	});
	var m = u ? void 0 : (l ? c ? Wu : Uu : c ? Tu : bu)(e);
	return ul(m || e, function(r, i) {
		m && (i = r, r = e[i]), ml(o, i, Ef(r, t, n, i, e, a));
	}), o;
}
// ../../../node_modules/lodash-es/cloneDeep.js
var Df = 1, Of = 4;
function kf(e) {
	return Ef(e, Df | Of);
}
// ../../../node_modules/tiny-warning/dist/tiny-warning.esm.js
var Af = /* @__PURE__ */ ce((/* @__PURE__ */ te(((e, t) => {
	var n = Array.isArray, r = Object.keys, i = Object.prototype.hasOwnProperty, a = typeof Element < "u";
	function o(e, t) {
		if (e === t) return !0;
		if (e && t && typeof e == "object" && typeof t == "object") {
			var s = n(e), c = n(t), l, u, d;
			if (s && c) {
				if (u = e.length, u != t.length) return !1;
				for (l = u; l-- !== 0;) if (!o(e[l], t[l])) return !1;
				return !0;
			}
			if (s != c) return !1;
			var f = e instanceof Date, p = t instanceof Date;
			if (f != p) return !1;
			if (f && p) return e.getTime() == t.getTime();
			var m = e instanceof RegExp, h = t instanceof RegExp;
			if (m != h) return !1;
			if (m && h) return e.toString() == t.toString();
			var g = r(e);
			if (u = g.length, u !== r(t).length) return !1;
			for (l = u; l-- !== 0;) if (!i.call(t, g[l])) return !1;
			if (a && e instanceof Element && t instanceof Element) return e === t;
			for (l = u; l-- !== 0;) if (d = g[l], !(d === "_owner" && e.$$typeof) && !o(e[d], t[d])) return !1;
			return !0;
		}
		return e !== e && t !== t;
	}
	t.exports = function(e, t) {
		try {
			return o(e, t);
		} catch (e) {
			if (e.message && e.message.match(/stack|recursion/i) || e.number === -0x7ff5ffe4) return console.warn("Warning: react-fast-compare does not handle circular references.", e.name, e.message), !1;
			throw e;
		}
	};
})))()), jf = 4;
function Mf(e) {
	return Ef(e, jf);
}
// ../../../node_modules/lodash-es/_arrayMap.js
function Nf(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
// ../../../node_modules/lodash-es/isSymbol.js
var Pf = "[object Symbol]";
function Ff(e) {
	return typeof e == "symbol" || yc(e) && gc(e) == Pf;
}
// ../../../node_modules/lodash-es/memoize.js
var If = "Expected a function";
function Lf(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(If);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (Lf.Cache || sl)(), n;
}
Lf.Cache = sl;
// ../../../node_modules/lodash-es/_memoizeCapped.js
var Rf = 500;
function zf(e) {
	var t = Lf(e, function(e) {
		return n.size === Rf && n.clear(), e;
	}), n = t.cache;
	return t;
}
// ../../../node_modules/lodash-es/_stringToPath.js
var Bf = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, Vf = /\\(\\)?/g, Hf = zf(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(Bf, function(e, n, r, i) {
		t.push(r ? i.replace(Vf, "$1") : n || e);
	}), t;
}), Uf = 1 / 0;
function Wf(e) {
	if (typeof e == "string" || Ff(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -Uf ? "-0" : t;
}
// ../../../node_modules/lodash-es/_baseToString.js
var Gf = 1 / 0, Kf = ac ? ac.prototype : void 0, qf = Kf ? Kf.toString : void 0;
function Jf(e) {
	if (typeof e == "string") return e;
	if (Cl(e)) return Nf(e, Jf) + "";
	if (Ff(e)) return qf ? qf.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -Gf ? "-0" : t;
}
// ../../../node_modules/lodash-es/toString.js
function Yf(e) {
	return e == null ? "" : Jf(e);
}
// ../../../node_modules/lodash-es/toPath.js
function Xf(e) {
	return Cl(e) ? Nf(e, Wf) : Ff(e) ? [e] : Mu(Hf(Yf(e)));
}
// ../../../node_modules/react-is/cjs/react-is.production.min.js
var Zf = /* @__PURE__ */ te(((e) => {
	var t = typeof Symbol == "function" && Symbol.for, n = t ? Symbol.for("react.element") : 60103, r = t ? Symbol.for("react.portal") : 60106, i = t ? Symbol.for("react.fragment") : 60107, a = t ? Symbol.for("react.strict_mode") : 60108, o = t ? Symbol.for("react.profiler") : 60114, s = t ? Symbol.for("react.provider") : 60109, c = t ? Symbol.for("react.context") : 60110, l = t ? Symbol.for("react.async_mode") : 60111, u = t ? Symbol.for("react.concurrent_mode") : 60111, d = t ? Symbol.for("react.forward_ref") : 60112, f = t ? Symbol.for("react.suspense") : 60113, p = t ? Symbol.for("react.suspense_list") : 60120, m = t ? Symbol.for("react.memo") : 60115, h = t ? Symbol.for("react.lazy") : 60116, g = t ? Symbol.for("react.block") : 60121, _ = t ? Symbol.for("react.fundamental") : 60117, v = t ? Symbol.for("react.responder") : 60118, y = t ? Symbol.for("react.scope") : 60119;
	function b(e) {
		if (typeof e == "object" && e) {
			var t = e.$$typeof;
			switch (t) {
				case n: switch (e = e.type, e) {
					case l:
					case u:
					case i:
					case o:
					case a:
					case f: return e;
					default: switch (e &&= e.$$typeof, e) {
						case c:
						case d:
						case h:
						case m:
						case s: return e;
						default: return t;
					}
				}
				case r: return t;
			}
		}
	}
	function x(e) {
		return b(e) === u;
	}
	e.AsyncMode = l, e.ConcurrentMode = u, e.ContextConsumer = c, e.ContextProvider = s, e.Element = n, e.ForwardRef = d, e.Fragment = i, e.Lazy = h, e.Memo = m, e.Portal = r, e.Profiler = o, e.StrictMode = a, e.Suspense = f, e.isAsyncMode = function(e) {
		return x(e) || b(e) === l;
	}, e.isConcurrentMode = x, e.isContextConsumer = function(e) {
		return b(e) === c;
	}, e.isContextProvider = function(e) {
		return b(e) === s;
	}, e.isElement = function(e) {
		return typeof e == "object" && !!e && e.$$typeof === n;
	}, e.isForwardRef = function(e) {
		return b(e) === d;
	}, e.isFragment = function(e) {
		return b(e) === i;
	}, e.isLazy = function(e) {
		return b(e) === h;
	}, e.isMemo = function(e) {
		return b(e) === m;
	}, e.isPortal = function(e) {
		return b(e) === r;
	}, e.isProfiler = function(e) {
		return b(e) === o;
	}, e.isStrictMode = function(e) {
		return b(e) === a;
	}, e.isSuspense = function(e) {
		return b(e) === f;
	}, e.isValidElementType = function(e) {
		return typeof e == "string" || typeof e == "function" || e === i || e === u || e === o || e === a || e === f || e === p || typeof e == "object" && !!e && (e.$$typeof === h || e.$$typeof === m || e.$$typeof === s || e.$$typeof === c || e.$$typeof === d || e.$$typeof === _ || e.$$typeof === v || e.$$typeof === y || e.$$typeof === g);
	}, e.typeOf = b;
})), Qf = /* @__PURE__ */ te(((e, t) => {
	t.exports = Zf();
})), $f = /* @__PURE__ */ ce((/* @__PURE__ */ te(((e, t) => {
	var n = Qf(), r = {
		childContextTypes: !0,
		contextType: !0,
		contextTypes: !0,
		defaultProps: !0,
		displayName: !0,
		getDefaultProps: !0,
		getDerivedStateFromError: !0,
		getDerivedStateFromProps: !0,
		mixins: !0,
		propTypes: !0,
		type: !0
	}, i = {
		name: !0,
		length: !0,
		prototype: !0,
		caller: !0,
		callee: !0,
		arguments: !0,
		arity: !0
	}, a = {
		$$typeof: !0,
		render: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0
	}, o = {
		$$typeof: !0,
		compare: !0,
		defaultProps: !0,
		displayName: !0,
		propTypes: !0,
		type: !0
	}, s = {};
	s[n.ForwardRef] = a, s[n.Memo] = o;
	function c(e) {
		return n.isMemo(e) ? o : s[e.$$typeof] || r;
	}
	var l = Object.defineProperty, u = Object.getOwnPropertyNames, d = Object.getOwnPropertySymbols, f = Object.getOwnPropertyDescriptor, p = Object.getPrototypeOf, m = Object.prototype;
	function h(e, t, n) {
		if (typeof t != "string") {
			if (m) {
				var r = p(t);
				r && r !== m && h(e, r, n);
			}
			var a = u(t);
			d && (a = a.concat(d(t)));
			for (var o = c(e), s = c(t), g = 0; g < a.length; ++g) {
				var _ = a[g];
				if (!i[_] && !(n && n[_]) && !(s && s[_]) && !(o && o[_])) {
					var v = f(t, _);
					try {
						l(e, _, v);
					} catch {}
				}
			}
		}
		return e;
	}
	t.exports = h;
})))());
function Y() {
	return Y = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Y.apply(this, arguments);
}
function ep(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, e.__proto__ = t;
}
function tp(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || (n[i] = e[i]);
	return n;
}
function np(e) {
	if (e === void 0) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
var rp = /*#__PURE__*/ (0, B.createContext)(void 0);
rp.displayName = "FormikContext";
var ip = rp.Provider, ap = rp.Consumer;
function op() {
	return (0, B.useContext)(rp);
}
var sp = function(e) {
	return Array.isArray(e) && e.length === 0;
}, cp = function(e) {
	return typeof e == "function";
}, lp = function(e) {
	return typeof e == "object" && !!e;
}, up = function(e) {
	return String(Math.floor(Number(e))) === e;
}, dp = function(e) {
	return Object.prototype.toString.call(e) === "[object String]";
}, fp = function(e) {
	return B.Children.count(e) === 0;
}, pp = function(e) {
	return lp(e) && cp(e.then);
};
function X(e, t, n, r) {
	r === void 0 && (r = 0);
	for (var i = Xf(t); e && r < i.length;) e = e[i[r++]];
	return r !== i.length && !e || e === void 0 ? n : e;
}
function mp(e, t, n) {
	for (var r = Mf(e), i = r, a = 0, o = Xf(t); a < o.length - 1; a++) {
		var s = o[a], c = X(e, o.slice(0, a + 1));
		if (c && (lp(c) || Array.isArray(c))) i = i[s] = Mf(c);
		else {
			var l = o[a + 1];
			i = i[s] = up(l) && Number(l) >= 0 ? [] : {};
		}
	}
	return (a === 0 ? e : i)[o[a]] === n ? e : (n === void 0 ? delete i[o[a]] : i[o[a]] = n, a === 0 && n === void 0 && delete r[o[a]], r);
}
function hp(e, t, n, r) {
	n === void 0 && (n = /* @__PURE__ */ new WeakMap()), r === void 0 && (r = {});
	for (var i = 0, a = Object.keys(e); i < a.length; i++) {
		var o = a[i], s = e[o];
		lp(s) ? n.get(s) || (n.set(s, !0), r[o] = Array.isArray(s) ? [] : {}, hp(s, t, n, r[o])) : r[o] = t;
	}
	return r;
}
function gp(e, t) {
	switch (t.type) {
		case "SET_VALUES": return Y({}, e, { values: t.payload });
		case "SET_TOUCHED": return Y({}, e, { touched: t.payload });
		case "SET_ERRORS": return (0, Af.default)(e.errors, t.payload) ? e : Y({}, e, { errors: t.payload });
		case "SET_STATUS": return Y({}, e, { status: t.payload });
		case "SET_ISSUBMITTING": return Y({}, e, { isSubmitting: t.payload });
		case "SET_ISVALIDATING": return Y({}, e, { isValidating: t.payload });
		case "SET_FIELD_VALUE": return Y({}, e, { values: mp(e.values, t.payload.field, t.payload.value) });
		case "SET_FIELD_TOUCHED": return Y({}, e, { touched: mp(e.touched, t.payload.field, t.payload.value) });
		case "SET_FIELD_ERROR": return Y({}, e, { errors: mp(e.errors, t.payload.field, t.payload.value) });
		case "RESET_FORM": return Y({}, e, t.payload);
		case "SET_FORMIK_STATE": return t.payload(e);
		case "SUBMIT_ATTEMPT": return Y({}, e, {
			touched: hp(e.values, !0),
			isSubmitting: !0,
			submitCount: e.submitCount + 1
		});
		case "SUBMIT_FAILURE":
		case "SUBMIT_SUCCESS": return Y({}, e, { isSubmitting: !1 });
		default: return e;
	}
}
var _p = {}, vp = {};
function yp(e) {
	var t = e.validateOnChange, n = t === void 0 || t, r = e.validateOnBlur, i = r === void 0 || r, a = e.validateOnMount, o = a !== void 0 && a, s = e.isInitialValid, c = e.enableReinitialize, l = c !== void 0 && c, u = e.onSubmit, d = tp(e, [
		"validateOnChange",
		"validateOnBlur",
		"validateOnMount",
		"isInitialValid",
		"enableReinitialize",
		"onSubmit"
	]), f = Y({
		validateOnChange: n,
		validateOnBlur: i,
		validateOnMount: o,
		onSubmit: u
	}, d), p = (0, B.useRef)(f.initialValues), m = (0, B.useRef)(f.initialErrors || _p), h = (0, B.useRef)(f.initialTouched || vp), g = (0, B.useRef)(f.initialStatus), _ = (0, B.useRef)(!1), v = (0, B.useRef)({});
	(0, B.useEffect)(function() {
		return _.current = !0, function() {
			_.current = !1;
		};
	}, []);
	var y = (0, B.useState)(0)[1], b = (0, B.useRef)({
		values: kf(f.initialValues),
		errors: kf(f.initialErrors) || _p,
		touched: kf(f.initialTouched) || vp,
		status: kf(f.initialStatus),
		isSubmitting: !1,
		isValidating: !1,
		submitCount: 0
	}), x = b.current, S = (0, B.useCallback)(function(e) {
		var t = b.current;
		b.current = gp(t, e), t !== b.current && y(function(e) {
			return e + 1;
		});
	}, []), C = (0, B.useCallback)(function(e, t) {
		return new Promise(function(n, r) {
			var i = f.validate(e, t);
			i == null ? n(_p) : pp(i) ? i.then(function(e) {
				n(e || _p);
			}, function(e) {
				r(e);
			}) : n(i);
		});
	}, [f.validate]), w = (0, B.useCallback)(function(e, t) {
		var n = f.validationSchema, r = cp(n) ? n(t) : n, i = t && r.validateAt ? r.validateAt(t, e) : Sp(e, r);
		return new Promise(function(e, t) {
			i.then(function() {
				e(_p);
			}, function(n) {
				n.name === "ValidationError" ? e(xp(n)) : t(n);
			});
		});
	}, [f.validationSchema]), T = (0, B.useCallback)(function(e, t) {
		return new Promise(function(n) {
			return n(v.current[e].validate(t));
		});
	}, []), E = (0, B.useCallback)(function(e) {
		var t = Object.keys(v.current).filter(function(e) {
			return cp(v.current[e].validate);
		}), n = t.length > 0 ? t.map(function(t) {
			return T(t, X(e, t));
		}) : [Promise.resolve("DO_NOT_DELETE_YOU_WILL_BE_FIRED")];
		return Promise.all(n).then(function(e) {
			return e.reduce(function(e, n, r) {
				return n === "DO_NOT_DELETE_YOU_WILL_BE_FIRED" || n && (e = mp(e, t[r], n)), e;
			}, {});
		});
	}, [T]), D = (0, B.useCallback)(function(e) {
		return Promise.all([
			E(e),
			f.validationSchema ? w(e) : {},
			f.validate ? C(e) : {}
		]).then(function(e) {
			var t = e[0], n = e[1], r = e[2];
			return tc.all([
				t,
				n,
				r
			], { arrayMerge: wp });
		});
	}, [
		f.validate,
		f.validationSchema,
		E,
		C,
		w
	]), O = Op(function(e) {
		return e === void 0 && (e = x.values), S({
			type: "SET_ISVALIDATING",
			payload: !0
		}), D(e).then(function(e) {
			return _.current && (S({
				type: "SET_ISVALIDATING",
				payload: !1
			}), S({
				type: "SET_ERRORS",
				payload: e
			})), e;
		});
	});
	(0, B.useEffect)(function() {
		o && _.current === !0 && (0, Af.default)(p.current, f.initialValues) && O(p.current);
	}, [o, O]);
	var k = (0, B.useCallback)(function(e) {
		var t = e && e.values ? e.values : p.current, n = e && e.errors ? e.errors : m.current ? m.current : f.initialErrors || {}, r = e && e.touched ? e.touched : h.current ? h.current : f.initialTouched || {}, i = e && e.status ? e.status : g.current ? g.current : f.initialStatus;
		p.current = t, m.current = n, h.current = r, g.current = i;
		var a = function() {
			S({
				type: "RESET_FORM",
				payload: {
					isSubmitting: !!e && !!e.isSubmitting,
					errors: n,
					touched: r,
					status: i,
					values: t,
					isValidating: !!e && !!e.isValidating,
					submitCount: e && e.submitCount && typeof e.submitCount == "number" ? e.submitCount : 0
				}
			});
		};
		if (f.onReset) {
			var o = f.onReset(x.values, ce);
			pp(o) ? o.then(a) : a();
		} else a();
	}, [
		f.initialErrors,
		f.initialStatus,
		f.initialTouched,
		f.onReset
	]);
	(0, B.useEffect)(function() {
		_.current === !0 && !(0, Af.default)(p.current, f.initialValues) && l && (p.current = f.initialValues, k(), o && O(p.current));
	}, [
		l,
		f.initialValues,
		k,
		o,
		O
	]), (0, B.useEffect)(function() {
		l && _.current === !0 && !(0, Af.default)(m.current, f.initialErrors) && (m.current = f.initialErrors || _p, S({
			type: "SET_ERRORS",
			payload: f.initialErrors || _p
		}));
	}, [l, f.initialErrors]), (0, B.useEffect)(function() {
		l && _.current === !0 && !(0, Af.default)(h.current, f.initialTouched) && (h.current = f.initialTouched || vp, S({
			type: "SET_TOUCHED",
			payload: f.initialTouched || vp
		}));
	}, [l, f.initialTouched]), (0, B.useEffect)(function() {
		l && _.current === !0 && !(0, Af.default)(g.current, f.initialStatus) && (g.current = f.initialStatus, S({
			type: "SET_STATUS",
			payload: f.initialStatus
		}));
	}, [
		l,
		f.initialStatus,
		f.initialTouched
	]);
	var A = Op(function(e) {
		if (v.current[e] && cp(v.current[e].validate)) {
			var t = X(x.values, e), n = v.current[e].validate(t);
			return pp(n) ? (S({
				type: "SET_ISVALIDATING",
				payload: !0
			}), n.then(function(e) {
				return e;
			}).then(function(t) {
				S({
					type: "SET_FIELD_ERROR",
					payload: {
						field: e,
						value: t
					}
				}), S({
					type: "SET_ISVALIDATING",
					payload: !1
				});
			})) : (S({
				type: "SET_FIELD_ERROR",
				payload: {
					field: e,
					value: n
				}
			}), Promise.resolve(n));
		}
		return f.validationSchema ? (S({
			type: "SET_ISVALIDATING",
			payload: !0
		}), w(x.values, e).then(function(e) {
			return e;
		}).then(function(t) {
			S({
				type: "SET_FIELD_ERROR",
				payload: {
					field: e,
					value: X(t, e)
				}
			}), S({
				type: "SET_ISVALIDATING",
				payload: !1
			});
		})) : Promise.resolve();
	}), j = (0, B.useCallback)(function(e, t) {
		var n = t.validate;
		v.current[e] = { validate: n };
	}, []), M = (0, B.useCallback)(function(e) {
		delete v.current[e];
	}, []), N = Op(function(e, t) {
		return S({
			type: "SET_TOUCHED",
			payload: e
		}), (t === void 0 ? i : t) ? O(x.values) : Promise.resolve();
	}), ee = (0, B.useCallback)(function(e) {
		S({
			type: "SET_ERRORS",
			payload: e
		});
	}, []), te = Op(function(e, t) {
		var r = cp(e) ? e(x.values) : e;
		return S({
			type: "SET_VALUES",
			payload: r
		}), (t === void 0 ? n : t) ? O(r) : Promise.resolve();
	}), P = (0, B.useCallback)(function(e, t) {
		S({
			type: "SET_FIELD_ERROR",
			payload: {
				field: e,
				value: t
			}
		});
	}, []), ne = Op(function(e, t, r) {
		var i = cp(t) ? t(X(x.values, e)) : t;
		return S({
			type: "SET_FIELD_VALUE",
			payload: {
				field: e,
				value: i
			}
		}), (r === void 0 ? n : r) ? O(mp(x.values, e, i)) : Promise.resolve();
	}), re = (0, B.useCallback)(function(e, t) {
		var n = t, r = e, i;
		if (!dp(e)) {
			e.persist && e.persist();
			var a = e.target ? e.target : e.currentTarget, o = a.type, s = a.name, c = a.id, l = a.value, u = a.checked;
			a.outerHTML;
			var d = a.options, f = a.multiple;
			n = t || s || c, r = /number|range/.test(o) ? (i = parseFloat(l), isNaN(i) ? "" : i) : /checkbox/.test(o) ? Ep(X(x.values, n), u, l) : d && f ? Tp(d) : l;
		}
		n && ne(n, r);
	}, [ne, x.values]), ie = Op(function(e) {
		if (dp(e)) return function(t) {
			return re(t, e);
		};
		re(e);
	}), F = Op(function(e, t, n) {
		return t === void 0 && (t = !0), S({
			type: "SET_FIELD_TOUCHED",
			payload: {
				field: e,
				value: t
			}
		}), (n === void 0 ? i : n) ? O(x.values) : Promise.resolve();
	}), ae = (0, B.useCallback)(function(e, t) {
		e.persist && e.persist();
		var n = e.target, r = n.name, i = n.id;
		n.outerHTML, F(t || r || i, !0);
	}, [F]), I = Op(function(e) {
		if (dp(e)) return function(t) {
			return ae(t, e);
		};
		ae(e);
	}), L = (0, B.useCallback)(function(e) {
		cp(e) ? S({
			type: "SET_FORMIK_STATE",
			payload: e
		}) : S({
			type: "SET_FORMIK_STATE",
			payload: function() {
				return e;
			}
		});
	}, []), R = (0, B.useCallback)(function(e) {
		S({
			type: "SET_STATUS",
			payload: e
		});
	}, []), oe = (0, B.useCallback)(function(e) {
		S({
			type: "SET_ISSUBMITTING",
			payload: e
		});
	}, []), z = Op(function() {
		return S({ type: "SUBMIT_ATTEMPT" }), O().then(function(e) {
			var t = e instanceof Error;
			if (!t && Object.keys(e).length === 0) {
				var n;
				try {
					if (n = le(), n === void 0) return;
				} catch (e) {
					throw e;
				}
				return Promise.resolve(n).then(function(e) {
					return _.current && S({ type: "SUBMIT_SUCCESS" }), e;
				}).catch(function(e) {
					if (_.current) throw S({ type: "SUBMIT_FAILURE" }), e;
				});
			}
			if (_.current && (S({ type: "SUBMIT_FAILURE" }), t)) throw e;
		});
	}), se = Op(function(e) {
		e && e.preventDefault && cp(e.preventDefault) && e.preventDefault(), e && e.stopPropagation && cp(e.stopPropagation) && e.stopPropagation(), z().catch(function(e) {
			console.warn("Warning: An unhandled error was caught from submitForm()", e);
		});
	}), ce = {
		resetForm: k,
		validateForm: O,
		validateField: A,
		setErrors: ee,
		setFieldError: P,
		setFieldTouched: F,
		setFieldValue: ne,
		setStatus: R,
		setSubmitting: oe,
		setTouched: N,
		setValues: te,
		setFormikState: L,
		submitForm: z
	}, le = Op(function() {
		return u(x.values, ce);
	}), ue = Op(function(e) {
		e && e.preventDefault && cp(e.preventDefault) && e.preventDefault(), e && e.stopPropagation && cp(e.stopPropagation) && e.stopPropagation(), k();
	}), de = (0, B.useCallback)(function(e) {
		return {
			value: X(x.values, e),
			error: X(x.errors, e),
			touched: !!X(x.touched, e),
			initialValue: X(p.current, e),
			initialTouched: !!X(h.current, e),
			initialError: X(m.current, e)
		};
	}, [
		x.errors,
		x.touched,
		x.values
	]), fe = (0, B.useCallback)(function(e) {
		return {
			setValue: function(t, n) {
				return ne(e, t, n);
			},
			setTouched: function(t, n) {
				return F(e, t, n);
			},
			setError: function(t) {
				return P(e, t);
			}
		};
	}, [
		ne,
		F,
		P
	]), pe = (0, B.useCallback)(function(e) {
		var t = lp(e), n = t ? e.name : e, r = X(x.values, n), i = {
			name: n,
			value: r,
			onChange: ie,
			onBlur: I
		};
		if (t) {
			var a = e.type, o = e.value, s = e.as, c = e.multiple;
			a === "checkbox" ? o === void 0 ? i.checked = !!r : (i.checked = !!(Array.isArray(r) && ~r.indexOf(o)), i.value = o) : a === "radio" ? (i.checked = r === o, i.value = o) : s === "select" && c && (i.value = i.value || [], i.multiple = !0);
		}
		return i;
	}, [
		I,
		ie,
		x.values
	]), me = (0, B.useMemo)(function() {
		return !(0, Af.default)(p.current, x.values);
	}, [p.current, x.values]), he = (0, B.useMemo)(function() {
		return s === void 0 || me ? x.errors && Object.keys(x.errors).length === 0 : s !== !1 && cp(s) ? s(f) : s;
	}, [
		s,
		me,
		x.errors,
		f
	]);
	return Y({}, x, {
		initialValues: p.current,
		initialErrors: m.current,
		initialTouched: h.current,
		initialStatus: g.current,
		handleBlur: I,
		handleChange: ie,
		handleReset: ue,
		handleSubmit: se,
		resetForm: k,
		setErrors: ee,
		setFormikState: L,
		setFieldTouched: F,
		setFieldValue: ne,
		setFieldError: P,
		setStatus: R,
		setSubmitting: oe,
		setTouched: N,
		setValues: te,
		submitForm: z,
		validateForm: O,
		validateField: A,
		isValid: he,
		dirty: me,
		unregisterField: M,
		registerField: j,
		getFieldProps: pe,
		getFieldMeta: de,
		getFieldHelpers: fe,
		validateOnBlur: i,
		validateOnChange: n,
		validateOnMount: o
	});
}
function bp(e) {
	var t = yp(e), n = e.component, r = e.children, i = e.render, a = e.innerRef;
	return (0, B.useImperativeHandle)(a, function() {
		return t;
	}), (0, B.createElement)(ip, { value: t }, n ? (0, B.createElement)(n, t) : i ? i(t) : r ? cp(r) ? r(t) : fp(r) ? null : B.Children.only(r) : null);
}
function xp(e) {
	var t = {};
	if (e.inner) {
		if (e.inner.length === 0) return mp(t, e.path, e.message);
		for (var n = e.inner, r = Array.isArray(n), i = 0, n = r ? n : n[Symbol.iterator]();;) {
			var a;
			if (r) {
				if (i >= n.length) break;
				a = n[i++];
			} else {
				if (i = n.next(), i.done) break;
				a = i.value;
			}
			var o = a;
			X(t, o.path) || (t = mp(t, o.path, o.message));
		}
	}
	return t;
}
function Sp(e, t, n, r) {
	n === void 0 && (n = !1);
	var i = Cp(e);
	return t[n ? "validateSync" : "validate"](i, {
		abortEarly: !1,
		context: r || i
	});
}
function Cp(e) {
	var t = Array.isArray(e) ? [] : {};
	for (var n in e) if (Object.prototype.hasOwnProperty.call(e, n)) {
		var r = String(n);
		t[r] = Array.isArray(e[r]) === !0 ? e[r].map(function(e) {
			return Array.isArray(e) === !0 || Ec(e) ? Cp(e) : e === "" ? void 0 : e;
		}) : Ec(e[r]) ? Cp(e[r]) : e[r] === "" ? void 0 : e[r];
	}
	return t;
}
function wp(e, t, n) {
	var r = e.slice();
	return t.forEach(function(t, i) {
		r[i] === void 0 ? r[i] = n.clone !== !1 && n.isMergeableObject(t) ? tc(Array.isArray(t) ? [] : {}, t, n) : t : n.isMergeableObject(t) ? r[i] = tc(e[i], t, n) : e.indexOf(t) === -1 && r.push(t);
	}), r;
}
function Tp(e) {
	return Array.from(e).filter(function(e) {
		return e.selected;
	}).map(function(e) {
		return e.value;
	});
}
function Ep(e, t, n) {
	if (typeof e == "boolean") return !!t;
	var r = [], i = !1, a = -1;
	if (Array.isArray(e)) r = e, a = e.indexOf(n), i = a >= 0;
	else if (!n || n == "true" || n == "false") return !!t;
	return t && n && !i ? r.concat(n) : i ? r.slice(0, a).concat(r.slice(a + 1)) : r;
}
var Dp = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0 ? B.useLayoutEffect : B.useEffect;
function Op(e) {
	var t = (0, B.useRef)(e);
	return Dp(function() {
		t.current = e;
	}), (0, B.useCallback)(function() {
		var e = [...arguments];
		return t.current.apply(void 0, e);
	}, []);
}
function kp(e) {
	var t = op(), n = t.getFieldProps, r = t.getFieldMeta, i = t.getFieldHelpers, a = t.registerField, o = t.unregisterField, s = lp(e) ? e : { name: e }, c = s.name, l = s.validate;
	(0, B.useEffect)(function() {
		return c && a(c, { validate: l }), function() {
			c && o(c);
		};
	}, [
		a,
		o,
		c,
		l
	]);
	var u = (0, B.useMemo)(function() {
		return i(c);
	}, [i, c]);
	return [
		n(s),
		r(c),
		u
	];
}
var Ap = /*#__PURE__*/ (0, B.forwardRef)(function(e, t) {
	var n = e.action, r = tp(e, ["action"]), i = n ?? "#", a = op(), o = a.handleReset, s = a.handleSubmit;
	return (0, B.createElement)("form", Y({
		onSubmit: s,
		ref: t,
		onReset: o,
		action: i
	}, r));
});
Ap.displayName = "Form";
function jp(e) {
	var t = function(t) {
		return (0, B.createElement)(ap, null, function(n) {
			return (0, B.createElement)(e, Y({}, t, { formik: n }));
		});
	}, n = e.displayName || e.name || e.constructor && e.constructor.name || "Component";
	return t.WrappedComponent = e, t.displayName = "FormikConnect(" + n + ")", (0, $f.default)(t, e);
}
var Mp = function(e, t, n) {
	var r = Ip(e), i = r[t];
	return r.splice(t, 1), r.splice(n, 0, i), r;
}, Np = function(e, t, n) {
	var r = Ip(e), i = r[t];
	return r[t] = r[n], r[n] = i, r;
}, Pp = function(e, t, n) {
	var r = Ip(e);
	return r.splice(t, 0, n), r;
}, Fp = function(e, t, n) {
	var r = Ip(e);
	return r[t] = n, r;
}, Ip = function(e) {
	if (!e) return [];
	if (Array.isArray(e)) return [].concat(e);
	var t = Object.keys(e).map(function(e) {
		return parseInt(e);
	}).reduce(function(e, t) {
		return t > e ? t : e;
	}, 0);
	return Array.from(Y({}, e, { length: t + 1 }));
}, Lp = function(e, t) {
	var n = typeof e == "function" ? e : t;
	return function(e) {
		return Array.isArray(e) || lp(e) ? n(Ip(e)) : e;
	};
}, Rp = /*#__PURE__*/ function(e) {
	ep(t, e);
	function t(t) {
		var n = e.call(this, t) || this;
		return n.updateArrayField = function(e, t, r) {
			var i = n.props, a = i.name;
			(0, i.formik.setFormikState)(function(n) {
				var i = Lp(r, e), o = Lp(t, e), s = mp(n.values, a, e(X(n.values, a))), c = r ? i(X(n.errors, a)) : void 0, l = t ? o(X(n.touched, a)) : void 0;
				return sp(c) && (c = void 0), sp(l) && (l = void 0), Y({}, n, {
					values: s,
					errors: r ? mp(n.errors, a, c) : n.errors,
					touched: t ? mp(n.touched, a, l) : n.touched
				});
			});
		}, n.push = function(e) {
			return n.updateArrayField(function(t) {
				return [].concat(Ip(t), [kf(e)]);
			}, !1, !1);
		}, n.handlePush = function(e) {
			return function() {
				return n.push(e);
			};
		}, n.swap = function(e, t) {
			return n.updateArrayField(function(n) {
				return Np(n, e, t);
			}, !0, !0);
		}, n.handleSwap = function(e, t) {
			return function() {
				return n.swap(e, t);
			};
		}, n.move = function(e, t) {
			return n.updateArrayField(function(n) {
				return Mp(n, e, t);
			}, !0, !0);
		}, n.handleMove = function(e, t) {
			return function() {
				return n.move(e, t);
			};
		}, n.insert = function(e, t) {
			return n.updateArrayField(function(n) {
				return Pp(n, e, t);
			}, function(t) {
				return Pp(t, e, null);
			}, function(t) {
				return Pp(t, e, null);
			});
		}, n.handleInsert = function(e, t) {
			return function() {
				return n.insert(e, t);
			};
		}, n.replace = function(e, t) {
			return n.updateArrayField(function(n) {
				return Fp(n, e, t);
			}, !1, !1);
		}, n.handleReplace = function(e, t) {
			return function() {
				return n.replace(e, t);
			};
		}, n.unshift = function(e) {
			var t = -1;
			return n.updateArrayField(function(n) {
				var r = n ? [e].concat(n) : [e];
				return t = r.length, r;
			}, function(e) {
				return e ? [null].concat(e) : [null];
			}, function(e) {
				return e ? [null].concat(e) : [null];
			}), t;
		}, n.handleUnshift = function(e) {
			return function() {
				return n.unshift(e);
			};
		}, n.handleRemove = function(e) {
			return function() {
				return n.remove(e);
			};
		}, n.handlePop = function() {
			return function() {
				return n.pop();
			};
		}, n.remove = n.remove.bind(np(n)), n.pop = n.pop.bind(np(n)), n;
	}
	var n = t.prototype;
	return n.componentDidUpdate = function(e) {
		this.props.validateOnChange && this.props.formik.validateOnChange && !(0, Af.default)(X(e.formik.values, e.name), X(this.props.formik.values, this.props.name)) && this.props.formik.validateForm(this.props.formik.values);
	}, n.remove = function(e) {
		var t;
		return this.updateArrayField(function(n) {
			var r = n ? Ip(n) : [];
			return t ||= r[e], cp(r.splice) && r.splice(e, 1), cp(r.every) && r.every(function(e) {
				return e === void 0;
			}) ? [] : r;
		}, !0, !0), t;
	}, n.pop = function() {
		var e;
		return this.updateArrayField(function(t) {
			var n = t.slice();
			return e ||= n && n.pop && n.pop(), n;
		}, !0, !0), e;
	}, n.render = function() {
		var e = {
			push: this.push,
			pop: this.pop,
			swap: this.swap,
			move: this.move,
			insert: this.insert,
			replace: this.replace,
			unshift: this.unshift,
			remove: this.remove,
			handlePush: this.handlePush,
			handlePop: this.handlePop,
			handleSwap: this.handleSwap,
			handleMove: this.handleMove,
			handleInsert: this.handleInsert,
			handleReplace: this.handleReplace,
			handleUnshift: this.handleUnshift,
			handleRemove: this.handleRemove
		}, t = this.props, n = t.component, r = t.render, i = t.children, a = t.name, o = tp(t.formik, ["validate", "validationSchema"]), s = Y({}, e, {
			form: o,
			name: a
		});
		return n ? (0, B.createElement)(n, s) : r ? r(s) : i ? typeof i == "function" ? i(s) : fp(i) ? null : B.Children.only(i) : null;
	}, t;
}(B.Component);
Rp.defaultProps = { validateOnChange: !0 };
var zp = /*#__PURE__*/ jp(Rp);
// ../../../node_modules/@dnd-kit/utilities/dist/utilities.esm.js
function Bp() {
	var e = [...arguments];
	return (0, B.useMemo)(() => (t) => {
		e.forEach((e) => e(t));
	}, e);
}
var Vp = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0;
function Hp(e) {
	let t = Object.prototype.toString.call(e);
	return t === "[object Window]" || t === "[object global]";
}
function Up(e) {
	return "nodeType" in e;
}
function Wp(e) {
	return e ? Hp(e) ? e : Up(e) ? e.ownerDocument?.defaultView ?? window : window : window;
}
function Gp(e) {
	let { Document: t } = Wp(e);
	return e instanceof t;
}
function Kp(e) {
	return !Hp(e) && e instanceof Wp(e).HTMLElement;
}
function qp(e) {
	return e instanceof Wp(e).SVGElement;
}
function Jp(e) {
	return e ? Hp(e) ? e.document : Up(e) ? Gp(e) ? e : Kp(e) || qp(e) ? e.ownerDocument : document : document : document;
}
var Yp = Vp ? B.useLayoutEffect : B.useEffect;
function Xp(e) {
	let t = (0, B.useRef)(e);
	return Yp(() => {
		t.current = e;
	}), (0, B.useCallback)(function() {
		var e = [...arguments];
		return t.current == null ? void 0 : t.current(...e);
	}, []);
}
function Zp() {
	let e = (0, B.useRef)(null);
	return [(0, B.useCallback)((t, n) => {
		e.current = setInterval(t, n);
	}, []), (0, B.useCallback)(() => {
		e.current !== null && (clearInterval(e.current), e.current = null);
	}, [])];
}
function Qp(e, t) {
	t === void 0 && (t = [e]);
	let n = (0, B.useRef)(e);
	return Yp(() => {
		n.current !== e && (n.current = e);
	}, t), n;
}
function $p(e, t) {
	let n = (0, B.useRef)();
	return (0, B.useMemo)(() => {
		let t = e(n.current);
		return n.current = t, t;
	}, [...t]);
}
function em(e) {
	let t = Xp(e), n = (0, B.useRef)(null);
	return [n, (0, B.useCallback)((e) => {
		e !== n.current && t?.(e, n.current), n.current = e;
	}, [])];
}
function tm(e) {
	let t = (0, B.useRef)();
	return (0, B.useEffect)(() => {
		t.current = e;
	}, [e]), t.current;
}
var nm = {};
function rm(e, t) {
	return (0, B.useMemo)(() => {
		if (t) return t;
		let n = nm[e] == null ? 0 : nm[e] + 1;
		return nm[e] = n, e + "-" + n;
	}, [e, t]);
}
function im(e) {
	return function(t) {
		return [...arguments].slice(1).reduce((t, n) => {
			let r = Object.entries(n);
			for (let [n, i] of r) {
				let r = t[n];
				r != null && (t[n] = r + e * i);
			}
			return t;
		}, { ...t });
	};
}
var am = /*#__PURE__*/ im(1), om = /*#__PURE__*/ im(-1);
function sm(e) {
	return "clientX" in e && "clientY" in e;
}
function cm(e) {
	if (!e) return !1;
	let { KeyboardEvent: t } = Wp(e.target);
	return t && e instanceof t;
}
function lm(e) {
	if (!e) return !1;
	let { TouchEvent: t } = Wp(e.target);
	return t && e instanceof t;
}
function um(e) {
	if (lm(e)) {
		if (e.touches && e.touches.length) {
			let { clientX: t, clientY: n } = e.touches[0];
			return {
				x: t,
				y: n
			};
		}
		if (e.changedTouches && e.changedTouches.length) {
			let { clientX: t, clientY: n } = e.changedTouches[0];
			return {
				x: t,
				y: n
			};
		}
	}
	return sm(e) ? {
		x: e.clientX,
		y: e.clientY
	} : null;
}
var dm = /*#__PURE__*/ Object.freeze({
	Translate: { toString(e) {
		if (!e) return;
		let { x: t, y: n } = e;
		return "translate3d(" + (t ? Math.round(t) : 0) + "px, " + (n ? Math.round(n) : 0) + "px, 0)";
	} },
	Scale: { toString(e) {
		if (!e) return;
		let { scaleX: t, scaleY: n } = e;
		return "scaleX(" + t + ") scaleY(" + n + ")";
	} },
	Transform: { toString(e) {
		if (e) return [dm.Translate.toString(e), dm.Scale.toString(e)].join(" ");
	} },
	Transition: { toString(e) {
		let { property: t, duration: n, easing: r } = e;
		return t + " " + n + "ms " + r;
	} }
}), fm = "a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";
function pm(e) {
	return e.matches(fm) ? e : e.querySelector(fm);
}
// ../../../node_modules/@dnd-kit/accessibility/dist/accessibility.esm.js
var mm = { display: "none" };
function hm(e) {
	let { id: t, value: n } = e;
	return B.createElement("div", {
		id: t,
		style: mm
	}, n);
}
function gm(e) {
	let { id: t, announcement: n, ariaLiveType: r = "assertive" } = e;
	return B.createElement("div", {
		id: t,
		style: {
			position: "fixed",
			top: 0,
			left: 0,
			width: 1,
			height: 1,
			margin: -1,
			border: 0,
			padding: 0,
			overflow: "hidden",
			clip: "rect(0 0 0 0)",
			clipPath: "inset(100%)",
			whiteSpace: "nowrap"
		},
		role: "status",
		"aria-live": r,
		"aria-atomic": !0
	}, n);
}
function _m() {
	let [e, t] = (0, B.useState)("");
	return {
		announce: (0, B.useCallback)((e) => {
			e != null && t(e);
		}, []),
		announcement: e
	};
}
// ../../../node_modules/@dnd-kit/core/dist/core.esm.js
var vm = /*#__PURE__*/ (0, B.createContext)(null);
function ym(e) {
	let t = (0, B.useContext)(vm);
	(0, B.useEffect)(() => {
		if (!t) throw Error("useDndMonitor must be used within a children of <DndContext>");
		return t(e);
	}, [e, t]);
}
function bm() {
	let [e] = (0, B.useState)(() => /* @__PURE__ */ new Set()), t = (0, B.useCallback)((t) => (e.add(t), () => e.delete(t)), [e]);
	return [(0, B.useCallback)((t) => {
		let { type: n, event: r } = t;
		e.forEach((e) => e[n]?.call(e, r));
	}, [e]), t];
}
var xm = { draggable: "\n    To pick up a draggable item, press the space bar.\n    While dragging, use the arrow keys to move the item.\n    Press space again to drop the item in its new position, or press escape to cancel.\n  " }, Sm = {
	onDragStart(e) {
		let { active: t } = e;
		return "Picked up draggable item " + t.id + ".";
	},
	onDragOver(e) {
		let { active: t, over: n } = e;
		return n ? "Draggable item " + t.id + " was moved over droppable area " + n.id + "." : "Draggable item " + t.id + " is no longer over a droppable area.";
	},
	onDragEnd(e) {
		let { active: t, over: n } = e;
		return n ? "Draggable item " + t.id + " was dropped over droppable area " + n.id : "Draggable item " + t.id + " was dropped.";
	},
	onDragCancel(e) {
		let { active: t } = e;
		return "Dragging was cancelled. Draggable item " + t.id + " was dropped.";
	}
};
function Cm(e) {
	let { announcements: t = Sm, container: n, hiddenTextDescribedById: r, screenReaderInstructions: i = xm } = e, { announce: a, announcement: o } = _m(), s = rm("DndLiveRegion"), [c, l] = (0, B.useState)(!1);
	if ((0, B.useEffect)(() => {
		l(!0);
	}, []), ym((0, B.useMemo)(() => ({
		onDragStart(e) {
			let { active: n } = e;
			a(t.onDragStart({ active: n }));
		},
		onDragMove(e) {
			let { active: n, over: r } = e;
			t.onDragMove && a(t.onDragMove({
				active: n,
				over: r
			}));
		},
		onDragOver(e) {
			let { active: n, over: r } = e;
			a(t.onDragOver({
				active: n,
				over: r
			}));
		},
		onDragEnd(e) {
			let { active: n, over: r } = e;
			a(t.onDragEnd({
				active: n,
				over: r
			}));
		},
		onDragCancel(e) {
			let { active: n, over: r } = e;
			a(t.onDragCancel({
				active: n,
				over: r
			}));
		}
	}), [a, t])), !c) return null;
	let u = B.createElement(B.Fragment, null, B.createElement(hm, {
		id: r,
		value: i.draggable
	}), B.createElement(gm, {
		id: s,
		announcement: o
	}));
	return n ? (0, Os.createPortal)(u, n) : u;
}
var wm;
(function(e) {
	e.DragStart = "dragStart", e.DragMove = "dragMove", e.DragEnd = "dragEnd", e.DragCancel = "dragCancel", e.DragOver = "dragOver", e.RegisterDroppable = "registerDroppable", e.SetDroppableDisabled = "setDroppableDisabled", e.UnregisterDroppable = "unregisterDroppable";
})(wm ||= {});
function Tm() {}
function Em(e, t) {
	return (0, B.useMemo)(() => ({
		sensor: e,
		options: t ?? {}
	}), [e, t]);
}
function Dm() {
	var e = [...arguments];
	return (0, B.useMemo)(() => [...e].filter((e) => e != null), [...e]);
}
var Om = /*#__PURE__*/ Object.freeze({
	x: 0,
	y: 0
});
function km(e, t) {
	return Math.sqrt((e.x - t.x) ** 2 + (e.y - t.y) ** 2);
}
function Am(e, t) {
	let n = um(e);
	if (!n) return "0 0";
	let r = {
		x: (n.x - t.left) / t.width * 100,
		y: (n.y - t.top) / t.height * 100
	};
	return r.x + "% " + r.y + "%";
}
function jm(e, t) {
	let { data: { value: n } } = e, { data: { value: r } } = t;
	return n - r;
}
function Mm(e, t) {
	let { data: { value: n } } = e, { data: { value: r } } = t;
	return r - n;
}
function Nm(e) {
	let { left: t, top: n, height: r, width: i } = e;
	return [
		{
			x: t,
			y: n
		},
		{
			x: t + i,
			y: n
		},
		{
			x: t,
			y: n + r
		},
		{
			x: t + i,
			y: n + r
		}
	];
}
function Pm(e, t) {
	if (!e || e.length === 0) return null;
	let [n] = e;
	return t ? n[t] : n;
}
var Fm = (e) => {
	let { collisionRect: t, droppableRects: n, droppableContainers: r } = e, i = Nm(t), a = [];
	for (let e of r) {
		let { id: t } = e, r = n.get(t);
		if (r) {
			let n = Nm(r), o = i.reduce((e, t, r) => e + km(n[r], t), 0), s = Number((o / 4).toFixed(4));
			a.push({
				id: t,
				data: {
					droppableContainer: e,
					value: s
				}
			});
		}
	}
	return a.sort(jm);
};
function Im(e, t) {
	let n = Math.max(t.top, e.top), r = Math.max(t.left, e.left), i = Math.min(t.left + t.width, e.left + e.width), a = Math.min(t.top + t.height, e.top + e.height), o = i - r, s = a - n;
	if (r < i && n < a) {
		let n = t.width * t.height, r = e.width * e.height, i = o * s, a = i / (n + r - i);
		return Number(a.toFixed(4));
	}
	return 0;
}
var Lm = (e) => {
	let { collisionRect: t, droppableRects: n, droppableContainers: r } = e, i = [];
	for (let e of r) {
		let { id: r } = e, a = n.get(r);
		if (a) {
			let n = Im(a, t);
			n > 0 && i.push({
				id: r,
				data: {
					droppableContainer: e,
					value: n
				}
			});
		}
	}
	return i.sort(Mm);
};
function Rm(e, t, n) {
	return {
		...e,
		scaleX: t && n ? t.width / n.width : 1,
		scaleY: t && n ? t.height / n.height : 1
	};
}
function zm(e, t) {
	return e && t ? {
		x: e.left - t.left,
		y: e.top - t.top
	} : Om;
}
function Bm(e) {
	return function(t) {
		return [...arguments].slice(1).reduce((t, n) => ({
			...t,
			top: t.top + e * n.y,
			bottom: t.bottom + e * n.y,
			left: t.left + e * n.x,
			right: t.right + e * n.x
		}), { ...t });
	};
}
var Vm = /*#__PURE__*/ Bm(1);
function Hm(e) {
	if (e.startsWith("matrix3d(")) {
		let t = e.slice(9, -1).split(/, /);
		return {
			x: +t[12],
			y: +t[13],
			scaleX: +t[0],
			scaleY: +t[5]
		};
	}
	if (e.startsWith("matrix(")) {
		let t = e.slice(7, -1).split(/, /);
		return {
			x: +t[4],
			y: +t[5],
			scaleX: +t[0],
			scaleY: +t[3]
		};
	}
	return null;
}
function Um(e, t, n) {
	let r = Hm(t);
	if (!r) return e;
	let { scaleX: i, scaleY: a, x: o, y: s } = r, c = e.left - o - (1 - i) * parseFloat(n), l = e.top - s - (1 - a) * parseFloat(n.slice(n.indexOf(" ") + 1)), u = i ? e.width / i : e.width, d = a ? e.height / a : e.height;
	return {
		width: u,
		height: d,
		top: l,
		right: c + u,
		bottom: l + d,
		left: c
	};
}
var Wm = { ignoreTransform: !1 };
function Gm(e, t) {
	t === void 0 && (t = Wm);
	let n = e.getBoundingClientRect();
	if (t.ignoreTransform) {
		let { transform: t, transformOrigin: r } = Wp(e).getComputedStyle(e);
		t && (n = Um(n, t, r));
	}
	let { top: r, left: i, width: a, height: o, bottom: s, right: c } = n;
	return {
		top: r,
		left: i,
		width: a,
		height: o,
		bottom: s,
		right: c
	};
}
function Km(e) {
	return Gm(e, { ignoreTransform: !0 });
}
function qm(e) {
	let t = e.innerWidth, n = e.innerHeight;
	return {
		top: 0,
		left: 0,
		right: t,
		bottom: n,
		width: t,
		height: n
	};
}
function Jm(e, t) {
	return t === void 0 && (t = Wp(e).getComputedStyle(e)), t.position === "fixed";
}
function Ym(e, t) {
	t === void 0 && (t = Wp(e).getComputedStyle(e));
	let n = /(auto|scroll|overlay)/;
	return [
		"overflow",
		"overflowX",
		"overflowY"
	].some((e) => {
		let r = t[e];
		return typeof r == "string" && n.test(r);
	});
}
function Xm(e, t) {
	let n = [];
	function r(i) {
		if (t != null && n.length >= t || !i) return n;
		if (Gp(i) && i.scrollingElement != null && !n.includes(i.scrollingElement)) return n.push(i.scrollingElement), n;
		if (!Kp(i) || qp(i) || n.includes(i)) return n;
		let a = Wp(e).getComputedStyle(i);
		return i !== e && Ym(i, a) && n.push(i), Jm(i, a) ? n : r(i.parentNode);
	}
	return e ? r(e) : n;
}
function Zm(e) {
	let [t] = Xm(e, 1);
	return t ?? null;
}
function Qm(e) {
	return !Vp || !e ? null : Hp(e) ? e : Up(e) ? Gp(e) || e === Jp(e).scrollingElement ? window : Kp(e) ? e : null : null;
}
function $m(e) {
	return Hp(e) ? e.scrollX : e.scrollLeft;
}
function eh(e) {
	return Hp(e) ? e.scrollY : e.scrollTop;
}
function th(e) {
	return {
		x: $m(e),
		y: eh(e)
	};
}
var nh;
(function(e) {
	e[e.Forward = 1] = "Forward", e[e.Backward = -1] = "Backward";
})(nh ||= {});
function rh(e) {
	return !Vp || !e ? !1 : e === document.scrollingElement;
}
function ih(e) {
	let t = {
		x: 0,
		y: 0
	}, n = rh(e) ? {
		height: window.innerHeight,
		width: window.innerWidth
	} : {
		height: e.clientHeight,
		width: e.clientWidth
	}, r = {
		x: e.scrollWidth - n.width,
		y: e.scrollHeight - n.height
	};
	return {
		isTop: e.scrollTop <= t.y,
		isLeft: e.scrollLeft <= t.x,
		isBottom: e.scrollTop >= r.y,
		isRight: e.scrollLeft >= r.x,
		maxScroll: r,
		minScroll: t
	};
}
var ah = {
	x: .2,
	y: .2
};
function oh(e, t, n, r, i) {
	let { top: a, left: o, right: s, bottom: c } = n;
	r === void 0 && (r = 10), i === void 0 && (i = ah);
	let { isTop: l, isBottom: u, isLeft: d, isRight: f } = ih(e), p = {
		x: 0,
		y: 0
	}, m = {
		x: 0,
		y: 0
	}, h = {
		height: t.height * i.y,
		width: t.width * i.x
	};
	return !l && a <= t.top + h.height ? (p.y = nh.Backward, m.y = r * Math.abs((t.top + h.height - a) / h.height)) : !u && c >= t.bottom - h.height && (p.y = nh.Forward, m.y = r * Math.abs((t.bottom - h.height - c) / h.height)), !f && s >= t.right - h.width ? (p.x = nh.Forward, m.x = r * Math.abs((t.right - h.width - s) / h.width)) : !d && o <= t.left + h.width && (p.x = nh.Backward, m.x = r * Math.abs((t.left + h.width - o) / h.width)), {
		direction: p,
		speed: m
	};
}
function sh(e) {
	if (e === document.scrollingElement) {
		let { innerWidth: e, innerHeight: t } = window;
		return {
			top: 0,
			left: 0,
			right: e,
			bottom: t,
			width: e,
			height: t
		};
	}
	let { top: t, left: n, right: r, bottom: i } = e.getBoundingClientRect();
	return {
		top: t,
		left: n,
		right: r,
		bottom: i,
		width: e.clientWidth,
		height: e.clientHeight
	};
}
function ch(e) {
	return e.reduce((e, t) => am(e, th(t)), Om);
}
function lh(e) {
	return e.reduce((e, t) => e + $m(t), 0);
}
function uh(e) {
	return e.reduce((e, t) => e + eh(t), 0);
}
function dh(e, t) {
	if (t === void 0 && (t = Gm), !e) return;
	let { top: n, left: r, bottom: i, right: a } = t(e);
	Zm(e) && (i <= 0 || a <= 0 || n >= window.innerHeight || r >= window.innerWidth) && e.scrollIntoView({
		block: "center",
		inline: "center"
	});
}
var fh = [[
	"x",
	["left", "right"],
	lh
], [
	"y",
	["top", "bottom"],
	uh
]], ph = class {
	constructor(e, t) {
		this.rect = void 0, this.width = void 0, this.height = void 0, this.top = void 0, this.bottom = void 0, this.right = void 0, this.left = void 0;
		let n = Xm(t), r = ch(n);
		this.rect = { ...e }, this.width = e.width, this.height = e.height;
		for (let [e, t, i] of fh) for (let a of t) Object.defineProperty(this, a, {
			get: () => {
				let t = i(n), o = r[e] - t;
				return this.rect[a] + o;
			},
			enumerable: !0
		});
		Object.defineProperty(this, "rect", { enumerable: !1 });
	}
}, mh = class {
	constructor(e) {
		this.target = void 0, this.listeners = [], this.removeAll = () => {
			this.listeners.forEach((e) => this.target?.removeEventListener(...e));
		}, this.target = e;
	}
	add(e, t, n) {
		var r;
		(r = this.target) == null || r.addEventListener(e, t, n), this.listeners.push([
			e,
			t,
			n
		]);
	}
};
function hh(e) {
	let { EventTarget: t } = Wp(e);
	return e instanceof t ? e : Jp(e);
}
function gh(e, t) {
	let n = Math.abs(e.x), r = Math.abs(e.y);
	return typeof t == "number" ? Math.sqrt(n ** 2 + r ** 2) > t : "x" in t && "y" in t ? n > t.x && r > t.y : "x" in t ? n > t.x : "y" in t && r > t.y;
}
var _h;
(function(e) {
	e.Click = "click", e.DragStart = "dragstart", e.Keydown = "keydown", e.ContextMenu = "contextmenu", e.Resize = "resize", e.SelectionChange = "selectionchange", e.VisibilityChange = "visibilitychange";
})(_h ||= {});
function vh(e) {
	e.preventDefault();
}
function yh(e) {
	e.stopPropagation();
}
var Z;
(function(e) {
	e.Space = "Space", e.Down = "ArrowDown", e.Right = "ArrowRight", e.Left = "ArrowLeft", e.Up = "ArrowUp", e.Esc = "Escape", e.Enter = "Enter", e.Tab = "Tab";
})(Z ||= {});
var bh = {
	start: [Z.Space, Z.Enter],
	cancel: [Z.Esc],
	end: [
		Z.Space,
		Z.Enter,
		Z.Tab
	]
}, xh = (e, t) => {
	let { currentCoordinates: n } = t;
	switch (e.code) {
		case Z.Right: return {
			...n,
			x: n.x + 25
		};
		case Z.Left: return {
			...n,
			x: n.x - 25
		};
		case Z.Down: return {
			...n,
			y: n.y + 25
		};
		case Z.Up: return {
			...n,
			y: n.y - 25
		};
	}
}, Sh = class {
	constructor(e) {
		this.props = void 0, this.autoScrollEnabled = !1, this.referenceCoordinates = void 0, this.listeners = void 0, this.windowListeners = void 0, this.props = e;
		let { event: { target: t } } = e;
		this.props = e, this.listeners = new mh(Jp(t)), this.windowListeners = new mh(Wp(t)), this.handleKeyDown = this.handleKeyDown.bind(this), this.handleCancel = this.handleCancel.bind(this), this.attach();
	}
	attach() {
		this.handleStart(), this.windowListeners.add(_h.Resize, this.handleCancel), this.windowListeners.add(_h.VisibilityChange, this.handleCancel), setTimeout(() => this.listeners.add(_h.Keydown, this.handleKeyDown));
	}
	handleStart() {
		let { activeNode: e, onStart: t } = this.props, n = e.node.current;
		n && dh(n), t(Om);
	}
	handleKeyDown(e) {
		if (cm(e)) {
			let { active: t, context: n, options: r } = this.props, { keyboardCodes: i = bh, coordinateGetter: a = xh, scrollBehavior: o = "smooth" } = r, { code: s } = e;
			if (i.end.includes(s)) {
				this.handleEnd(e);
				return;
			}
			if (i.cancel.includes(s)) {
				this.handleCancel(e);
				return;
			}
			let { collisionRect: c } = n.current, l = c ? {
				x: c.left,
				y: c.top
			} : Om;
			this.referenceCoordinates ||= l;
			let u = a(e, {
				active: t,
				context: n.current,
				currentCoordinates: l
			});
			if (u) {
				let t = om(u, l), r = {
					x: 0,
					y: 0
				}, { scrollableAncestors: i } = n.current;
				for (let n of i) {
					let i = e.code, { isTop: a, isRight: s, isLeft: c, isBottom: l, maxScroll: d, minScroll: f } = ih(n), p = sh(n), m = {
						x: Math.min(i === Z.Right ? p.right - p.width / 2 : p.right, Math.max(i === Z.Right ? p.left : p.left + p.width / 2, u.x)),
						y: Math.min(i === Z.Down ? p.bottom - p.height / 2 : p.bottom, Math.max(i === Z.Down ? p.top : p.top + p.height / 2, u.y))
					}, h = i === Z.Right && !s || i === Z.Left && !c, g = i === Z.Down && !l || i === Z.Up && !a;
					if (h && m.x !== u.x) {
						let e = n.scrollLeft + t.x, a = i === Z.Right && e <= d.x || i === Z.Left && e >= f.x;
						if (a && !t.y) {
							n.scrollTo({
								left: e,
								behavior: o
							});
							return;
						}
						r.x = a ? n.scrollLeft - e : i === Z.Right ? n.scrollLeft - d.x : n.scrollLeft - f.x, r.x && n.scrollBy({
							left: -r.x,
							behavior: o
						});
						break;
					}
					if (g && m.y !== u.y) {
						let e = n.scrollTop + t.y, a = i === Z.Down && e <= d.y || i === Z.Up && e >= f.y;
						if (a && !t.x) {
							n.scrollTo({
								top: e,
								behavior: o
							});
							return;
						}
						r.y = a ? n.scrollTop - e : i === Z.Down ? n.scrollTop - d.y : n.scrollTop - f.y, r.y && n.scrollBy({
							top: -r.y,
							behavior: o
						});
						break;
					}
				}
				this.handleMove(e, am(om(u, this.referenceCoordinates), r));
			}
		}
	}
	handleMove(e, t) {
		let { onMove: n } = this.props;
		e.preventDefault(), n(t);
	}
	handleEnd(e) {
		let { onEnd: t } = this.props;
		e.preventDefault(), this.detach(), t();
	}
	handleCancel(e) {
		let { onCancel: t } = this.props;
		e.preventDefault(), this.detach(), t();
	}
	detach() {
		this.listeners.removeAll(), this.windowListeners.removeAll();
	}
};
Sh.activators = [{
	eventName: "onKeyDown",
	handler: (e, t, n) => {
		let { keyboardCodes: r = bh, onActivation: i } = t, { active: a } = n, { code: o } = e.nativeEvent;
		if (r.start.includes(o)) {
			let t = a.activatorNode.current;
			return t && e.target !== t ? !1 : (e.preventDefault(), i?.({ event: e.nativeEvent }), !0);
		}
		return !1;
	}
}];
function Ch(e) {
	return !!(e && "distance" in e);
}
function wh(e) {
	return !!(e && "delay" in e);
}
var Th = class {
	constructor(e, t, n) {
		n === void 0 && (n = hh(e.event.target)), this.props = void 0, this.events = void 0, this.autoScrollEnabled = !0, this.document = void 0, this.activated = !1, this.initialCoordinates = void 0, this.timeoutId = null, this.listeners = void 0, this.documentListeners = void 0, this.windowListeners = void 0, this.props = e, this.events = t;
		let { event: r } = e, { target: i } = r;
		this.props = e, this.events = t, this.document = Jp(i), this.documentListeners = new mh(this.document), this.listeners = new mh(n), this.windowListeners = new mh(Wp(i)), this.initialCoordinates = um(r) ?? Om, this.handleStart = this.handleStart.bind(this), this.handleMove = this.handleMove.bind(this), this.handleEnd = this.handleEnd.bind(this), this.handleCancel = this.handleCancel.bind(this), this.handleKeydown = this.handleKeydown.bind(this), this.removeTextSelection = this.removeTextSelection.bind(this), this.attach();
	}
	attach() {
		let { events: e, props: { options: { activationConstraint: t, bypassActivationConstraint: n } } } = this;
		if (this.listeners.add(e.move.name, this.handleMove, { passive: !1 }), this.listeners.add(e.end.name, this.handleEnd), e.cancel && this.listeners.add(e.cancel.name, this.handleCancel), this.windowListeners.add(_h.Resize, this.handleCancel), this.windowListeners.add(_h.DragStart, vh), this.windowListeners.add(_h.VisibilityChange, this.handleCancel), this.windowListeners.add(_h.ContextMenu, vh), this.documentListeners.add(_h.Keydown, this.handleKeydown), t) {
			if (n != null && n({
				event: this.props.event,
				activeNode: this.props.activeNode,
				options: this.props.options
			})) return this.handleStart();
			if (wh(t)) {
				this.timeoutId = setTimeout(this.handleStart, t.delay), this.handlePending(t);
				return;
			}
			if (Ch(t)) {
				this.handlePending(t);
				return;
			}
		}
		this.handleStart();
	}
	detach() {
		this.listeners.removeAll(), this.windowListeners.removeAll(), setTimeout(this.documentListeners.removeAll, 50), this.timeoutId !== null && (clearTimeout(this.timeoutId), this.timeoutId = null);
	}
	handlePending(e, t) {
		let { active: n, onPending: r } = this.props;
		r(n, e, this.initialCoordinates, t);
	}
	handleStart() {
		let { initialCoordinates: e } = this, { onStart: t } = this.props;
		e && (this.activated = !0, this.documentListeners.add(_h.Click, yh, { capture: !0 }), this.removeTextSelection(), this.documentListeners.add(_h.SelectionChange, this.removeTextSelection), t(e));
	}
	handleMove(e) {
		let { activated: t, initialCoordinates: n, props: r } = this, { onMove: i, options: { activationConstraint: a } } = r;
		if (!n) return;
		let o = um(e) ?? Om, s = om(n, o);
		if (!t && a) {
			if (Ch(a)) {
				if (a.tolerance != null && gh(s, a.tolerance)) return this.handleCancel();
				if (gh(s, a.distance)) return this.handleStart();
			}
			if (wh(a) && gh(s, a.tolerance)) return this.handleCancel();
			this.handlePending(a, s);
		} else e.cancelable && e.preventDefault(), i(o);
	}
	handleEnd() {
		let { onAbort: e, onEnd: t } = this.props;
		this.detach(), this.activated || e(this.props.active), t();
	}
	handleCancel() {
		let { onAbort: e, onCancel: t } = this.props;
		this.detach(), this.activated || e(this.props.active), t();
	}
	handleKeydown(e) {
		e.code === Z.Esc && this.handleCancel();
	}
	removeTextSelection() {
		var e;
		(e = this.document.getSelection()) == null || e.removeAllRanges();
	}
}, Eh = {
	cancel: { name: "pointercancel" },
	move: { name: "pointermove" },
	end: { name: "pointerup" }
}, Dh = class extends Th {
	constructor(e) {
		let { event: t } = e, n = Jp(t.target);
		super(e, Eh, n);
	}
};
Dh.activators = [{
	eventName: "onPointerDown",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t;
		return !n.isPrimary || n.button !== 0 ? !1 : (r?.({ event: n }), !0);
	}
}];
var Oh = {
	move: { name: "mousemove" },
	end: { name: "mouseup" }
}, kh;
(function(e) {
	e[e.RightClick = 2] = "RightClick";
})(kh ||= {});
var Ah = class extends Th {
	constructor(e) {
		super(e, Oh, Jp(e.event.target));
	}
};
Ah.activators = [{
	eventName: "onMouseDown",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t;
		return n.button !== kh.RightClick && (r?.({ event: n }), !0);
	}
}];
var jh = {
	cancel: { name: "touchcancel" },
	move: { name: "touchmove" },
	end: { name: "touchend" }
}, Mh = class extends Th {
	constructor(e) {
		super(e, jh);
	}
	static setup() {
		return window.addEventListener(jh.move.name, e, {
			capture: !1,
			passive: !1
		}), function() {
			window.removeEventListener(jh.move.name, e);
		};
		function e() {}
	}
};
Mh.activators = [{
	eventName: "onTouchStart",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t, { touches: i } = n;
		return i.length > 1 ? !1 : (r?.({ event: n }), !0);
	}
}];
var Nh;
(function(e) {
	e[e.Pointer = 0] = "Pointer", e[e.DraggableRect = 1] = "DraggableRect";
})(Nh ||= {});
var Ph;
(function(e) {
	e[e.TreeOrder = 0] = "TreeOrder", e[e.ReversedTreeOrder = 1] = "ReversedTreeOrder";
})(Ph ||= {});
function Fh(e) {
	let { acceleration: t, activator: n = Nh.Pointer, canScroll: r, draggingRect: i, enabled: a, interval: o = 5, order: s = Ph.TreeOrder, pointerCoordinates: c, scrollableAncestors: l, scrollableAncestorRects: u, delta: d, threshold: f } = e, p = Lh({
		delta: d,
		disabled: !a
	}), [m, h] = Zp(), g = (0, B.useRef)({
		x: 0,
		y: 0
	}), _ = (0, B.useRef)({
		x: 0,
		y: 0
	}), v = (0, B.useMemo)(() => {
		switch (n) {
			case Nh.Pointer: return c ? {
				top: c.y,
				bottom: c.y,
				left: c.x,
				right: c.x
			} : null;
			case Nh.DraggableRect: return i;
		}
	}, [
		n,
		i,
		c
	]), y = (0, B.useRef)(null), b = (0, B.useCallback)(() => {
		let e = y.current;
		if (!e) return;
		let t = g.current.x * _.current.x, n = g.current.y * _.current.y;
		e.scrollBy(t, n);
	}, []), x = (0, B.useMemo)(() => s === Ph.TreeOrder ? [...l].reverse() : l, [s, l]);
	(0, B.useEffect)(() => {
		if (!a || !l.length || !v) h();
		else {
			for (let e of x) {
				if (r?.(e) === !1) continue;
				let n = l.indexOf(e), i = u[n];
				if (!i) continue;
				let { direction: a, speed: s } = oh(e, i, v, t, f);
				for (let e of ["x", "y"]) p[e][a[e]] || (s[e] = 0, a[e] = 0);
				if (s.x > 0 || s.y > 0) {
					h(), y.current = e, m(b, o), g.current = s, _.current = a;
					return;
				}
			}
			g.current = {
				x: 0,
				y: 0
			}, _.current = {
				x: 0,
				y: 0
			}, h();
		}
	}, [
		t,
		b,
		r,
		h,
		a,
		o,
		JSON.stringify(v),
		JSON.stringify(p),
		m,
		l,
		x,
		u,
		JSON.stringify(f)
	]);
}
var Ih = {
	x: {
		[nh.Backward]: !1,
		[nh.Forward]: !1
	},
	y: {
		[nh.Backward]: !1,
		[nh.Forward]: !1
	}
};
function Lh(e) {
	let { delta: t, disabled: n } = e, r = tm(t);
	return $p((e) => {
		if (n || !r || !e) return Ih;
		let i = {
			x: Math.sign(t.x - r.x),
			y: Math.sign(t.y - r.y)
		};
		return {
			x: {
				[nh.Backward]: e.x[nh.Backward] || i.x === -1,
				[nh.Forward]: e.x[nh.Forward] || i.x === 1
			},
			y: {
				[nh.Backward]: e.y[nh.Backward] || i.y === -1,
				[nh.Forward]: e.y[nh.Forward] || i.y === 1
			}
		};
	}, [
		n,
		t,
		r
	]);
}
function Rh(e, t) {
	let n = t == null ? void 0 : e.get(t), r = n ? n.node.current : null;
	return $p((e) => t == null ? null : r ?? e ?? null, [r, t]);
}
function zh(e, t) {
	return (0, B.useMemo)(() => e.reduce((e, n) => {
		let { sensor: r } = n, i = r.activators.map((e) => ({
			eventName: e.eventName,
			handler: t(e.handler, n)
		}));
		return [...e, ...i];
	}, []), [e, t]);
}
var Bh;
(function(e) {
	e[e.Always = 0] = "Always", e[e.BeforeDragging = 1] = "BeforeDragging", e[e.WhileDragging = 2] = "WhileDragging";
})(Bh ||= {});
var Vh;
(function(e) {
	e.Optimized = "optimized";
})(Vh ||= {});
var Hh = /*#__PURE__*/ new Map();
function Uh(e, t) {
	let { dragging: n, dependencies: r, config: i } = t, [a, o] = (0, B.useState)(null), { frequency: s, measure: c, strategy: l } = i, u = (0, B.useRef)(e), d = g(), f = Qp(d), p = (0, B.useCallback)(function(e) {
		e === void 0 && (e = []), f.current || o((t) => t === null ? e : t.concat(e.filter((e) => !t.includes(e))));
	}, [f]), m = (0, B.useRef)(null), h = $p((t) => {
		if (d && !n) return Hh;
		if (!t || t === Hh || u.current !== e || a != null) {
			let t = /* @__PURE__ */ new Map();
			for (let n of e) {
				if (!n) continue;
				if (a && a.length > 0 && !a.includes(n.id) && n.rect.current) {
					t.set(n.id, n.rect.current);
					continue;
				}
				let e = n.node.current, r = e ? new ph(c(e), e) : null;
				n.rect.current = r, r && t.set(n.id, r);
			}
			return t;
		}
		return t;
	}, [
		e,
		a,
		n,
		d,
		c
	]);
	return (0, B.useEffect)(() => {
		u.current = e;
	}, [e]), (0, B.useEffect)(() => {
		d || p();
	}, [n, d]), (0, B.useEffect)(() => {
		a && a.length > 0 && o(null);
	}, [JSON.stringify(a)]), (0, B.useEffect)(() => {
		d || typeof s != "number" || m.current !== null || (m.current = setTimeout(() => {
			p(), m.current = null;
		}, s));
	}, [
		s,
		d,
		p,
		...r
	]), {
		droppableRects: h,
		measureDroppableContainers: p,
		measuringScheduled: a != null
	};
	function g() {
		switch (l) {
			case Bh.Always: return !1;
			case Bh.BeforeDragging: return n;
			default: return !n;
		}
	}
}
function Wh(e, t) {
	return $p((n) => e ? n || (typeof t == "function" ? t(e) : e) : null, [t, e]);
}
function Gh(e, t) {
	return Wh(e, t);
}
function Kh(e) {
	let { callback: t, disabled: n } = e, r = Xp(t), i = (0, B.useMemo)(() => {
		if (n || typeof window > "u" || window.MutationObserver === void 0) return;
		let { MutationObserver: e } = window;
		return new e(r);
	}, [r, n]);
	return (0, B.useEffect)(() => () => i?.disconnect(), [i]), i;
}
function qh(e) {
	let { callback: t, disabled: n } = e, r = Xp(t), i = (0, B.useMemo)(() => {
		if (n || typeof window > "u" || window.ResizeObserver === void 0) return;
		let { ResizeObserver: e } = window;
		return new e(r);
	}, [n]);
	return (0, B.useEffect)(() => () => i?.disconnect(), [i]), i;
}
function Jh(e) {
	return new ph(Gm(e), e);
}
function Yh(e, t, n) {
	t === void 0 && (t = Jh);
	let [r, i] = (0, B.useState)(null);
	function a() {
		i((r) => {
			if (!e) return null;
			if (e.isConnected === !1) return r ?? n ?? null;
			let i = t(e);
			return JSON.stringify(r) === JSON.stringify(i) ? r : i;
		});
	}
	let o = Kh({ callback(t) {
		if (e) for (let n of t) {
			let { type: t, target: r } = n;
			if (t === "childList" && r instanceof HTMLElement && r.contains(e)) {
				a();
				break;
			}
		}
	} }), s = qh({ callback: a });
	return Yp(() => {
		a(), e ? (s?.observe(e), o?.observe(document.body, {
			childList: !0,
			subtree: !0
		})) : (s?.disconnect(), o?.disconnect());
	}, [e]), r;
}
function Xh(e) {
	return zm(e, Wh(e));
}
var Zh = [];
function Qh(e) {
	let t = (0, B.useRef)(e), n = $p((n) => e ? n && n !== Zh && e && t.current && e.parentNode === t.current.parentNode ? n : Xm(e) : Zh, [e]);
	return (0, B.useEffect)(() => {
		t.current = e;
	}, [e]), n;
}
function $h(e) {
	let [t, n] = (0, B.useState)(null), r = (0, B.useRef)(e), i = (0, B.useCallback)((e) => {
		let t = Qm(e.target);
		t && n((e) => e ? (e.set(t, th(t)), new Map(e)) : null);
	}, []);
	return (0, B.useEffect)(() => {
		let t = r.current;
		if (e !== t) {
			a(t);
			let o = e.map((e) => {
				let t = Qm(e);
				return t ? (t.addEventListener("scroll", i, { passive: !0 }), [t, th(t)]) : null;
			}).filter((e) => e != null);
			n(o.length ? new Map(o) : null), r.current = e;
		}
		return () => {
			a(e), a(t);
		};
		function a(e) {
			e.forEach((e) => {
				Qm(e)?.removeEventListener("scroll", i);
			});
		}
	}, [i, e]), (0, B.useMemo)(() => e.length ? t ? Array.from(t.values()).reduce((e, t) => am(e, t), Om) : ch(e) : Om, [e, t]);
}
function eg(e, t) {
	t === void 0 && (t = []);
	let n = (0, B.useRef)(null);
	return (0, B.useEffect)(() => {
		n.current = null;
	}, t), (0, B.useEffect)(() => {
		let t = e !== Om;
		t && !n.current && (n.current = e), !t && n.current && (n.current = null);
	}, [e]), n.current ? om(e, n.current) : Om;
}
function tg(e) {
	(0, B.useEffect)(() => {
		if (!Vp) return;
		let t = e.map((e) => {
			let { sensor: t } = e;
			return t.setup == null ? void 0 : t.setup();
		});
		return () => {
			for (let e of t) e?.();
		};
	}, e.map((e) => {
		let { sensor: t } = e;
		return t;
	}));
}
function ng(e, t) {
	return (0, B.useMemo)(() => e.reduce((e, n) => {
		let { eventName: r, handler: i } = n;
		return e[r] = (e) => {
			i(e, t);
		}, e;
	}, {}), [e, t]);
}
function rg(e) {
	return (0, B.useMemo)(() => e ? qm(e) : null, [e]);
}
var ig = [];
function ag(e, t) {
	t === void 0 && (t = Gm);
	let [n] = e, r = rg(n ? Wp(n) : null), [i, a] = (0, B.useState)(ig);
	function o() {
		a(() => e.length ? e.map((e) => rh(e) ? r : new ph(t(e), e)) : ig);
	}
	let s = qh({ callback: o });
	return Yp(() => {
		s?.disconnect(), o(), e.forEach((e) => s?.observe(e));
	}, [e]), i;
}
function og(e) {
	if (!e) return null;
	if (e.children.length > 1) return e;
	let t = e.children[0];
	return Kp(t) ? t : e;
}
function sg(e) {
	let { measure: t } = e, [n, r] = (0, B.useState)(null), i = qh({ callback: (0, B.useCallback)((e) => {
		for (let { target: n } of e) if (Kp(n)) {
			r((e) => {
				let r = t(n);
				return e ? {
					...e,
					width: r.width,
					height: r.height
				} : r;
			});
			break;
		}
	}, [t]) }), [a, o] = em((0, B.useCallback)((e) => {
		let n = og(e);
		i?.disconnect(), n && i?.observe(n), r(n ? t(n) : null);
	}, [t, i]));
	return (0, B.useMemo)(() => ({
		nodeRef: a,
		rect: n,
		setRef: o
	}), [
		n,
		a,
		o
	]);
}
var cg = [{
	sensor: Dh,
	options: {}
}, {
	sensor: Sh,
	options: {}
}], lg = { current: {} }, ug = {
	draggable: { measure: Km },
	droppable: {
		measure: Km,
		strategy: Bh.WhileDragging,
		frequency: Vh.Optimized
	},
	dragOverlay: { measure: Gm }
}, dg = class extends Map {
	get(e) {
		return e == null ? void 0 : super.get(e) ?? void 0;
	}
	toArray() {
		return Array.from(this.values());
	}
	getEnabled() {
		return this.toArray().filter((e) => {
			let { disabled: t } = e;
			return !t;
		});
	}
	getNodeFor(e) {
		return this.get(e)?.node.current ?? void 0;
	}
}, fg = {
	activatorEvent: null,
	active: null,
	activeNode: null,
	activeNodeRect: null,
	collisions: null,
	containerNodeRect: null,
	draggableNodes: /*#__PURE__*/ new Map(),
	droppableRects: /*#__PURE__*/ new Map(),
	droppableContainers: /*#__PURE__*/ new dg(),
	over: null,
	dragOverlay: {
		nodeRef: { current: null },
		rect: null,
		setRef: Tm
	},
	scrollableAncestors: [],
	scrollableAncestorRects: [],
	measuringConfiguration: ug,
	measureDroppableContainers: Tm,
	windowRect: null,
	measuringScheduled: !1
}, pg = {
	activatorEvent: null,
	activators: [],
	active: null,
	activeNodeRect: null,
	ariaDescribedById: { draggable: "" },
	dispatch: Tm,
	draggableNodes: /*#__PURE__*/ new Map(),
	over: null,
	measureDroppableContainers: Tm
}, mg = /*#__PURE__*/ (0, B.createContext)(pg), hg = /*#__PURE__*/ (0, B.createContext)(fg);
function gg() {
	return {
		draggable: {
			active: null,
			initialCoordinates: {
				x: 0,
				y: 0
			},
			nodes: /* @__PURE__ */ new Map(),
			translate: {
				x: 0,
				y: 0
			}
		},
		droppable: { containers: new dg() }
	};
}
function _g(e, t) {
	switch (t.type) {
		case wm.DragStart: return {
			...e,
			draggable: {
				...e.draggable,
				initialCoordinates: t.initialCoordinates,
				active: t.active
			}
		};
		case wm.DragMove: return e.draggable.active == null ? e : {
			...e,
			draggable: {
				...e.draggable,
				translate: {
					x: t.coordinates.x - e.draggable.initialCoordinates.x,
					y: t.coordinates.y - e.draggable.initialCoordinates.y
				}
			}
		};
		case wm.DragEnd:
		case wm.DragCancel: return {
			...e,
			draggable: {
				...e.draggable,
				active: null,
				initialCoordinates: {
					x: 0,
					y: 0
				},
				translate: {
					x: 0,
					y: 0
				}
			}
		};
		case wm.RegisterDroppable: {
			let { element: n } = t, { id: r } = n, i = new dg(e.droppable.containers);
			return i.set(r, n), {
				...e,
				droppable: {
					...e.droppable,
					containers: i
				}
			};
		}
		case wm.SetDroppableDisabled: {
			let { id: n, key: r, disabled: i } = t, a = e.droppable.containers.get(n);
			if (!a || r !== a.key) return e;
			let o = new dg(e.droppable.containers);
			return o.set(n, {
				...a,
				disabled: i
			}), {
				...e,
				droppable: {
					...e.droppable,
					containers: o
				}
			};
		}
		case wm.UnregisterDroppable: {
			let { id: n, key: r } = t, i = e.droppable.containers.get(n);
			if (!i || r !== i.key) return e;
			let a = new dg(e.droppable.containers);
			return a.delete(n), {
				...e,
				droppable: {
					...e.droppable,
					containers: a
				}
			};
		}
		default: return e;
	}
}
function vg(e) {
	let { disabled: t } = e, { active: n, activatorEvent: r, draggableNodes: i } = (0, B.useContext)(mg), a = tm(r), o = tm(n?.id);
	return (0, B.useEffect)(() => {
		if (!t && !r && a && o != null) {
			if (!cm(a) || document.activeElement === a.target) return;
			let e = i.get(o);
			if (!e) return;
			let { activatorNode: t, node: n } = e;
			if (!t.current && !n.current) return;
			requestAnimationFrame(() => {
				for (let e of [t.current, n.current]) {
					if (!e) continue;
					let t = pm(e);
					if (t) {
						t.focus();
						break;
					}
				}
			});
		}
	}, [
		r,
		t,
		i,
		o,
		a
	]), null;
}
function yg(e, t) {
	let { transform: n, ...r } = t;
	return e != null && e.length ? e.reduce((e, t) => t({
		transform: e,
		...r
	}), n) : n;
}
function bg(e) {
	return (0, B.useMemo)(() => ({
		draggable: {
			...ug.draggable,
			...e?.draggable
		},
		droppable: {
			...ug.droppable,
			...e?.droppable
		},
		dragOverlay: {
			...ug.dragOverlay,
			...e?.dragOverlay
		}
	}), [
		e?.draggable,
		e?.droppable,
		e?.dragOverlay
	]);
}
function xg(e) {
	let { activeNode: t, measure: n, initialRect: r, config: i = !0 } = e, a = (0, B.useRef)(!1), { x: o, y: s } = typeof i == "boolean" ? {
		x: i,
		y: i
	} : i;
	Yp(() => {
		if (!o && !s || !t) {
			a.current = !1;
			return;
		}
		if (a.current || !r) return;
		let e = t?.node.current;
		if (!e || e.isConnected === !1) return;
		let i = zm(n(e), r);
		if (o || (i.x = 0), s || (i.y = 0), a.current = !0, Math.abs(i.x) > 0 || Math.abs(i.y) > 0) {
			let t = Zm(e);
			t && t.scrollBy({
				top: i.y,
				left: i.x
			});
		}
	}, [
		t,
		o,
		s,
		r,
		n
	]);
}
var Sg = /*#__PURE__*/ (0, B.createContext)({
	...Om,
	scaleX: 1,
	scaleY: 1
}), Cg;
(function(e) {
	e[e.Uninitialized = 0] = "Uninitialized", e[e.Initializing = 1] = "Initializing", e[e.Initialized = 2] = "Initialized";
})(Cg ||= {});
var wg = /*#__PURE__*/ (0, B.memo)(function(e) {
	let { id: t, accessibility: n, autoScroll: r = !0, children: i, sensors: a = cg, collisionDetection: o = Lm, measuring: s, modifiers: c, ...l } = e, [u, d] = (0, B.useReducer)(_g, void 0, gg), [f, p] = bm(), [m, h] = (0, B.useState)(Cg.Uninitialized), g = m === Cg.Initialized, { draggable: { active: _, nodes: v, translate: y }, droppable: { containers: b } } = u, x = _ == null ? null : v.get(_), S = (0, B.useRef)({
		initial: null,
		translated: null
	}), C = (0, B.useMemo)(() => _ == null ? null : {
		id: _,
		data: x?.data ?? lg,
		rect: S
	}, [_, x]), w = (0, B.useRef)(null), [T, E] = (0, B.useState)(null), [D, O] = (0, B.useState)(null), k = Qp(l, Object.values(l)), A = rm("DndDescribedBy", t), j = (0, B.useMemo)(() => b.getEnabled(), [b]), M = bg(s), { droppableRects: N, measureDroppableContainers: ee, measuringScheduled: te } = Uh(j, {
		dragging: g,
		dependencies: [y.x, y.y],
		config: M.droppable
	}), P = Rh(v, _), ne = (0, B.useMemo)(() => D ? um(D) : null, [D]), re = Oe(), ie = Gh(P, M.draggable.measure);
	xg({
		activeNode: _ == null ? null : v.get(_),
		config: re.layoutShiftCompensation,
		initialRect: ie,
		measure: M.draggable.measure
	});
	let F = Yh(P, M.draggable.measure, ie), ae = Yh(P ? P.parentElement : null), I = (0, B.useRef)({
		activatorEvent: null,
		active: null,
		activeNode: P,
		collisionRect: null,
		collisions: null,
		droppableRects: N,
		draggableNodes: v,
		draggingNode: null,
		draggingNodeRect: null,
		droppableContainers: b,
		over: null,
		scrollableAncestors: [],
		scrollAdjustedTranslate: null
	}), L = b.getNodeFor(I.current.over?.id), R = sg({ measure: M.dragOverlay.measure }), oe = R.nodeRef.current ?? P, z = g ? R.rect ?? F : null, se = !!(R.nodeRef.current && R.rect), ce = Xh(se ? null : F), le = rg(oe ? Wp(oe) : null), ue = Qh(g ? L ?? P : null), de = ag(ue), fe = yg(c, {
		transform: {
			x: y.x - ce.x,
			y: y.y - ce.y,
			scaleX: 1,
			scaleY: 1
		},
		activatorEvent: D,
		active: C,
		activeNodeRect: F,
		containerNodeRect: ae,
		draggingNodeRect: z,
		over: I.current.over,
		overlayNodeRect: R.rect,
		scrollableAncestors: ue,
		scrollableAncestorRects: de,
		windowRect: le
	}), pe = ne ? am(ne, y) : null, me = $h(ue), he = eg(me), ge = eg(me, [F]), _e = am(fe, he), ve = z ? Vm(z, fe) : null, ye = C && ve ? o({
		active: C,
		collisionRect: ve,
		droppableRects: N,
		droppableContainers: j,
		pointerCoordinates: pe
	}) : null, be = Pm(ye, "id"), [xe, Se] = (0, B.useState)(null), V = Rm(se ? fe : am(fe, ge), xe?.rect ?? null, F), Ce = (0, B.useRef)(null), we = (0, B.useCallback)((e, t) => {
		let { sensor: n, options: r } = t;
		if (w.current == null) return;
		let i = v.get(w.current);
		if (!i) return;
		let a = e.nativeEvent, o = new n({
			active: w.current,
			activeNode: i,
			event: a,
			options: r,
			context: I,
			onAbort(e) {
				if (!v.get(e)) return;
				let { onDragAbort: t } = k.current, n = { id: e };
				t?.(n), f({
					type: "onDragAbort",
					event: n
				});
			},
			onPending(e, t, n, r) {
				if (!v.get(e)) return;
				let { onDragPending: i } = k.current, a = {
					id: e,
					constraint: t,
					initialCoordinates: n,
					offset: r
				};
				i?.(a), f({
					type: "onDragPending",
					event: a
				});
			},
			onStart(e) {
				let t = w.current;
				if (t == null) return;
				let n = v.get(t);
				if (!n) return;
				let { onDragStart: r } = k.current, i = {
					activatorEvent: a,
					active: {
						id: t,
						data: n.data,
						rect: S
					}
				};
				(0, Os.unstable_batchedUpdates)(() => {
					r?.(i), h(Cg.Initializing), d({
						type: wm.DragStart,
						initialCoordinates: e,
						active: t
					}), f({
						type: "onDragStart",
						event: i
					}), E(Ce.current), O(a);
				});
			},
			onMove(e) {
				d({
					type: wm.DragMove,
					coordinates: e
				});
			},
			onEnd: s(wm.DragEnd),
			onCancel: s(wm.DragCancel)
		});
		Ce.current = o;
		function s(e) {
			return async function() {
				let { active: t, collisions: n, over: r, scrollAdjustedTranslate: i } = I.current, o = null;
				if (t && i) {
					let { cancelDrop: s } = k.current;
					o = {
						activatorEvent: a,
						active: t,
						collisions: n,
						delta: i,
						over: r
					}, e === wm.DragEnd && typeof s == "function" && await Promise.resolve(s(o)) && (e = wm.DragCancel);
				}
				w.current = null, (0, Os.unstable_batchedUpdates)(() => {
					d({ type: e }), h(Cg.Uninitialized), Se(null), E(null), O(null), Ce.current = null;
					let t = e === wm.DragEnd ? "onDragEnd" : "onDragCancel";
					o && ((0, k.current[t])?.(o), f({
						type: t,
						event: o
					}));
				});
			};
		}
	}, [v]), Te = zh(a, (0, B.useCallback)((e, t) => (n, r) => {
		let i = n.nativeEvent, a = v.get(r);
		if (w.current !== null || !a || i.dndKit || i.defaultPrevented) return;
		let o = { active: a };
		e(n, t.options, o) === !0 && (i.dndKit = { capturedBy: t.sensor }, w.current = r, we(n, t));
	}, [v, we]));
	tg(a), Yp(() => {
		F && m === Cg.Initializing && h(Cg.Initialized);
	}, [F, m]), (0, B.useEffect)(() => {
		let { onDragMove: e } = k.current, { active: t, activatorEvent: n, collisions: r, over: i } = I.current;
		if (!t || !n) return;
		let a = {
			active: t,
			activatorEvent: n,
			collisions: r,
			delta: {
				x: _e.x,
				y: _e.y
			},
			over: i
		};
		(0, Os.unstable_batchedUpdates)(() => {
			e?.(a), f({
				type: "onDragMove",
				event: a
			});
		});
	}, [_e.x, _e.y]), (0, B.useEffect)(() => {
		let { active: e, activatorEvent: t, collisions: n, droppableContainers: r, scrollAdjustedTranslate: i } = I.current;
		if (!e || w.current == null || !t || !i) return;
		let { onDragOver: a } = k.current, o = r.get(be), s = o && o.rect.current ? {
			id: o.id,
			rect: o.rect.current,
			data: o.data,
			disabled: o.disabled
		} : null, c = {
			active: e,
			activatorEvent: t,
			collisions: n,
			delta: {
				x: i.x,
				y: i.y
			},
			over: s
		};
		(0, Os.unstable_batchedUpdates)(() => {
			Se(s), a?.(c), f({
				type: "onDragOver",
				event: c
			});
		});
	}, [be]), Yp(() => {
		I.current = {
			activatorEvent: D,
			active: C,
			activeNode: P,
			collisionRect: ve,
			collisions: ye,
			droppableRects: N,
			draggableNodes: v,
			draggingNode: oe,
			draggingNodeRect: z,
			droppableContainers: b,
			over: xe,
			scrollableAncestors: ue,
			scrollAdjustedTranslate: _e
		}, S.current = {
			initial: z,
			translated: ve
		};
	}, [
		C,
		P,
		ye,
		ve,
		v,
		oe,
		z,
		N,
		b,
		xe,
		ue,
		_e
	]), Fh({
		...re,
		delta: y,
		draggingRect: ve,
		pointerCoordinates: pe,
		scrollableAncestors: ue,
		scrollableAncestorRects: de
	});
	let Ee = (0, B.useMemo)(() => ({
		active: C,
		activeNode: P,
		activeNodeRect: F,
		activatorEvent: D,
		collisions: ye,
		containerNodeRect: ae,
		dragOverlay: R,
		draggableNodes: v,
		droppableContainers: b,
		droppableRects: N,
		over: xe,
		measureDroppableContainers: ee,
		scrollableAncestors: ue,
		scrollableAncestorRects: de,
		measuringConfiguration: M,
		measuringScheduled: te,
		windowRect: le
	}), [
		C,
		P,
		F,
		D,
		ye,
		ae,
		R,
		v,
		b,
		N,
		xe,
		ee,
		ue,
		de,
		M,
		te,
		le
	]), De = (0, B.useMemo)(() => ({
		activatorEvent: D,
		activators: Te,
		active: C,
		activeNodeRect: F,
		ariaDescribedById: { draggable: A },
		dispatch: d,
		draggableNodes: v,
		over: xe,
		measureDroppableContainers: ee
	}), [
		D,
		Te,
		C,
		F,
		d,
		A,
		v,
		xe,
		ee
	]);
	return B.createElement(vm.Provider, { value: p }, B.createElement(mg.Provider, { value: De }, B.createElement(hg.Provider, { value: Ee }, B.createElement(Sg.Provider, { value: V }, i)), B.createElement(vg, { disabled: n?.restoreFocus === !1 })), B.createElement(Cm, {
		...n,
		hiddenTextDescribedById: A
	}));
	function Oe() {
		let e = T?.autoScrollEnabled === !1, t = typeof r == "object" ? r.enabled === !1 : r === !1, n = g && !e && !t;
		return typeof r == "object" ? {
			...r,
			enabled: n
		} : { enabled: n };
	}
}), Tg = /*#__PURE__*/ (0, B.createContext)(null), Eg = "button", Dg = "Draggable";
function Og(e) {
	let { id: t, data: n, disabled: r = !1, attributes: i } = e, a = rm(Dg), { activators: o, activatorEvent: s, active: c, activeNodeRect: l, ariaDescribedById: u, draggableNodes: d, over: f } = (0, B.useContext)(mg), { role: p = Eg, roleDescription: m = "draggable", tabIndex: h = 0 } = i ?? {}, g = c?.id === t, _ = (0, B.useContext)(g ? Sg : Tg), [v, y] = em(), [b, x] = em(), S = ng(o, t), C = Qp(n);
	return Yp(() => (d.set(t, {
		id: t,
		key: a,
		node: v,
		activatorNode: b,
		data: C
	}), () => {
		let e = d.get(t);
		e && e.key === a && d.delete(t);
	}), [d, t]), {
		active: c,
		activatorEvent: s,
		activeNodeRect: l,
		attributes: (0, B.useMemo)(() => ({
			role: p,
			tabIndex: h,
			"aria-disabled": r,
			"aria-pressed": g && p === Eg ? !0 : void 0,
			"aria-roledescription": m,
			"aria-describedby": u.draggable
		}), [
			r,
			p,
			h,
			g,
			m,
			u.draggable
		]),
		isDragging: g,
		listeners: r ? void 0 : S,
		node: v,
		over: f,
		setNodeRef: y,
		setActivatorNodeRef: x,
		transform: _
	};
}
function kg() {
	return (0, B.useContext)(hg);
}
var Ag = "Droppable", jg = { timeout: 25 };
function Mg(e) {
	let { data: t, disabled: n = !1, id: r, resizeObserverConfig: i } = e, a = rm(Ag), { active: o, dispatch: s, over: c, measureDroppableContainers: l } = (0, B.useContext)(mg), u = (0, B.useRef)({ disabled: n }), d = (0, B.useRef)(!1), f = (0, B.useRef)(null), p = (0, B.useRef)(null), { disabled: m, updateMeasurementsFor: h, timeout: g } = {
		...jg,
		...i
	}, _ = Qp(h ?? r), v = qh({
		callback: (0, B.useCallback)(() => {
			d.current ? (p.current != null && clearTimeout(p.current), p.current = setTimeout(() => {
				l(Array.isArray(_.current) ? _.current : [_.current]), p.current = null;
			}, g)) : d.current = !0;
		}, [g]),
		disabled: m || !o
	}), [y, b] = em((0, B.useCallback)((e, t) => {
		v && (t && (v.unobserve(t), d.current = !1), e && v.observe(e));
	}, [v])), x = Qp(t);
	return (0, B.useEffect)(() => {
		v && y.current && (v.disconnect(), d.current = !1, v.observe(y.current));
	}, [y, v]), (0, B.useEffect)(() => (s({
		type: wm.RegisterDroppable,
		element: {
			id: r,
			key: a,
			disabled: n,
			node: y,
			rect: f,
			data: x
		}
	}), () => s({
		type: wm.UnregisterDroppable,
		key: a,
		id: r
	})), [r]), (0, B.useEffect)(() => {
		n !== u.current.disabled && (s({
			type: wm.SetDroppableDisabled,
			id: r,
			key: a,
			disabled: n
		}), u.current.disabled = n);
	}, [
		r,
		a,
		n,
		s
	]), {
		active: o,
		rect: f,
		isOver: c?.id === r,
		node: y,
		over: c,
		setNodeRef: b
	};
}
function Ng(e) {
	let { animation: t, children: n } = e, [r, i] = (0, B.useState)(null), [a, o] = (0, B.useState)(null), s = tm(n);
	return !n && !r && s && i(s), Yp(() => {
		if (!a) return;
		let e = r?.key, n = r?.props.id;
		e == null || n == null ? i(null) : Promise.resolve(t(n, a)).then(() => {
			i(null);
		});
	}, [
		t,
		r,
		a
	]), B.createElement(B.Fragment, null, n, r ? (0, B.cloneElement)(r, { ref: o }) : null);
}
var Pg = {
	x: 0,
	y: 0,
	scaleX: 1,
	scaleY: 1
};
function Fg(e) {
	let { children: t } = e;
	return B.createElement(mg.Provider, { value: pg }, B.createElement(Sg.Provider, { value: Pg }, t));
}
var Ig = {
	position: "fixed",
	touchAction: "none"
}, Lg = (e) => cm(e) ? "transform 250ms ease" : void 0, Rg = /*#__PURE__*/ (0, B.forwardRef)((e, t) => {
	let { as: n, activatorEvent: r, adjustScale: i, children: a, className: o, rect: s, style: c, transform: l, transition: u = Lg } = e;
	if (!s) return null;
	let d = i ? l : {
		...l,
		scaleX: 1,
		scaleY: 1
	}, f = {
		...Ig,
		width: s.width,
		height: s.height,
		top: s.top,
		left: s.left,
		transform: dm.Transform.toString(d),
		transformOrigin: i && r ? Am(r, s) : void 0,
		transition: typeof u == "function" ? u(r) : u,
		...c
	};
	return B.createElement(n, {
		className: o,
		style: f,
		ref: t
	}, a);
}), zg = {
	duration: 250,
	easing: "ease",
	keyframes: (e) => {
		let { transform: { initial: t, final: n } } = e;
		return [{ transform: dm.Transform.toString(t) }, { transform: dm.Transform.toString(n) }];
	},
	sideEffects: /*#__PURE__*/ ((e) => (t) => {
		let { active: n, dragOverlay: r } = t, i = {}, { styles: a, className: o } = e;
		if (a != null && a.active) for (let [e, t] of Object.entries(a.active)) t !== void 0 && (i[e] = n.node.style.getPropertyValue(e), n.node.style.setProperty(e, t));
		if (a != null && a.dragOverlay) for (let [e, t] of Object.entries(a.dragOverlay)) t !== void 0 && r.node.style.setProperty(e, t);
		return o != null && o.active && n.node.classList.add(o.active), o != null && o.dragOverlay && r.node.classList.add(o.dragOverlay), function() {
			for (let [e, t] of Object.entries(i)) n.node.style.setProperty(e, t);
			o != null && o.active && n.node.classList.remove(o.active);
		};
	})({ styles: { active: { opacity: "0" } } })
};
function Bg(e) {
	let { config: t, draggableNodes: n, droppableContainers: r, measuringConfiguration: i } = e;
	return Xp((e, a) => {
		if (t === null) return;
		let o = n.get(e);
		if (!o) return;
		let s = o.node.current;
		if (!s) return;
		let c = og(a);
		if (!c) return;
		let { transform: l } = Wp(a).getComputedStyle(a), u = Hm(l);
		if (!u) return;
		let d = typeof t == "function" ? t : Vg(t);
		return dh(s, i.draggable.measure), d({
			active: {
				id: e,
				data: o.data,
				node: s,
				rect: i.draggable.measure(s)
			},
			draggableNodes: n,
			dragOverlay: {
				node: a,
				rect: i.dragOverlay.measure(c)
			},
			droppableContainers: r,
			measuringConfiguration: i,
			transform: u
		});
	});
}
function Vg(e) {
	let { duration: t, easing: n, sideEffects: r, keyframes: i } = {
		...zg,
		...e
	};
	return (e) => {
		let { active: a, dragOverlay: o, transform: s, ...c } = e;
		if (!t) return;
		let l = {
			x: o.rect.left - a.rect.left,
			y: o.rect.top - a.rect.top
		}, u = {
			scaleX: s.scaleX === 1 ? 1 : a.rect.width * s.scaleX / o.rect.width,
			scaleY: s.scaleY === 1 ? 1 : a.rect.height * s.scaleY / o.rect.height
		}, d = {
			x: s.x - l.x,
			y: s.y - l.y,
			...u
		}, f = i({
			...c,
			active: a,
			dragOverlay: o,
			transform: {
				initial: s,
				final: d
			}
		}), [p] = f, m = f[f.length - 1];
		if (JSON.stringify(p) === JSON.stringify(m)) return;
		let h = r?.({
			active: a,
			dragOverlay: o,
			...c
		}), g = o.node.animate(f, {
			duration: t,
			easing: n,
			fill: "forwards"
		});
		return new Promise((e) => {
			g.onfinish = () => {
				h?.(), e();
			};
		});
	};
}
var Hg = 0;
function Ug(e) {
	return (0, B.useMemo)(() => {
		if (e != null) return Hg++, Hg;
	}, [e]);
}
var Wg = /*#__PURE__*/ B.memo((e) => {
	let { adjustScale: t = !1, children: n, dropAnimation: r, style: i, transition: a, modifiers: o, wrapperElement: s = "div", className: c, zIndex: l = 999 } = e, { activatorEvent: u, active: d, activeNodeRect: f, containerNodeRect: p, draggableNodes: m, droppableContainers: h, dragOverlay: g, over: _, measuringConfiguration: v, scrollableAncestors: y, scrollableAncestorRects: b, windowRect: x } = kg(), S = (0, B.useContext)(Sg), C = Ug(d?.id), w = yg(o, {
		activatorEvent: u,
		active: d,
		activeNodeRect: f,
		containerNodeRect: p,
		draggingNodeRect: g.rect,
		over: _,
		overlayNodeRect: g.rect,
		scrollableAncestors: y,
		scrollableAncestorRects: b,
		transform: S,
		windowRect: x
	}), T = Wh(f), E = Bg({
		config: r,
		draggableNodes: m,
		droppableContainers: h,
		measuringConfiguration: v
	}), D = T ? g.setRef : void 0;
	return B.createElement(Fg, null, B.createElement(Ng, { animation: E }, d && C ? B.createElement(Rg, {
		key: C,
		id: d.id,
		ref: D,
		as: s,
		activatorEvent: u,
		adjustScale: t,
		className: c,
		transition: a,
		rect: T,
		style: {
			zIndex: l,
			...i
		},
		transform: w
	}, n) : null));
}), Gg = (e) => {
	let { transform: t } = e;
	return {
		...t,
		x: 0
	};
};
// ../../../node_modules/@dnd-kit/sortable/dist/sortable.esm.js
function Kg(e, t, n) {
	let r = e.slice();
	return r.splice(n < 0 ? r.length + n : n, 0, r.splice(t, 1)[0]), r;
}
function qg(e, t) {
	return e.reduce((e, n, r) => {
		let i = t.get(n);
		return i && (e[r] = i), e;
	}, Array(e.length));
}
function Jg(e) {
	return e !== null && e >= 0;
}
function Yg(e, t) {
	if (e === t) return !0;
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function Xg(e) {
	return typeof e == "boolean" ? {
		draggable: e,
		droppable: e
	} : e;
}
var Zg = (e) => {
	let { rects: t, activeIndex: n, overIndex: r, index: i } = e, a = Kg(t, r, n), o = t[i], s = a[i];
	return !s || !o ? null : {
		x: s.left - o.left,
		y: s.top - o.top,
		scaleX: s.width / o.width,
		scaleY: s.height / o.height
	};
}, Qg = {
	scaleX: 1,
	scaleY: 1
}, $g = (e) => {
	let { activeIndex: t, activeNodeRect: n, index: r, rects: i, overIndex: a } = e, o = i[t] ?? n;
	if (!o) return null;
	if (r === t) {
		let e = i[a];
		return e ? {
			x: 0,
			y: t < a ? e.top + e.height - (o.top + o.height) : e.top - o.top,
			...Qg
		} : null;
	}
	let s = e_(i, r, t);
	return r > t && r <= a ? {
		x: 0,
		y: -o.height - s,
		...Qg
	} : r < t && r >= a ? {
		x: 0,
		y: o.height + s,
		...Qg
	} : {
		x: 0,
		y: 0,
		...Qg
	};
};
function e_(e, t, n) {
	let r = e[t], i = e[t - 1], a = e[t + 1];
	return r ? n < t ? i ? r.top - (i.top + i.height) : a ? a.top - (r.top + r.height) : 0 : a ? a.top - (r.top + r.height) : i ? r.top - (i.top + i.height) : 0 : 0;
}
var t_ = "Sortable", n_ = /*#__PURE__*/ B.createContext({
	activeIndex: -1,
	containerId: t_,
	disableTransforms: !1,
	items: [],
	overIndex: -1,
	useDragOverlay: !1,
	sortedRects: [],
	strategy: Zg,
	disabled: {
		draggable: !1,
		droppable: !1
	}
});
function r_(e) {
	let { children: t, id: n, items: r, strategy: i = Zg, disabled: a = !1 } = e, { active: o, dragOverlay: s, droppableRects: c, over: l, measureDroppableContainers: u } = kg(), d = rm(t_, n), f = s.rect !== null, p = (0, B.useMemo)(() => r.map((e) => typeof e == "object" && "id" in e ? e.id : e), [r]), m = o != null, h = o ? p.indexOf(o.id) : -1, g = l ? p.indexOf(l.id) : -1, _ = (0, B.useRef)(p), v = !Yg(p, _.current), y = g !== -1 && h === -1 || v, b = Xg(a);
	Yp(() => {
		v && m && u(p);
	}, [
		v,
		p,
		m,
		u
	]), (0, B.useEffect)(() => {
		_.current = p;
	}, [p]);
	let x = (0, B.useMemo)(() => ({
		activeIndex: h,
		containerId: d,
		disabled: b,
		disableTransforms: y,
		items: p,
		overIndex: g,
		useDragOverlay: f,
		sortedRects: qg(p, c),
		strategy: i
	}), [
		h,
		d,
		b.draggable,
		b.droppable,
		y,
		p,
		g,
		c,
		f,
		i
	]);
	return B.createElement(n_.Provider, { value: x }, t);
}
var i_ = (e) => {
	let { id: t, items: n, activeIndex: r, overIndex: i } = e;
	return Kg(n, r, i).indexOf(t);
}, a_ = (e) => {
	let { containerId: t, isSorting: n, wasDragging: r, index: i, items: a, newIndex: o, previousItems: s, previousContainerId: c, transition: l } = e;
	return !l || !r || s !== a && i === o ? !1 : n ? !0 : o !== i && t === c;
}, o_ = {
	duration: 200,
	easing: "ease"
}, s_ = "transform", c_ = /*#__PURE__*/ dm.Transition.toString({
	property: s_,
	duration: 0,
	easing: "linear"
}), l_ = { roleDescription: "sortable" };
function u_(e) {
	let { disabled: t, index: n, node: r, rect: i } = e, [a, o] = (0, B.useState)(null), s = (0, B.useRef)(n);
	return Yp(() => {
		if (!t && n !== s.current && r.current) {
			let e = i.current;
			if (e) {
				let t = Gm(r.current, { ignoreTransform: !0 }), n = {
					x: e.left - t.left,
					y: e.top - t.top,
					scaleX: e.width / t.width,
					scaleY: e.height / t.height
				};
				(n.x || n.y) && o(n);
			}
		}
		n !== s.current && (s.current = n);
	}, [
		t,
		n,
		r,
		i
	]), (0, B.useEffect)(() => {
		a && o(null);
	}, [a]), a;
}
function d_(e) {
	let { animateLayoutChanges: t = a_, attributes: n, disabled: r, data: i, getNewIndex: a = i_, id: o, strategy: s, resizeObserverConfig: c, transition: l = o_ } = e, { items: u, containerId: d, activeIndex: f, disabled: p, disableTransforms: m, sortedRects: h, overIndex: g, useDragOverlay: _, strategy: v } = (0, B.useContext)(n_), y = f_(r, p), b = u.indexOf(o), x = (0, B.useMemo)(() => ({
		sortable: {
			containerId: d,
			index: b,
			items: u
		},
		...i
	}), [
		d,
		i,
		b,
		u
	]), S = (0, B.useMemo)(() => u.slice(u.indexOf(o)), [u, o]), { rect: C, node: w, isOver: T, setNodeRef: E } = Mg({
		id: o,
		data: x,
		disabled: y.droppable,
		resizeObserverConfig: {
			updateMeasurementsFor: S,
			...c
		}
	}), { active: D, activatorEvent: O, activeNodeRect: k, attributes: A, setNodeRef: j, listeners: M, isDragging: N, over: ee, setActivatorNodeRef: te, transform: P } = Og({
		id: o,
		data: x,
		attributes: {
			...l_,
			...n
		},
		disabled: y.draggable
	}), ne = Bp(E, j), re = !!D, ie = re && !m && Jg(f) && Jg(g), F = !_ && N, ae = ie ? (F && ie ? P : null) ?? (s ?? v)({
		rects: h,
		activeNodeRect: k,
		activeIndex: f,
		overIndex: g,
		index: b
	}) : null, I = Jg(f) && Jg(g) ? a({
		id: o,
		items: u,
		activeIndex: f,
		overIndex: g
	}) : b, L = D?.id, R = (0, B.useRef)({
		activeId: L,
		items: u,
		newIndex: I,
		containerId: d
	}), oe = u !== R.current.items, z = t({
		active: D,
		containerId: d,
		isDragging: N,
		isSorting: re,
		id: o,
		index: b,
		items: u,
		newIndex: R.current.newIndex,
		previousItems: R.current.items,
		previousContainerId: R.current.containerId,
		transition: l,
		wasDragging: R.current.activeId != null
	}), se = u_({
		disabled: !z,
		index: b,
		node: w,
		rect: C
	});
	return (0, B.useEffect)(() => {
		re && R.current.newIndex !== I && (R.current.newIndex = I), d !== R.current.containerId && (R.current.containerId = d), u !== R.current.items && (R.current.items = u);
	}, [
		re,
		I,
		d,
		u
	]), (0, B.useEffect)(() => {
		if (L === R.current.activeId) return;
		if (L && !R.current.activeId) {
			R.current.activeId = L;
			return;
		}
		let e = setTimeout(() => {
			R.current.activeId = L;
		}, 50);
		return () => clearTimeout(e);
	}, [L]), {
		active: D,
		activeIndex: f,
		attributes: A,
		data: x,
		rect: C,
		index: b,
		newIndex: I,
		items: u,
		isOver: T,
		isSorting: re,
		isDragging: N,
		listeners: M,
		node: w,
		overIndex: g,
		over: ee,
		setNodeRef: ne,
		setActivatorNodeRef: te,
		setDroppableNodeRef: E,
		setDraggableNodeRef: j,
		transform: se ?? ae,
		transition: ce()
	};
	function ce() {
		if (se || oe && R.current.newIndex === b) return c_;
		if (!(F && !cm(O) || !l) && (re || z)) return dm.Transition.toString({
			...l,
			property: s_
		});
	}
}
function f_(e, t) {
	return typeof e == "boolean" ? {
		draggable: e,
		droppable: !1
	} : {
		draggable: e?.draggable ?? t.draggable,
		droppable: e?.droppable ?? t.droppable
	};
}
function p_(e) {
	if (!e) return !1;
	let t = e.data.current;
	return !!(t && "sortable" in t && typeof t.sortable == "object" && "containerId" in t.sortable && "items" in t.sortable && "index" in t.sortable);
}
var m_ = [
	Z.Down,
	Z.Right,
	Z.Up,
	Z.Left
], h_ = (e, t) => {
	let { context: { active: n, collisionRect: r, droppableRects: i, droppableContainers: a, over: o, scrollableAncestors: s } } = t;
	if (m_.includes(e.code)) {
		if (e.preventDefault(), !n || !r) return;
		let t = [];
		a.getEnabled().forEach((n) => {
			if (!n || n != null && n.disabled) return;
			let a = i.get(n.id);
			if (a) switch (e.code) {
				case Z.Down:
					r.top < a.top && t.push(n);
					break;
				case Z.Up:
					r.top > a.top && t.push(n);
					break;
				case Z.Left:
					r.left > a.left && t.push(n);
					break;
				case Z.Right: r.left < a.left && t.push(n);
			}
		});
		let c = Fm({
			active: n,
			collisionRect: r,
			droppableRects: i,
			droppableContainers: t,
			pointerCoordinates: null
		}), l = Pm(c, "id");
		if (l === o?.id && c.length > 1 && (l = c[1].id), l != null) {
			let e = a.get(n.id), t = a.get(l), o = t ? i.get(t.id) : null, c = t?.node.current;
			if (c && o && e && t) {
				let n = Xm(c).some((e, t) => s[t] !== e), i = g_(e, t), a = __(e, t), l = n || !i ? {
					x: 0,
					y: 0
				} : {
					x: a ? r.width - o.width : 0,
					y: a ? r.height - o.height : 0
				}, u = {
					x: o.left,
					y: o.top
				};
				return l.x && l.y ? u : om(u, l);
			}
		}
	}
};
function g_(e, t) {
	return !p_(e) || !p_(t) ? !1 : e.data.current.sortable.containerId === t.data.current.sortable.containerId;
}
function __(e, t) {
	return !p_(e) || !p_(t) || !g_(e, t) ? !1 : e.data.current.sortable.index < t.data.current.sortable.index;
}
// src/studio/components/DraggableList/verticalSortableList.ts
var v_ = (e) => ({
	id: e?.id ?? "",
	value: e
}), y_ = (e, t) => (e?.rect.current?.top ?? 0) - (t?.rect.current?.top ?? 0), b_ = ({ droppableContainers: e, collisionRect: t }) => {
	let n = [...e].sort(y_);
	for (let e of n) {
		let { rect: { current: n } } = e;
		if (n && (n.top + n.height - t.top) / n.height > .5) return [v_(e)];
	}
	return [v_(n[0])];
}, x_ = ({ droppableContainers: e, collisionRect: t }) => {
	let n = [...e].sort(y_).reverse();
	for (let e of n) {
		let { rect: { current: n } } = e;
		if (n && (t.bottom - n.top) / n.height > .5) return [v_(e)];
	}
	return [v_(n[0])];
}, S_ = (e) => e.collisionRect.top < (e.active.rect.current?.initial?.top ?? 0) ? b_(e) : x_(e), Q = I(), C_ = ({ itemList: e, setState: t, updateOrder: n, children: r, renderOverlay: i, activeId: a = null, setActiveId: o }) => {
	let s = Dm(Em(Dh), Em(Sh, { coordinateGetter: h_ })), c = (0, B.useCallback)((r) => {
		let { active: i, over: a } = r;
		if (a && i.id !== a.id) {
			let r = Kg(e, e.findIndex((e) => e.id === i.id), e.findIndex((e) => e.id === a.id));
			t(r), n()(r);
		}
		o?.(null);
	}, [
		e,
		t,
		n,
		o
	]), l = (0, B.useCallback)((e) => {
		o?.(String(e.active.id));
	}, [o]), u = (0, B.useCallback)(() => {
		o?.(null);
	}, [o]);
	return /* @__PURE__ */ (0, Q.jsxs)(wg, {
		sensors: s,
		collisionDetection: S_,
		onDragEnd: c,
		onDragStart: l,
		onDragCancel: u,
		modifiers: [Gg],
		children: [/* @__PURE__ */ (0, Q.jsx)(r_, {
			items: e.map((e) => e.id),
			strategy: $g,
			children: r
		}), i && (0, Os.createPortal)(/* @__PURE__ */ (0, Q.jsx)(Wg, { children: a ? i(a) : null }), document.body)]
	});
}, w_ = ({ id: e, componentStyle: n, actions: r, actionStyle: i, children: a, isClickable: o, onClick: s, onKeyDown: c, disabled: l, cardClassName: u = "" }) => {
	let d = A(), { attributes: f, listeners: p, setNodeRef: m, transform: h, transition: g, isDragging: _ } = d_({
		id: e,
		animateLayoutChanges: () => !1,
		disabled: { draggable: l }
	}), v = {
		transform: dm.Translate.toString(h),
		zIndex: _ ? 200 : void 0,
		transition: g,
		...n
	};
	return /* @__PURE__ */ (0, Q.jsx)("div", {
		ref: m,
		onClick: s,
		onKeyDown: c,
		children: /* @__PURE__ */ (0, Q.jsxs)(oe, {
			style: v,
			className: `mx-0 ${u}`,
			isClickable: o,
			children: [/* @__PURE__ */ (0, Q.jsxs)(Ce, {
				style: i,
				children: [r, !l && /* @__PURE__ */ (0, Q.jsx)(k, {
					tooltipPlacement: "top",
					tooltipContent: d.formatMessage(ne.tooltipContent),
					src: ve,
					iconAs: t,
					variant: "light",
					alt: d.formatMessage(ne.tooltipContent),
					...f,
					...p
				})]
			}), a]
		})
	});
}, T_ = C_, E_ = ({ url: e, index: t, field: n, onRemove: r }) => {
	let i = A(), { staticRootUrl: a } = (0, B.useContext)(Ws), { values: o, setFieldValue: s } = op();
	return /* @__PURE__ */ (0, Q.jsxs)(p, { children: [/* @__PURE__ */ (0, Q.jsx)(c, {
		xs: 12,
		sm: 4,
		className: "d-flex justify-content-center align-items-center",
		children: /* @__PURE__ */ (0, Q.jsx)("img", {
			className: "py-4",
			style: {
				maxHeight: "200px",
				maxWidth: "100%"
			},
			src: a + e,
			alt: o.cards[t][n].image.alt
		})
	}), /* @__PURE__ */ (0, Q.jsxs)(c, {
		xs: 12,
		sm: 8,
		children: [/* @__PURE__ */ (0, Q.jsxs)(K.Group, { children: [/* @__PURE__ */ (0, Q.jsx)(K.Label, { children: i.formatMessage(L.altTextLabel) }), /* @__PURE__ */ (0, Q.jsx)(K.Control, {
			placeholder: i.formatMessage(L.altTextPlaceholder),
			as: "textarea",
			autoResize: !0,
			value: o.cards[t][n].image.alt,
			onChange: (e) => s(`cards.${t}.${n}.image.alt`, e.target.value)
		})] }), /* @__PURE__ */ (0, Q.jsx)(F, {
			className: "p-0",
			iconBefore: E,
			onClick: r,
			variant: "link",
			children: i.formatMessage(L.removeImageLabel)
		})]
	})] });
}, D_ = () => {
	let e = document.cookie.split("; ").find((e) => e.startsWith("csrftoken="));
	return e ? decodeURIComponent(e.split("=")[1]) : void 0;
}, O_ = async ({ file: e, blockId: t, contextKey: n, isLibrary: r }) => {
	let i = new FormData(), a = D_(), o = a ? { "X-CSRFToken": a } : void 0;
	return r ? (i.append("content", e), `/${(await new Promise((n, r) => {
		$.ajax({
			url: `/api/libraries/v2/blocks/${t}/assets/static/${encodeURI(e.name)}`,
			method: "PUT",
			data: i,
			dataType: "json",
			processData: !1,
			contentType: !1,
			headers: o
		}).done(n).fail(r);
	})).path}`) : (i.append("file", e), (await new Promise((e, t) => {
		$.ajax({
			url: `/assets/${n}/`,
			method: "POST",
			data: i,
			dataType: "json",
			processData: !1,
			contentType: !1,
			headers: o
		}).done(e).fail(t);
	})).asset.external_url);
}, k_ = 2e7, A_ = ({ id: e, label: t, supportedFileFormats: n, urlFieldName: r, messages: i = ue, blockId: a, contextKey: o, isLibrary: s, className: l = "" }) => {
	let u = A(), [d, f] = (0, B.useState)("upload"), [p, m] = (0, B.useState)(!1), [h, g, _] = kp(r), v = (0, B.useRef)(null), y = (e) => {
		let t = e.target.files?.[0];
		e.target.value = "", t && (t.size > k_ ? _.setError(u.formatMessage(i.fileTooLarge)) : (m(!0), O_({
			file: t,
			blockId: a,
			contextKey: o,
			isLibrary: s
		}).then((e) => {
			_.setValue(e);
		}).catch(() => {
			_.setError(u.formatMessage(i.uploadError));
		}).finally(() => {
			m(!1);
		})));
	}, b = (e) => {
		if (!e.trim()) return u.formatMessage(i.emptyLabel);
		let t = e.split("/").reverse(), n = u.formatMessage(i.defaultName), r = t[0] || "";
		return r = r.replace(/#.*/, ""), r = r.replace(/[?].*/, ""), r = r.replace(/.*@/, ""), r || n;
	};
	if (!a) return /* @__PURE__ */ (0, Q.jsx)(oe, {
		className: "bg-light-200",
		children: /* @__PURE__ */ (0, Q.jsx)(oe.Section, {
			title: /* @__PURE__ */ (0, Q.jsx)("div", {
				className: "text-gray-500",
				children: u.formatMessage(i.urlFieldLabel)
			}),
			children: /* @__PURE__ */ (0, Q.jsx)("div", {
				className: "d-flex justify-content-around text-gray-700 pb-4 x-small",
				children: u.formatMessage(i.blockCreationWarning)
			})
		})
	});
	let x = s ? i.libraryFileHint : i.courseFileHint;
	return /* @__PURE__ */ (0, Q.jsxs)(K.Group, {
		className: l,
		as: c,
		children: [
			/* @__PURE__ */ (0, Q.jsx)(K.Label, { children: t }),
			/* @__PURE__ */ (0, Q.jsx)("div", {
				className: "mb-2",
				children: /* @__PURE__ */ (0, Q.jsxs)(K.RadioSet, {
					id: `${e}-mode`,
					name: `${e}-mode`,
					value: d,
					isInline: !0,
					onChange: (e) => f(e.target.value),
					children: [/* @__PURE__ */ (0, Q.jsx)(K.Radio, {
						id: `${e}-mode-upload`,
						value: "upload",
						children: /* @__PURE__ */ (0, Q.jsx)(z, { ...i.uploadFile })
					}), /* @__PURE__ */ (0, Q.jsx)(K.Radio, {
						id: `${e}-mode-url`,
						value: "url",
						children: /* @__PURE__ */ (0, Q.jsx)(z, { ...i.urlFieldLabel })
					})]
				})
			}),
			d === "upload" && /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
				/* @__PURE__ */ (0, Q.jsx)(K.Control.Feedback, {
					className: "mb-2",
					children: /* @__PURE__ */ (0, Q.jsx)(z, { ...x })
				}),
				/* @__PURE__ */ (0, Q.jsx)("input", {
					id: `${e}-file`,
					ref: v,
					type: "file",
					className: "d-none",
					accept: Array.isArray(n) ? n.join(",") || void 0 : n,
					"aria-label": u.formatMessage(i.fileInputAriaLabel),
					onChange: y
				}),
				/* @__PURE__ */ (0, Q.jsxs)(Us, {
					gap: 3,
					children: [/* @__PURE__ */ (0, Q.jsxs)(Ce, {
						className: "border border-gray-300 rounded px-3 py-2 align-items-center",
						children: [
							p ? /* @__PURE__ */ (0, Q.jsx)(z, { ...i.uploading }) : b(h.value),
							/* @__PURE__ */ (0, Q.jsx)(Ce.Spacer, {}),
							h.value && /* @__PURE__ */ (0, Q.jsx)("a", {
								className: "btn btn-link btn-sm",
								href: h.value,
								target: "_blank",
								rel: "noopener noreferrer",
								children: /* @__PURE__ */ (0, Q.jsx)(z, { ...i.downloadFile })
							}),
							/* @__PURE__ */ (0, Q.jsx)(F, {
								variant: "outline-primary",
								size: "sm",
								disabled: p,
								onClick: () => v.current?.click(),
								children: /* @__PURE__ */ (0, Q.jsx)(z, { ...h.value ? i.replaceFile : i.uploadFile })
							})
						]
					}), g.error && /* @__PURE__ */ (0, Q.jsx)(K.Control.Feedback, {
						type: "invalid",
						children: g.error
					})]
				})
			] }),
			d === "url" && /* @__PURE__ */ (0, Q.jsx)(K.Group, {
				controlId: `${e}-url`,
				className: "p-0 mb-0",
				children: /* @__PURE__ */ (0, Q.jsxs)(Us, {
					gap: 3,
					children: [/* @__PURE__ */ (0, Q.jsx)(K.Control, {
						type: "text",
						"aria-label": u.formatMessage(i.urlFieldLabel),
						placeholder: "https://...",
						...h
					}), g.error && /* @__PURE__ */ (0, Q.jsx)(K.Control.Feedback, {
						type: "invalid",
						children: g.error
					})]
				})
			})
		]
	});
}, j_ = [
	"image/png",
	"image/jpeg",
	"image/gif",
	"image/webp"
], M_ = ({ field: e, index: t }) => {
	let n = (0, B.useId)(), r = A(), { isLibrary: i, blockId: a, contextKey: o } = (0, B.useContext)(Ws), { values: s, setFieldValue: c } = op(), l = s.cards[t];
	return /* @__PURE__ */ (0, Q.jsxs)(Bt, {
		fluid: !0,
		className: "px-4",
		children: [
			/* @__PURE__ */ (0, Q.jsx)("h3", {
				className: "mt-4",
				children: r.formatMessage(e === "front" ? L.frontOfCardLabel : L.backOfCardLabel)
			}),
			/* @__PURE__ */ (0, Q.jsxs)(K.Group, { children: [/* @__PURE__ */ (0, Q.jsx)(K.Label, { children: r.formatMessage(L.textFieldLabel) }), /* @__PURE__ */ (0, Q.jsx)(K.Control, {
				placeholder: r.formatMessage(L.startTypingHere),
				as: "textarea",
				autoResize: !0,
				value: l[e].text,
				onChange: (n) => c(`cards.${t}.${e}.text`, n.target.value)
			})] }),
			/* @__PURE__ */ (0, Q.jsx)(A_, {
				className: "p-0",
				messages: {
					...ue,
					courseFileHint: L.courseFileHint,
					libraryFileHint: L.libraryFileHint
				},
				supportedFileFormats: j_,
				urlFieldName: `cards.${t}.${e}.image.url`,
				label: r.formatMessage(L.imageFieldLabel),
				blockId: a,
				contextKey: o,
				isLibrary: i,
				id: n
			}),
			l[e].image.url !== "" && /* @__PURE__ */ (0, Q.jsx)(E_, {
				url: l[e].image.url,
				index: t,
				field: e,
				onRemove: async () => {
					await c(`cards.${t}.${e}.image.url`, ""), await c(`cards.${t}.${e}.image.alt`, "");
				}
			})
		]
	});
}, N_ = (e) => /* @__PURE__ */ (0, Q.jsx)("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: "24",
	height: "24",
	viewBox: "0 0 24 24",
	fill: "none",
	role: "img",
	focusable: "false",
	"aria-hidden": "true",
	transform: "scale(-1,1)",
	...e,
	children: /* @__PURE__ */ (0, Q.jsx)("path", {
		d: "M19 5V19H5V5H19ZM19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM14.14 11.86L11.14 15.73L9 13.14L6 17H18L14.14 11.86Z",
		fill: "currentColor"
	})
}), P_ = ({ text: e, imageUrl: n, imageAlt: r }) => {
	let i = A(), a = (0, B.useId)(), { staticRootUrl: o } = (0, B.useContext)(Ws);
	return /* @__PURE__ */ (0, Q.jsxs)(c, {
		className: "d-inline-flex align-items-center text-truncate",
		children: [/* @__PURE__ */ (0, Q.jsx)("span", {
			className: "d-flex align-items-center justify-content-center overflow-hidden rounded-sm border border-gray-500 mr-2",
			style: {
				width: "2rem",
				minWidth: "2rem",
				height: "2rem"
			},
			children: n === "" ? /* @__PURE__ */ (0, Q.jsx)(ge, {
				placement: "top",
				overlay: /* @__PURE__ */ (0, Q.jsx)(ae, {
					id: a,
					children: i.formatMessage(L.noImageLabel)
				}),
				children: /* @__PURE__ */ (0, Q.jsx)(t, {
					className: "text-gray-500",
					src: N_
				})
			}) : /* @__PURE__ */ (0, Q.jsx)("img", {
				className: "img-preview",
				src: o + n,
				alt: r,
				style: {
					maxWidth: "2rem",
					maxHeight: "2rem",
					objectFit: "cover"
				}
			})
		}), e === "" ? /* @__PURE__ */ (0, Q.jsx)("span", {
			className: "text-gray",
			children: i.formatMessage(L.noTextLabel)
		}) : e]
	});
}, F_ = ({ card: e }) => /* @__PURE__ */ (0, Q.jsxs)(p, {
	className: "w-100 mr-2",
	children: [/* @__PURE__ */ (0, Q.jsx)(P_, {
		text: e.front.text,
		imageUrl: e.front.image.url,
		imageAlt: e.front.image.alt || e.front.text
	}), /* @__PURE__ */ (0, Q.jsx)(P_, {
		text: e.back.text,
		imageUrl: e.back.image.url,
		imageAlt: e.back.image.alt || e.back.text
	})]
}), I_ = (0, B.createContext)({ close: () => {} });
function L_(e, t) {
	return t ? typeof e.composedPath == "function" ? e.composedPath().includes(t) : e.target instanceof Node && t.contains(e.target) : !1;
}
function R_({ toggleId: e, toggleSrc: n, toggleAlt: r, toggleStyle: i, menuClassName: a = "", align: o = "right", children: s }) {
	let [c, l] = (0, B.useState)(!1), u = (0, B.useRef)(null), d = (0, B.useRef)(null), f = (0, B.useRef)(null), p = (0, B.useCallback)(() => {
		l(!1);
	}, []);
	(0, B.useEffect)(() => {
		if (!c) return;
		let e = (e) => {
			L_(e, u.current) || l(!1);
		}, t = (e) => {
			if (e.key === "Escape") {
				e.preventDefault(), e.stopPropagation(), l(!1), d.current?.focus();
				return;
			}
			if (e.key === "Tab") {
				l(!1);
				return;
			}
			if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
			let t = f.current;
			if (!t) return;
			let n = Array.from(t.querySelectorAll("[role=\"menuitem\"]"));
			if (n.length === 0) return;
			e.preventDefault(), e.stopPropagation();
			let r = u.current?.getRootNode()?.activeElement, i = r ? n.indexOf(r) : -1, a;
			a = e.key === "ArrowDown" ? i < 0 ? 0 : (i + 1) % n.length : i < 0 ? n.length - 1 : (i - 1 + n.length) % n.length, n[a]?.focus();
		};
		return document.addEventListener("mousedown", e), document.addEventListener("click", e), document.addEventListener("keydown", t, !0), () => {
			document.removeEventListener("mousedown", e), document.removeEventListener("click", e), document.removeEventListener("keydown", t, !0);
		};
	}, [c]);
	let m = (e) => {
		e.stopPropagation(), l((e) => !e);
	}, h = (e) => {
		!c && e.key === "ArrowDown" && (e.preventDefault(), l(!0));
	}, g = [
		"dropdown-menu",
		"show",
		o === "right" ? "dropdown-menu-right" : "",
		a
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ (0, Q.jsx)(I_.Provider, {
		value: { close: p },
		children: /* @__PURE__ */ (0, Q.jsxs)("div", {
			ref: u,
			className: `pgn__dropdown pgn__dropdown-light dropdown${c ? " show" : ""}`,
			children: [/* @__PURE__ */ (0, Q.jsx)(fe, {
				ref: d,
				id: e,
				src: n,
				iconAs: t,
				variant: "primary",
				alt: r,
				style: i,
				className: "pgn__dropdown-toggle-iconbutton",
				"aria-haspopup": "menu",
				"aria-expanded": c,
				onClick: m,
				onKeyDown: h
			}), c && /* @__PURE__ */ (0, Q.jsx)("div", {
				ref: f,
				role: "menu",
				"aria-labelledby": e,
				className: g,
				children: s
			})]
		})
	});
}
function z_({ onClick: e, href: t, target: n, className: r = "", children: i }) {
	let { close: a } = (0, B.useContext)(I_), o = (t) => {
		e?.(t), a();
	}, s = [
		"pgn__dropdown-item",
		"dropdown-item",
		r
	].filter(Boolean).join(" ");
	return t ? /* @__PURE__ */ (0, Q.jsx)("a", {
		role: "menuitem",
		className: s,
		href: t,
		target: n,
		rel: n === "_blank" ? "noopener noreferrer" : void 0,
		onClick: o,
		children: i
	}) : /* @__PURE__ */ (0, Q.jsx)("button", {
		type: "button",
		role: "menuitem",
		className: s,
		onClick: o,
		children: i
	});
}
function B_() {
	return /* @__PURE__ */ (0, Q.jsx)("div", {
		role: "separator",
		className: "dropdown-divider"
	});
}
// src/studio/components/FlashcardsCard.tsx
var V_ = ({ index: e, onDelete: n, onMoveUp: r, onMoveDown: i }) => {
	let a = A(), { values: o, setFieldValue: s } = op(), c = o.cards[e];
	if (c === void 0) return null;
	let l = (t) => {
		s(`cards.${e}.editorOpen`, t);
	};
	return /* @__PURE__ */ (0, Q.jsx)(w_, {
		id: c.key,
		actions: null,
		actionStyle: {
			position: "absolute",
			top: "calc(var(--pgn-spacing-spacer-base) * 0.55)",
			left: "calc(var(--pgn-spacing-spacer-base) * 0.25)",
			zIndex: 2
		},
		componentStyle: {
			borderRadius: "6px",
			boxShadow: "0 1px 4px 0 rgba(0, 0, 0, 0.15), 0 1px 2px 0 rgba(0, 0, 0, 0.15)",
			position: "relative",
			width: "100%",
			flexDirection: "column",
			marginBottom: "1rem"
		},
		children: /* @__PURE__ */ (0, Q.jsxs)(Rt.Advanced, {
			className: "card d-flex flex-column align-items-start align-self-stretch w-100 position-relative",
			open: c.editorOpen,
			onToggle: l,
			children: [/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "d-flex align-items-center w-100 p-2",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(Rt.Trigger, {
						className: "d-flex align-items-center flex-grow-1 pl-2",
						children: /* @__PURE__ */ (0, Q.jsxs)("div", {
							className: "d-flex align-items-center align-self-stretch w-100 ml-4",
							children: [/* @__PURE__ */ (0, Q.jsx)("div", {
								className: "mx-2.5 text-primary-500 font-weight-bold",
								children: e + 1
							}), c.editorOpen ? /* @__PURE__ */ (0, Q.jsx)("div", { className: "d-flex align-self-stretch flex-grow-1" }) : /* @__PURE__ */ (0, Q.jsx)(F_, { card: c })]
						})
					}),
					/* @__PURE__ */ (0, Q.jsxs)(R_, {
						toggleStyle: { zIndex: 10 },
						toggleSrc: ye,
						toggleAlt: a.formatMessage(L.cardActionsLabel),
						align: "right",
						children: [
							r !== null && /* @__PURE__ */ (0, Q.jsx)(z_, {
								onClick: r,
								children: a.formatMessage(L.moveUpLabel)
							}),
							i !== null && /* @__PURE__ */ (0, Q.jsx)(z_, {
								onClick: i,
								children: a.formatMessage(L.moveDownLabel)
							}),
							(r !== null || i !== null) && /* @__PURE__ */ (0, Q.jsx)(B_, {}),
							/* @__PURE__ */ (0, Q.jsx)(z_, {
								onClick: n,
								children: a.formatMessage(L.deleteLabel)
							})
						]
					}),
					/* @__PURE__ */ (0, Q.jsx)(fe, {
						src: c.editorOpen ? O : be,
						iconAs: t,
						alt: a.formatMessage(c.editorOpen ? L.collapseCardLabel : L.expandCardLabel),
						variant: "primary",
						onClick: () => l(!c.editorOpen)
					})
				]
			}), /* @__PURE__ */ (0, Q.jsx)("div", {
				className: "w-100 position-relative p-0",
				children: /* @__PURE__ */ (0, Q.jsxs)(Rt.Body, { children: [
					/* @__PURE__ */ (0, Q.jsx)("hr", { className: "m-0" }),
					/* @__PURE__ */ (0, Q.jsx)(M_, {
						field: "front",
						index: e
					}),
					/* @__PURE__ */ (0, Q.jsx)("hr", { className: "m-0" }),
					/* @__PURE__ */ (0, Q.jsx)(M_, {
						field: "back",
						index: e
					})
				] })
			})]
		})
	});
}, H_ = () => {
	let e = A(), { values: t, setFieldValue: n } = op();
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "w-25",
		children: [/* @__PURE__ */ (0, Q.jsx)("h4", { children: e.formatMessage(L.settingsTitle) }), /* @__PURE__ */ (0, Q.jsx)(oe, {
			className: "d-flex flex-column align-self-stretch border",
			children: /* @__PURE__ */ (0, Q.jsx)(oe.Section, { children: /* @__PURE__ */ (0, Q.jsx)(K.Switch, {
				checked: t.isShuffled,
				onChange: (e) => n("isShuffled", e.target.checked),
				helperText: e.formatMessage(L.shuffleSettingsDescription),
				children: e.formatMessage(L.shuffleLabel)
			}) })
		})]
	});
};
// src/studio/components/StudioFooter.tsx
function U_({ isSubmitting: e }) {
	let t = A(), { runtime: n } = (0, B.useContext)(N);
	return /* @__PURE__ */ (0, Q.jsx)(Hs.Footer, {
		className: "border-top",
		children: /* @__PURE__ */ (0, Q.jsxs)(Us, {
			direction: "horizontal",
			gap: 4,
			children: [/* @__PURE__ */ (0, Q.jsx)(F, {
				variant: "light",
				className: "action-button",
				onClick: () => n.notify("cancel", {}),
				disabled: e,
				type: "button",
				children: t.formatMessage(L.cancelButton)
			}), /* @__PURE__ */ (0, Q.jsx)(F, {
				variant: "primary",
				type: "submit",
				className: "save-button",
				disabled: e,
				children: t.formatMessage(L.saveButton)
			})]
		})
	});
}
// src/studio/components/StudioHeader.tsx
function W_({ title: e, onTitleChange: t }) {
	let n = A(), [r, i] = (0, B.useState)(!1), a = e || n.formatMessage(L.untitledBlock);
	return /* @__PURE__ */ (0, Q.jsx)(Hs.Header, {
		className: "shadow-sm studio-header",
		children: /* @__PURE__ */ (0, Q.jsx)("div", {
			className: "d-flex flex-row justify-content-between",
			children: /* @__PURE__ */ (0, Q.jsx)(Ce, { children: r ? /* @__PURE__ */ (0, Q.jsx)(K.Control, {
				type: "text",
				name: "studio-title",
				"aria-label": n.formatMessage(L.displayNameLabel),
				value: e,
				autoFocus: !0,
				onChange: (e) => t(e.target.value),
				onBlur: () => i(!1),
				onKeyDown: (e) => {
					(e.key === "Enter" || e.key === "Escape") && (i(!1), e.preventDefault());
				}
			}) : /* @__PURE__ */ (0, Q.jsx)("h3", {
				className: "h3 col pl-0 mb-0",
				children: /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "d-flex flex-row align-items-center mt-1",
					children: [n.formatMessage(L.editingPrefix, { title: a }), /* @__PURE__ */ (0, Q.jsx)(fe, {
						alt: n.formatMessage(L.editDisplayName),
						className: "studio-header-title-edit ml-2",
						size: "sm",
						src: xe,
						onClick: () => i(!0)
					})]
				})
			}) })
		})
	});
}
// ../../../node_modules/uuid/dist/esm-browser/stringify.js
var G_ = [];
for (let e = 0; e < 256; ++e) G_.push((e + 256).toString(16).slice(1));
function K_(e, t = 0) {
	return (G_[e[t + 0]] + G_[e[t + 1]] + G_[e[t + 2]] + G_[e[t + 3]] + "-" + G_[e[t + 4]] + G_[e[t + 5]] + "-" + G_[e[t + 6]] + G_[e[t + 7]] + "-" + G_[e[t + 8]] + G_[e[t + 9]] + "-" + G_[e[t + 10]] + G_[e[t + 11]] + G_[e[t + 12]] + G_[e[t + 13]] + G_[e[t + 14]] + G_[e[t + 15]]).toLowerCase();
}
// ../../../node_modules/uuid/dist/esm-browser/rng.js
var q_, J_ = /* @__PURE__ */ new Uint8Array(16);
function Y_() {
	if (!q_) {
		if (typeof crypto > "u" || !crypto.getRandomValues) throw Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
		q_ = crypto.getRandomValues.bind(crypto);
	}
	return q_(J_);
}
var X_ = { randomUUID: typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto) };
// ../../../node_modules/uuid/dist/esm-browser/v4.js
function Z_(e, t, n) {
	if (X_.randomUUID && !t && !e) return X_.randomUUID();
	e ||= {};
	let r = e.random ?? e.rng?.() ?? Y_();
	if (r.length < 16) throw Error("Random bytes length must be >= 16");
	if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
		if (n ||= 0, n < 0 || n + 16 > t.length) throw RangeError(`UUID byte range ${n}:${n + 15} is out of buffer bounds`);
		for (let e = 0; e < 16; ++e) t[n + e] = r[e];
		return t;
	}
	return K_(r);
}
// src/studio/types.ts
var Q_ = () => ({
	key: Z_(),
	front: {
		text: "",
		image: {
			url: "",
			alt: ""
		}
	},
	back: {
		text: "",
		image: {
			url: "",
			alt: ""
		}
	},
	editorOpen: !0
}), $_ = (e) => ({
	displayName: e.display_name,
	isShuffled: e.is_shuffled,
	cards: (e.cards ?? []).map((e) => ({
		key: e.key || Z_(),
		front: {
			text: e.front?.text ?? "",
			image: {
				url: e.front?.image?.url ?? "",
				alt: e.front?.image?.alt ?? ""
			}
		},
		back: {
			text: e.back?.text ?? "",
			image: {
				url: e.back?.image?.url ?? "",
				alt: e.back?.image?.alt ?? ""
			}
		},
		editorOpen: e.editor_open ?? !1
	}))
}), e1 = (e) => ({
	display_name: e.displayName,
	is_shuffled: e.isShuffled,
	cards: e.cards.filter((e) => e.front.text || e.front.image.url || e.back.text || e.back.image.url).map((e) => ({
		key: e.key,
		front: {
			text: e.front.text,
			image: {
				url: e.front.image.url,
				alt: e.front.image.alt
			}
		},
		back: {
			text: e.back.text,
			image: {
				url: e.back.image.url,
				alt: e.back.image.alt
			}
		},
		editor_open: e.editorOpen
	}))
}), t1 = () => {
	let e = A(), { values: t, setFieldValue: n, isSubmitting: r } = op();
	return /* @__PURE__ */ (0, Q.jsxs)(Ap, {
		className: "flashcards-studio",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(W_, {
				title: t.displayName,
				onTitleChange: (e) => {
					n("displayName", e);
				}
			}),
			/* @__PURE__ */ (0, Q.jsx)(Hs.Body, {
				className: "flashcards-studio-body p-4",
				children: /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "d-flex w-100 p-2",
					children: [/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex-grow-1 mr-3",
						children: [/* @__PURE__ */ (0, Q.jsx)("h4", { children: e.formatMessage(L.descriptionHeaderFlashcard) }), /* @__PURE__ */ (0, Q.jsx)(zp, {
							name: "cards",
							children: (r) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(T_, {
								itemList: t.cards.map((e) => ({
									id: e.key,
									...e
								})),
								setState: () => {},
								updateOrder: () => (e) => {
									n("cards", e.map(({ id: e, ...t }) => t));
								},
								children: t.cards.map((e, n) => /* @__PURE__ */ (0, Q.jsx)(V_, {
									index: n,
									onDelete: () => r.remove(n),
									onMoveUp: n > 0 ? () => r.swap(n - 1, n) : null,
									onMoveDown: t.cards.length > n + 1 ? () => r.swap(n, n + 1) : null
								}, e.key))
							}), /* @__PURE__ */ (0, Q.jsx)(F, {
								className: "text-primary-500",
								onClick: () => r.push(Q_()),
								iconBefore: y,
								variant: "link",
								children: e.formatMessage(L.addLabel)
							})] })
						})]
					}), /* @__PURE__ */ (0, Q.jsx)(H_, {})]
				})
			}),
			/* @__PURE__ */ (0, Q.jsx)(U_, { isSubmitting: r })
		]
	});
};
function n1({ initialData: e }) {
	let t = A(), { runtime: n } = (0, B.useContext)(N), r = re("studio_save"), i = (0, B.useMemo)(() => $_(e), [e]);
	return /* @__PURE__ */ (0, Q.jsx)(bp, {
		initialValues: i,
		onSubmit: async (e) => {
			await de({
				saveUrl: r,
				data: e1(e),
				runtime: n,
				errorMessage: t.formatMessage(L.saveError)
			});
		},
		children: /* @__PURE__ */ (0, Q.jsx)(t1, {})
	});
}
// src/studio/StudioUI.css?inline
var r1 = ".flashcards-studio{min-height:635px;font-family:var(--pgn-typography-font-family-sans-serif,sans-serif);flex-direction:column;justify-content:space-between;display:flex}.flashcards-studio *,.flashcards-studio :before,.flashcards-studio :after{box-sizing:border-box}.flashcards-studio .pgn__modal-header.studio-header{z-index:3;background:var(--pgn-color-white,#fff);padding:calc(var(--pgn-spacing-modal-inner-padding-base,1.5rem) / 2) var(--pgn-spacing-modal-header-padding-base-x,1.5rem);padding-right:4rem;position:sticky;top:0}.flashcards-studio-body{flex:auto;min-height:0}.flashcards-studio .pgn__modal-footer{z-index:3;background:var(--pgn-color-white,#fff);position:sticky;bottom:0}", i1 = (e, t, { data: n, config: r, locale: i }) => {
	let a = R(t).parentElement?.parentElement;
	return a && (a.style.minHeight = "635px", a.style.maxHeight = "calc(100vh - 51px)", a.style.overflowY = "scroll"), he({
		runtime: e,
		element: t,
		config: r,
		styles: r1
	})(/* @__PURE__ */ (0, Q.jsx)(D, {
		locale: i,
		defaultLocale: "en",
		messages: me(),
		children: /* @__PURE__ */ (0, Q.jsx)(Ws.Provider, {
			value: {
				blockId: r.block_id ?? "",
				contextKey: r.context_key ?? "",
				isLibrary: !!r.is_library,
				staticRootUrl: r.static_root_url ?? ""
			},
			children: /* @__PURE__ */ (0, Q.jsx)(n1, { initialData: n })
		})
	}));
};
export { i1 as renderStudio };
