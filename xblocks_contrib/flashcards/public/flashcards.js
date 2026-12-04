import { A as e, E as t, I as n, M as r, N as i, a, at as o, ct as s, dt as c, h as l, k as u, l as d, lt as f, m as p, o as m, pt as h, s as g, t as _, tt as v, u as y } from "./i18n-D21vpQHf.js";
// ../../../node_modules/@openedx/paragon/dist/utils/breakpoints.js
var { sm: b, md: x, lg: S, xl: C, xxl: w } = {
	xs: "0",
	sm: "576px",
	md: "768px",
	lg: "992px",
	xl: "1200px",
	xxl: "1400px"
}, T = {
	extraSmall: { maxWidth: parseFloat(b) || 575.98 },
	small: {
		minWidth: parseFloat(b) || 576,
		maxWidth: parseFloat(x) || 767.98
	},
	medium: {
		minWidth: parseFloat(x) || 768,
		maxWidth: parseFloat(S) || 991.98
	},
	large: {
		minWidth: parseFloat(S) || 992,
		maxWidth: parseFloat(C) || 1199.98
	},
	extraLarge: {
		minWidth: parseFloat(C) || 1200,
		maxWidth: parseFloat(w) || 1399.98
	},
	extraExtraLarge: { minWidth: parseFloat(w) || 1400 }
};
Object.freeze({
	xs: "extraSmall",
	sm: "small",
	md: "medium",
	lg: "large",
	xl: "extraLarge",
	xxl: "extraExtraLarge"
});
// src/components/Flashcard.tsx
var E = /* @__PURE__ */ h(c(), 1), D = f(), O = (e) => e.image.url.trim(), k = (e) => e.image.alt, A = (0, E.forwardRef)(({ card: e, announce: t }, n) => {
	let { formatMessage: i } = s(), o = r({ maxWidth: T.medium.maxWidth }), [c, l] = (0, E.useState)(!1), [u, d] = (0, E.useState)(e.key);
	u !== e.key && (d(e.key), l(!1));
	let f = () => {
		let n = !c;
		l(n);
		let r = n ? e.back : e.front;
		t(i(n ? a.backAnnouncement : a.frontAnnouncement, { text: r.text }));
	}, p = (e) => {
		(e.key === "Enter" || e.key === " ") && (e.preventDefault(), f());
	}, h = c ? e.back : e.front, g = i(c ? a.back : a.front), _ = i(a.cardLabel, {
		side: g,
		text: h.text
	}), v = O(e.front), y = O(e.back);
	return /* @__PURE__ */ (0, D.jsx)("div", {
		className: "flashcard",
		style: { width: o ? "100%" : "32rem" },
		children: /* @__PURE__ */ (0, D.jsxs)("div", {
			ref: n,
			className: `text-center flashcard-wrapper ${c ? "flipped" : ""}`,
			onClick: f,
			onKeyDown: p,
			role: "button",
			tabIndex: 0,
			"aria-pressed": c,
			"aria-roledescription": i(a.flashcardRole),
			"aria-label": _,
			children: [/* @__PURE__ */ (0, D.jsx)(m, {
				className: "flashcard-face flashcard-front",
				"aria-hidden": c,
				children: /* @__PURE__ */ (0, D.jsxs)("div", {
					className: "flashcard-content",
					title: e.front.text,
					children: [v && /* @__PURE__ */ (0, D.jsx)("img", {
						src: v,
						alt: k(e.front)
					}), /* @__PURE__ */ (0, D.jsx)("h4", { children: e.front.text })]
				})
			}), /* @__PURE__ */ (0, D.jsx)(m, {
				className: "flashcard-face flashcard-back",
				"aria-hidden": !c,
				children: /* @__PURE__ */ (0, D.jsxs)("div", {
					className: "flashcard-content",
					title: e.back.text,
					children: [y && /* @__PURE__ */ (0, D.jsx)("img", {
						src: y,
						alt: k(e.back)
					}), /* @__PURE__ */ (0, D.jsx)("h4", { children: e.back.text })]
				})
			})]
		})
	});
}), j = (e) => {
	let t = [...e];
	for (let e = t.length - 1; e > 0; e--) {
		let n = Math.floor(Math.random() * (e + 1));
		[t[e], t[n]] = [t[n], t[e]];
	}
	return t;
};
function M({ cards: r, displayName: o, isShuffled: c }) {
	let { formatMessage: f } = s(), [m] = (0, E.useState)(() => c ? j(r) : r), [h, _] = (0, E.useState)(!1), v = m.length, [b, x] = (0, E.useState)(0), S = (0, E.useRef)(null), C = (0, E.useRef)(null), w = (0, E.useRef)(void 0), T = (0, E.useRef)(null), [O, k] = (0, E.useState)(""), M = b === 0, N = b === v - 1, P = (0, E.useCallback)((e) => {
		T.current && (k(""), clearTimeout(w.current), w.current = setTimeout(() => k(e), 300));
	}, []);
	(0, E.useEffect)(() => (P(f(a.gameLoaded)), () => clearTimeout(w.current)), [P, f]), (0, E.useEffect)(() => {
		h && v !== 0 && P(f(a.cardAnnouncement, {
			current: b + 1,
			total: v,
			text: m[b].front.text
		}));
	}, [
		P,
		m,
		b,
		f,
		h,
		v
	]), (0, E.useEffect)(() => {
		if (!h) return;
		let e = S.current;
		try {
			e?.focus({ preventScroll: !0 });
		} catch {
			e?.focus();
		}
	}, [h]);
	let F = (e) => {
		e === b || e < 0 || e >= v || x(e);
	}, I = () => F(b - 1), L = () => F(b + 1), R = () => {
		v !== 0 && _(!0);
	}, z = (e) => {
		switch (e.key) {
			case "ArrowLeft":
				e.preventDefault(), I();
				break;
			case "ArrowRight": e.preventDefault(), L();
		}
	}, B = o || f(a.displayName);
	return /* @__PURE__ */ (0, D.jsxs)("div", {
		ref: C,
		className: "flashcards-block shadow-lg rounded-lg",
		role: "region",
		"aria-label": f(a.regionLabel),
		onKeyDown: z,
		children: [
			/* @__PURE__ */ (0, D.jsx)("div", {
				className: "sr-only",
				"aria-live": "assertive",
				"aria-atomic": "true",
				role: "alert",
				ref: T,
				children: O
			}),
			/* @__PURE__ */ (0, D.jsx)(i, {
				className: "flashcards-header",
				children: /* @__PURE__ */ (0, D.jsx)(n, { children: /* @__PURE__ */ (0, D.jsx)("h3", { children: B }) })
			}),
			/* @__PURE__ */ (0, D.jsx)(i, {
				className: "flashcards-content",
				children: h && v > 0 ? /* @__PURE__ */ (0, D.jsx)(n, {
					className: "d-flex justify-content-center",
					children: /* @__PURE__ */ (0, D.jsx)(A, {
						ref: S,
						card: m[b],
						announce: P
					})
				}) : /* @__PURE__ */ (0, D.jsxs)("div", {
					className: "flashcards-startpage",
					children: [/* @__PURE__ */ (0, D.jsx)("h3", { children: f(a.startMsg) }), /* @__PURE__ */ (0, D.jsx)(u, {
						variant: "primary",
						onClick: R,
						disabled: v === 0,
						children: f(a.startBtnLabel)
					})]
				})
			}),
			/* @__PURE__ */ (0, D.jsxs)(i, {
				className: "flashcards-footer mt-4 justify-content-end",
				children: [h && v > 0 && /* @__PURE__ */ (0, D.jsx)(n, {
					className: "text-center",
					children: /* @__PURE__ */ (0, D.jsxs)("div", {
						className: "d-inline-flex align-items-center",
						children: [
							/* @__PURE__ */ (0, D.jsx)(g, {
								variant: "secondary",
								src: p,
								alt: f(a.previousCard),
								onClick: I,
								disabled: M
							}),
							/* @__PURE__ */ (0, D.jsxs)("span", {
								className: "mx-4",
								"aria-live": "polite",
								"aria-atomic": "true",
								children: [
									b + 1,
									"/",
									v
								]
							}),
							/* @__PURE__ */ (0, D.jsx)(g, {
								variant: "secondary",
								src: l,
								alt: f(a.nextCard),
								onClick: L,
								disabled: N
							})
						]
					})
				}), /* @__PURE__ */ (0, D.jsx)(n, {
					className: "flex-grow-0 align-self-end",
					children: /* @__PURE__ */ (0, D.jsx)(y, {
						container: C,
						overlay: /* @__PURE__ */ (0, D.jsx)(d, {
							id: "tooltip-flashcard",
							children: f(a.bottomTooltip)
						}),
						children: /* @__PURE__ */ (0, D.jsx)("button", {
							type: "button",
							className: "flashcard-help-icon border-0 bg-transparent p-0",
							"aria-label": f(a.helpLabel),
							children: /* @__PURE__ */ (0, D.jsx)(e, { src: t })
						})
					})
				})]
			})
		]
	});
}
// src/main.tsx
var N = ".flashcards-block{height:100%;margin:var(--pgn-spacing-spacer-4);padding:var(--pgn-spacing-spacer-4);--flashcards-min-height:24rem}.flashcards-startpage{justify-content:center;align-items:center;gap:var(--pgn-spacing-spacer-5);min-height:var(--flashcards-min-height);flex-direction:column;width:100%;display:flex}.flashcards-startpage h3{color:var(--pgn-color-primary-500)}\n.flashcard{perspective:1000px}.flashcard-wrapper{min-height:var(--flashcards-min-height);transform-style:preserve-3d;-webkit-transform-style:preserve-3d;cursor:pointer;-webkit-user-select:none;user-select:none;transition:transform .6s;position:relative}.flashcard-wrapper:hover .flashcard-face{box-shadow:var(--pgn-elevation-box-shadow-down-2)}.flashcard-wrapper:focus-visible{outline:var(--pgn-size-card-focus-border-width) solid var(--pgn-color-card-border-focus-base);outline-offset:var(--pgn-spacing-card-focus-border-offset);border-radius:var(--pgn-size-card-focus-border-radius)}.flashcard-face{backface-visibility:hidden;pointer-events:none;background:#fff;flex-direction:column;justify-content:center;align-items:center;gap:1rem;padding:1.5rem;transition:opacity .3s ease-in-out;display:flex;inset:0;position:absolute!important}.flashcard-front{transform:rotateY(0)}.flashcard-back,.flashcard-wrapper.flipped{transform:rotateY(180deg)}.flashcard-content{flex-direction:column;justify-content:center;align-items:center;gap:1rem;width:100%;height:100%;display:flex;overflow:hidden auto}.flashcard-content img{object-fit:contain;border-radius:4px;max-width:100%;max-height:200px}", P = (e, t, { data: n, config: r, locale: i }) => v({
	runtime: e,
	element: t,
	config: r,
	styles: N
})(/* @__PURE__ */ (0, D.jsx)(o, {
	locale: i,
	defaultLocale: "en",
	messages: _(),
	children: /* @__PURE__ */ (0, D.jsx)(M, {
		cards: n.cards,
		displayName: n.display_name,
		isShuffled: n.is_shuffled
	})
}));
export { P as renderBlock };
