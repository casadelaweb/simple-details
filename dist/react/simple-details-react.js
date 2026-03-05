import { jsxs as E, jsx as _ } from "react/jsx-runtime";
import { forwardRef as T, useRef as d, useCallback as M, useImperativeHandle as U, useEffect as C, useState as X } from "react";
import { debounce as Y, clamp as Z, sortBy as tt } from "es-toolkit";
function N(e, t, i) {
  const n = Math.abs(t - e), r = i.durationMin + n * i.durationPerHeight;
  return Z(r, i.durationMin, i.durationMax);
}
function j(e, t, i, n, r, c, o) {
  const h = e.animate(
    { height: [`${t}px`, `${i}px`] },
    { duration: n, easing: r }
  );
  return h.onfinish = c, h.oncancel = o ?? null, h;
}
function y(e, t = "has-vertical-scrollbar") {
  const i = e.scrollHeight > e.clientHeight;
  e.classList.toggle(t, i);
}
function it(e, t) {
  const i = { ...e, disabled: !1 };
  if (!t || typeof window > "u")
    return i;
  const n = Object.entries(t).map(([o, h]) => ({
    width: Number(o),
    options: h
  })), r = tt(n, ["width"]), c = window.innerWidth;
  for (const { width: o, options: h } of r)
    c >= o && Object.assign(i, h);
  return i;
}
function st(e, t) {
  return Y(e, t);
}
class nt {
  constructor(t) {
    this._animation = null, this._isOpen = !1, this._isOpening = !1, this._isClosing = !1, this.details = t.details, this.content = t.content, this.summary = t.summary, this.button = t.button, this.getOptions = t.getOptions, this.getScrollbarClass = t.getScrollbarClass, this.callbacks = t.callbacks ?? {};
    const i = t.initialOpen ?? !1;
    this.button?.setAttribute("aria-expanded", String(i)), i && (this._isOpen = !0, this.details.open = !0, this.details.classList.add("open"), this.content.classList.add("open"), y(this.content, this.getScrollbarClass()));
  }
  get isOpen() {
    return this._isOpen;
  }
  get isOpening() {
    return this._isOpening;
  }
  get isClosing() {
    return this._isClosing;
  }
  get isAnimating() {
    return this._isOpening || this._isClosing;
  }
  cancelAnimation() {
    this._animation && (this._animation.cancel(), this._animation = null);
  }
  openWithAnimation() {
    const t = this.details.offsetHeight;
    this.details.style.height = `${t}px`, this.details.style.overflow = "hidden", this.details.open = !0, requestAnimationFrame(() => this.expand());
  }
  closeWithAnimation() {
    this.details.style.overflow = "hidden", this.shrink();
  }
  openInstant() {
    this._isOpen = !0, this.details.open = !0, this.details.classList.add("open"), this.content.classList.add("open"), y(this.content, this.getScrollbarClass()), this.updateButtonAria(!0), this.notifyState(), this.callbacks.onOpenChange?.(!0), this.callbacks.onOpen?.();
  }
  closeInstant() {
    this._isOpen = !1, this.details.open = !1, this.details.classList.remove("open"), this.content.classList.remove("open"), this.updateButtonAria(!1), this.notifyState(), this.callbacks.onOpenChange?.(!1), this.callbacks.onClose?.();
  }
  toggle() {
    if (this.getOptions().disabled) {
      this._isOpen ? this.closeInstant() : this.openInstant();
      return;
    }
    if (this.isAnimating) {
      this.cancelAnimation(), this._isOpening ? (this._isOpening = !1, this.closeWithAnimation()) : (this._isClosing = !1, this.openWithAnimation());
      return;
    }
    this._isOpen ? this.closeWithAnimation() : this.openWithAnimation();
  }
  open() {
    !this._isOpen && !this._isOpening && (this.getOptions().disabled ? this.openInstant() : this.openWithAnimation());
  }
  close() {
    this._isOpen && !this._isClosing && (this.getOptions().disabled ? this.closeInstant() : this.closeWithAnimation());
  }
  destroy() {
    this.cancelAnimation();
  }
  updateButtonAria(t) {
    this.button?.setAttribute("aria-expanded", String(t));
  }
  notifyState() {
    this.callbacks.onStateChange?.({
      isOpen: this._isOpen,
      isOpening: this._isOpening,
      isClosing: this._isClosing
    });
  }
  onAnimationFinish(t) {
    this._isOpening = !1, this._isClosing = !1, this._animation = null, this._isOpen = t, this.details.open = t, this.details.style.height = "", this.details.style.overflow = "", this.details.classList.remove("is-opening", "is-closing"), this.content.classList.remove("is-opening", "is-closing"), t ? (this.details.classList.add("open"), this.content.classList.add("open"), y(this.content, this.getScrollbarClass())) : (this.details.classList.remove("open"), this.content.classList.remove("open")), this.updateButtonAria(t), this.notifyState(), this.callbacks.onOpenChange?.(t), this.callbacks.onAnimationEnd?.(t), t ? this.callbacks.onOpen?.() : this.callbacks.onClose?.();
  }
  onAnimationCancel(t) {
    t ? this._isOpening = !1 : this._isClosing = !1, this.notifyState();
  }
  expand() {
    const t = this.getOptions();
    this._isOpening = !0, this.details.classList.add("is-opening"), this.content.classList.add("is-opening"), this.notifyState(), this.callbacks.onAnimationStart?.(!0);
    const i = this.details.offsetHeight, n = this.summary.offsetHeight + this.content.offsetHeight;
    this.cancelAnimation(), this._animation = j(
      this.details,
      i,
      n,
      N(i, n, t),
      t.easing ?? "ease-in-out",
      () => this.onAnimationFinish(!0),
      () => this.onAnimationCancel(!0)
    );
  }
  shrink() {
    const t = this.getOptions();
    this._isClosing = !0, this.details.classList.add("is-closing"), this.content.classList.add("is-closing"), this.notifyState(), this.callbacks.onAnimationStart?.(!1);
    const i = this.details.offsetHeight, n = this.summary.offsetHeight;
    this.cancelAnimation(), this._animation = j(
      this.details,
      i,
      n,
      N(i, n, t),
      t.easing ?? "ease-in-out",
      () => this.onAnimationFinish(!1),
      () => this.onAnimationCancel(!1)
    );
  }
}
const lt = T(function({
  button: t = !0,
  clickArea: i = "summary-and-button",
  durationMin: n = 333,
  durationMax: r = 1e3,
  durationPerHeight: c = 0.5,
  easing: o = "ease-in-out",
  theme: h = "default",
  breakpoints: b,
  scrollbarClass: S = "has-vertical-scrollbar",
  open: p,
  defaultOpen: $ = !1,
  onOpenChange: k,
  onOpen: v,
  onClose: L,
  onAnimationStart: w,
  onAnimationEnd: H,
  children: F,
  summary: P,
  buttonContent: z,
  className: q
}, V) {
  const A = p !== void 0, x = d(null), I = d(null), W = d(null), B = d(null), l = d(null), f = d({ onOpenChange: k, onOpen: v, onClose: L, onAnimationStart: w, onAnimationEnd: H });
  f.current = { onOpenChange: k, onOpen: v, onClose: L, onAnimationStart: w, onAnimationEnd: H };
  const g = d({
    scrollbarClass: S,
    durationMin: n,
    durationMax: r,
    durationPerHeight: c,
    easing: o,
    breakpoints: b,
    clickArea: i
  });
  g.current = {
    scrollbarClass: S,
    durationMin: n,
    durationMax: r,
    durationPerHeight: c,
    easing: o,
    breakpoints: b,
    clickArea: i
  };
  const G = h ? `sd_${h.replace(" ", "_")}` : "";
  function O() {
    const s = g.current;
    return it(
      {
        durationMin: s.durationMin,
        durationMax: s.durationMax,
        durationPerHeight: s.durationPerHeight,
        easing: s.easing
      },
      s.breakpoints
    );
  }
  const J = M((s) => {
    s.preventDefault();
    const { clickArea: a } = g.current;
    (a === "summary" || a === "summary-and-button") && l.current?.toggle();
  }, []), K = M((s) => {
    s.stopPropagation();
    const { clickArea: a } = g.current;
    (a === "button" || a === "summary-and-button") && l.current?.toggle();
  }, []);
  U(V, () => ({
    open: () => l.current?.open(),
    close: () => l.current?.close(),
    toggle: () => l.current?.toggle(),
    get isOpen() {
      return l.current?.isOpen ?? !1;
    },
    get isAnimating() {
      return l.current?.isAnimating ?? !1;
    }
  }), []), C(() => {
    const s = x.current, a = I.current, u = W.current;
    if (!s || !a || !u) return;
    const D = A ? p : $, R = new nt({
      details: s,
      content: u,
      summary: a,
      button: B.current,
      getOptions: O,
      getScrollbarClass: () => g.current.scrollbarClass,
      initialOpen: D ?? !1,
      callbacks: {
        onOpenChange: (m) => f.current.onOpenChange?.(m),
        onOpen: () => f.current.onOpen?.(),
        onClose: () => f.current.onClose?.(),
        onAnimationStart: (m) => f.current.onAnimationStart?.(m),
        onAnimationEnd: (m) => f.current.onAnimationEnd?.(m)
      }
    });
    return l.current = R, () => {
      R.destroy(), l.current = null;
    };
  }, []), C(() => {
    if (!A) return;
    const s = l.current;
    if (!s || p === s.isOpen || s.isAnimating) return;
    O().disabled ? p ? s.openInstant() : s.closeInstant() : p ? s.openWithAnimation() : s.closeWithAnimation();
  }, [p, A]), C(() => {
    if (!b) return;
    const s = st(() => {
      const u = l.current;
      if (!u) return;
      O().disabled && !u.isOpen && (u.cancelAnimation(), u.openInstant());
    }, 100), a = l.current;
    return a && O().disabled && !a.isOpen && a.openInstant(), window.addEventListener("resize", s), () => {
      window.removeEventListener("resize", s), s.cancel();
    };
  }, [b]);
  const Q = ["SimpleDetails", G, q].filter(Boolean).join(" ");
  return /* @__PURE__ */ E(
    "details",
    {
      ref: x,
      className: Q,
      onClick: (s) => s.stopPropagation(),
      children: [
        /* @__PURE__ */ E(
          "summary",
          {
            ref: I,
            className: "SimpleDetailsSummary",
            onClick: J,
            children: [
              /* @__PURE__ */ _("span", { children: P }),
              t && /* @__PURE__ */ _(
                "button",
                {
                  ref: B,
                  className: "SimpleDetailsButton",
                  role: "button",
                  type: "button",
                  onClick: K,
                  children: z
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ _("div", { ref: W, className: "SimpleDetailsBody", children: F })
      ]
    }
  );
});
function rt(e) {
  const [t, i] = X(null), n = Array.from({ length: e }, (c, o) => t === o);
  function r(c) {
    return {
      open: n[c],
      onOpenChange: (o) => i(o ? c : null)
    };
  }
  return { states: n, getHandlers: r };
}
export {
  lt as SimpleDetails,
  rt as useAccordion
};
//# sourceMappingURL=simple-details-react.js.map
