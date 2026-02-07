import { jsxs as Q, jsx as I } from "react/jsx-runtime";
import { forwardRef as ft, useState as dt, useRef as y, useCallback as C, useImperativeHandle as pt, useEffect as B } from "react";
import { debounce as mt, sortBy as gt, clamp as ht } from "es-toolkit";
function U(i, r, e) {
  const p = Math.abs(r - i), m = e.durationMin + p * e.durationPerHeight;
  return ht(m, e.durationMin, e.durationMax);
}
function X(i, r, e, p, m, S, c) {
  const a = i.animate(
    { height: [`${r}px`, `${e}px`] },
    { duration: p, easing: m }
  );
  return a.onfinish = S, a.oncancel = c ?? null, a;
}
function Y(i, r = "has-vertical-scrollbar") {
  const e = i.scrollHeight > i.clientHeight;
  i.classList.toggle(r, e);
}
function bt(i, r) {
  const e = { ...i, disabled: !1 };
  if (!r || typeof window > "u")
    return e;
  const p = Object.entries(r).map(([c, a]) => ({
    width: Number(c),
    options: a
  })), m = gt(p, ["width"]), S = window.innerWidth;
  for (const { width: c, options: a } of m)
    S >= c && Object.assign(e, a);
  return e;
}
function yt(i, r) {
  return mt(i, r);
}
const wt = ft(function({
  button: r = !0,
  clickArea: e = "summary-and-button",
  durationMin: p = 333,
  durationMax: m = 1e3,
  durationPerHeight: S = 0.5,
  easing: c = "ease-in-out",
  theme: a = "default",
  breakpoints: R,
  scrollbarClass: O = "has-vertical-scrollbar",
  open: v,
  defaultOpen: P = !1,
  onOpenChange: W,
  onOpen: q,
  onClose: z,
  onAnimationStart: F,
  onAnimationEnd: _,
  children: Z,
  summary: tt,
  buttonContent: nt,
  className: et
}, st) {
  const A = v !== void 0, [T, M] = dt(A ? v : P), l = y(null), L = y(null), o = y(null), f = y(!1), g = y(!1), d = y(T);
  d.current = T;
  const h = y({ onOpenChange: W, onOpen: q, onClose: z, onAnimationStart: F, onAnimationEnd: _ });
  h.current = { onOpenChange: W, onOpen: q, onClose: z, onAnimationStart: F, onAnimationEnd: _ };
  const N = y({ scrollbarClass: O, durationMin: p, durationMax: m, durationPerHeight: S, easing: c, breakpoints: R });
  N.current = { scrollbarClass: O, durationMin: p, durationMax: m, durationPerHeight: S, easing: c, breakpoints: R };
  const it = a ? `sd_${a.replace(" ", "_")}` : "";
  function b() {
    const t = N.current;
    return bt(
      { durationMin: t.durationMin, durationMax: t.durationMax, durationPerHeight: t.durationPerHeight, easing: t.easing },
      t.breakpoints
    );
  }
  function j() {
    o.current && (o.current.cancel(), o.current = null);
  }
  function V(t) {
    const n = l.current, s = L.current;
    if (!n || !s) return;
    f.current = !1, g.current = !1, o.current = null, M(t), n.open = t, n.style.height = "", n.style.overflow = "", n.classList.remove("is-opening", "is-closing"), s.classList.remove("is-opening", "is-closing"), t ? (n.classList.add("open"), s.classList.add("open"), Y(s, N.current.scrollbarClass)) : (n.classList.remove("open"), s.classList.remove("open"));
    const u = h.current;
    u.onOpenChange?.(t), u.onAnimationEnd?.(t), t ? u.onOpen?.() : u.onClose?.();
  }
  function G(t) {
    t ? f.current = !1 : g.current = !1;
  }
  function rt() {
    const t = l.current, n = L.current;
    if (!t || !n) return;
    const s = b();
    f.current = !0, t.classList.add("is-opening"), n.classList.add("is-opening"), h.current.onAnimationStart?.(!0);
    const u = t.offsetHeight, D = t.querySelector(".SimpleDetailsSummary").offsetHeight + n.offsetHeight;
    o.current && (o.current.cancel(), o.current = null);
    const $ = U(u, D, s);
    o.current = X(
      t,
      u,
      D,
      $,
      s.easing ?? c,
      () => V(!0),
      () => G(!0)
    );
  }
  function ot() {
    const t = l.current, n = L.current;
    if (!t || !n) return;
    const s = b();
    g.current = !0, t.classList.add("is-closing"), n.classList.add("is-closing"), h.current.onAnimationStart?.(!1);
    const u = t.offsetHeight, D = t.querySelector(".SimpleDetailsSummary").offsetHeight;
    o.current && (o.current.cancel(), o.current = null);
    const $ = U(u, D, s);
    o.current = X(
      t,
      u,
      D,
      $,
      s.easing ?? c,
      () => V(!1),
      () => G(!1)
    );
  }
  function x() {
    const t = l.current;
    if (!t) return;
    const n = t.offsetHeight;
    t.style.height = `${n}px`, t.style.overflow = "hidden", t.open = !0, requestAnimationFrame(() => rt());
  }
  function E() {
    const t = l.current;
    t && (t.style.overflow = "hidden", ot());
  }
  function H() {
    const t = l.current, n = L.current;
    !t || !n || (t.open = !0, t.classList.add("open"), n.classList.add("open"), M(!0), h.current.onOpenChange?.(!0), h.current.onOpen?.());
  }
  function k() {
    const t = l.current, n = L.current;
    !t || !n || (t.open = !1, t.classList.remove("open"), n.classList.remove("open"), M(!1), h.current.onOpenChange?.(!1), h.current.onClose?.());
  }
  const w = C(() => {
    if (b().disabled) {
      d.current ? k() : H();
      return;
    }
    if (f.current || g.current) {
      j(), f.current ? (f.current = !1, E()) : (g.current = !1, x());
      return;
    }
    d.current ? E() : x();
  }, []), ct = C((t) => {
    t.preventDefault(), e.includes("summary") && w();
  }, [e, w]), at = C((t) => {
    t.stopPropagation(), e.includes("button") && w();
  }, [e, w]), J = C(() => {
    !d.current && !f.current && (b().disabled ? H() : x());
  }, []), K = C(() => {
    d.current && !g.current && (b().disabled ? k() : E());
  }, []);
  pt(st, () => ({
    open: J,
    close: K,
    toggle: w,
    get isOpen() {
      return d.current;
    },
    get isAnimating() {
      return f.current || g.current;
    }
  }), [J, K, w]), B(() => {
    if (!A) return;
    const t = f.current || g.current;
    if (v === d.current || t) return;
    b().disabled ? v ? H() : k() : v ? x() : E();
  }, [v, A]), B(() => {
    const t = l.current, n = L.current;
    t && n && (A ? v : P) && (t.open = !0, t.classList.add("open"), n.classList.add("open"), Y(n, O));
  }, []), B(() => {
    if (!R) return;
    const t = yt(() => {
      b().disabled && !d.current && (j(), H());
    }, 100);
    return b().disabled && !d.current && H(), window.addEventListener("resize", t), () => {
      window.removeEventListener("resize", t), t.cancel();
    };
  }, [R]), B(() => () => j(), []);
  const ut = ["SimpleDetails", it, et].filter(Boolean).join(" ");
  return /* @__PURE__ */ Q(
    "details",
    {
      ref: l,
      className: ut,
      onClick: (t) => t.stopPropagation(),
      children: [
        /* @__PURE__ */ Q(
          "summary",
          {
            className: "SimpleDetailsSummary",
            onClick: ct,
            children: [
              /* @__PURE__ */ I("span", { children: tt }),
              r && /* @__PURE__ */ I(
                "button",
                {
                  className: "SimpleDetailsButton",
                  role: "button",
                  type: "button",
                  onClick: at,
                  children: nt
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ I("div", { ref: L, className: "SimpleDetailsBody", children: Z })
      ]
    }
  );
});
export {
  wt as SimpleDetails
};
//# sourceMappingURL=simple-details-react.js.map
