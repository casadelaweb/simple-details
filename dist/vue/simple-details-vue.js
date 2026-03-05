import { defineComponent as M, ref as p, shallowRef as W, useTemplateRef as d, computed as f, watch as D, onMounted as I, onUnmounted as E, openBlock as S, createElementBlock as L, withModifiers as g, normalizeClass as $, createElementVNode as b, renderSlot as O, createCommentVNode as V } from "vue";
import { debounce as z, sortBy as F, clamp as P } from "es-toolkit";
function w(n, t, e) {
  const i = Math.abs(t - n), a = e.durationMin + i * e.durationPerHeight;
  return P(a, e.durationMin, e.durationMax);
}
function H(n, t, e, i, a, l, h) {
  const c = n.animate(
    { height: [`${t}px`, `${e}px`] },
    { duration: i, easing: a }
  );
  return c.onfinish = l, c.oncancel = h ?? null, c;
}
function v(n, t = "has-vertical-scrollbar") {
  const e = n.scrollHeight > n.clientHeight;
  n.classList.toggle(t, e);
}
function N(n, t) {
  const e = { ...n, disabled: !1 };
  if (!t || typeof window > "u")
    return e;
  const i = Object.entries(t).map(([h, c]) => ({
    width: Number(h),
    options: c
  })), a = F(i, ["width"]), l = window.innerWidth;
  for (const { width: h, options: c } of a)
    l >= h && Object.assign(e, c);
  return e;
}
function j(n, t) {
  return z(n, t);
}
class q {
  constructor(t) {
    this._animation = null, this._isOpen = !1, this._isOpening = !1, this._isClosing = !1, this.details = t.details, this.content = t.content, this.summary = t.summary, this.button = t.button, this.getOptions = t.getOptions, this.getScrollbarClass = t.getScrollbarClass, this.callbacks = t.callbacks ?? {};
    const e = t.initialOpen ?? !1;
    this.button?.setAttribute("aria-expanded", String(e)), e && (this._isOpen = !0, this.details.open = !0, this.details.classList.add("open"), this.content.classList.add("open"), v(this.content, this.getScrollbarClass()));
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
    this._isOpen = !0, this.details.open = !0, this.details.classList.add("open"), this.content.classList.add("open"), v(this.content, this.getScrollbarClass()), this.updateButtonAria(!0), this.notifyState(), this.callbacks.onOpenChange?.(!0), this.callbacks.onOpen?.();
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
    this._isOpening = !1, this._isClosing = !1, this._animation = null, this._isOpen = t, this.details.open = t, this.details.style.height = "", this.details.style.overflow = "", this.details.classList.remove("is-opening", "is-closing"), this.content.classList.remove("is-opening", "is-closing"), t ? (this.details.classList.add("open"), this.content.classList.add("open"), v(this.content, this.getScrollbarClass())) : (this.details.classList.remove("open"), this.content.classList.remove("open")), this.updateButtonAria(t), this.notifyState(), this.callbacks.onOpenChange?.(t), this.callbacks.onAnimationEnd?.(t), t ? this.callbacks.onOpen?.() : this.callbacks.onClose?.();
  }
  onAnimationCancel(t) {
    t ? this._isOpening = !1 : this._isClosing = !1, this.notifyState();
  }
  expand() {
    const t = this.getOptions();
    this._isOpening = !0, this.details.classList.add("is-opening"), this.content.classList.add("is-opening"), this.notifyState(), this.callbacks.onAnimationStart?.(!0);
    const e = this.details.offsetHeight, i = this.summary.offsetHeight + this.content.offsetHeight;
    this.cancelAnimation(), this._animation = H(
      this.details,
      e,
      i,
      w(e, i, t),
      t.easing ?? "ease-in-out",
      () => this.onAnimationFinish(!0),
      () => this.onAnimationCancel(!0)
    );
  }
  shrink() {
    const t = this.getOptions();
    this._isClosing = !0, this.details.classList.add("is-closing"), this.content.classList.add("is-closing"), this.notifyState(), this.callbacks.onAnimationStart?.(!1);
    const e = this.details.offsetHeight, i = this.summary.offsetHeight;
    this.cancelAnimation(), this._animation = H(
      this.details,
      e,
      i,
      w(e, i, t),
      t.easing ?? "ease-in-out",
      () => this.onAnimationFinish(!1),
      () => this.onAnimationCancel(!1)
    );
  }
}
const J = /* @__PURE__ */ M({
  __name: "SimpleDetails",
  props: {
    button: { type: Boolean, default: !0 },
    clickArea: { default: "summary-and-button" },
    durationMin: { default: 333 },
    durationMax: { default: 1e3 },
    durationPerHeight: { default: 0.5 },
    easing: { default: "ease-in-out" },
    theme: { default: "default" },
    breakpoints: { default: void 0 },
    scrollbarClass: { default: "has-vertical-scrollbar" },
    modelValue: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "open", "close", "animationStart", "animationEnd"],
  setup(n, { expose: t, emit: e }) {
    const i = n, a = e, l = p(i.modelValue), h = p(!1), c = p(!1), r = W(null), A = d("detailsRef"), _ = d("summaryRef"), y = d("contentRef"), C = d("buttonRef"), R = f(() => i.theme ? `sd_${i.theme.replace(" ", "_")}` : ""), k = f(() => h.value || c.value);
    function u() {
      return N(
        {
          durationMin: i.durationMin,
          durationMax: i.durationMax,
          durationPerHeight: i.durationPerHeight,
          easing: i.easing
        },
        i.breakpoints
      );
    }
    function B(o) {
      o.preventDefault(), (i.clickArea === "summary" || i.clickArea === "summary-and-button") && r.value?.toggle();
    }
    function x() {
      (i.clickArea === "button" || i.clickArea === "summary-and-button") && r.value?.toggle();
    }
    const m = j(() => {
      if (!i.breakpoints) return;
      u().disabled && !l.value && (r.value?.cancelAnimation(), r.value?.openInstant());
    }, 100);
    return t({
      open: () => r.value?.open(),
      close: () => r.value?.close(),
      toggle: () => r.value?.toggle(),
      isOpen: f(() => l.value),
      isAnimating: k
    }), D(() => i.modelValue, (o) => {
      const s = r.value;
      if (!s || o === l.value || k.value) return;
      u().disabled ? o ? s.openInstant() : s.closeInstant() : o ? s.openWithAnimation() : s.closeWithAnimation();
    }), I(() => {
      const o = new q({
        details: A.value,
        content: y.value,
        summary: _.value,
        button: C.value,
        getOptions: u,
        getScrollbarClass: () => i.scrollbarClass,
        initialOpen: i.modelValue,
        callbacks: {
          onStateChange: (s) => {
            l.value = s.isOpen, h.value = s.isOpening, c.value = s.isClosing;
          },
          onOpenChange: (s) => a("update:modelValue", s),
          onOpen: () => a("open"),
          onClose: () => a("close"),
          onAnimationStart: (s) => a("animationStart", s),
          onAnimationEnd: (s) => a("animationEnd", s)
        }
      });
      r.value = o, i.breakpoints && (window.addEventListener("resize", m), u().disabled && !l.value && o.openInstant());
    }), E(() => {
      r.value?.destroy(), m.cancel(), i.breakpoints && window.removeEventListener("resize", m);
    }), (o, s) => (S(), L("details", {
      ref_key: "detailsRef",
      ref: A,
      class: $(["SimpleDetails", R.value]),
      onClick: s[0] || (s[0] = g(() => {
      }, ["stop"]))
    }, [
      b("summary", {
        ref_key: "summaryRef",
        ref: _,
        class: "SimpleDetailsSummary",
        onClick: g(B, ["prevent"])
      }, [
        b("span", null, [
          O(o.$slots, "summary")
        ]),
        i.button ? (S(), L("button", {
          key: 0,
          ref_key: "buttonRef",
          ref: C,
          class: "SimpleDetailsButton",
          role: "button",
          type: "button",
          onClick: g(x, ["stop"])
        }, [
          O(o.$slots, "button")
        ], 512)) : V("", !0)
      ], 512),
      b("div", {
        ref_key: "contentRef",
        ref: y,
        class: "SimpleDetailsBody"
      }, [
        O(o.$slots, "default")
      ], 512)
    ], 2));
  }
});
function K(n) {
  const t = p(null);
  return { models: Array.from(
    { length: n },
    (i, a) => f({
      get: () => t.value === a,
      set: (l) => {
        t.value = l ? a : t.value === a ? null : t.value;
      }
    })
  ) };
}
export {
  J as SimpleDetails,
  K as useAccordion
};
//# sourceMappingURL=simple-details-vue.js.map
