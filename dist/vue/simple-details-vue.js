import { defineComponent as U, ref as b, useTemplateRef as V, computed as y, watch as G, onMounted as J, onUnmounted as K, createElementBlock as x, openBlock as O, withModifiers as D, normalizeClass as Q, createElementVNode as A, createCommentVNode as X, renderSlot as C } from "vue";
import { debounce as Y, sortBy as Z, clamp as ee } from "es-toolkit";
function R(u, c, s) {
  const a = Math.abs(c - u), l = s.durationMin + a * s.durationPerHeight;
  return ee(l, s.durationMin, s.durationMax);
}
function $(u, c, s, a, l, i, r) {
  const o = u.animate(
    { height: [`${c}px`, `${s}px`] },
    { duration: a, easing: l }
  );
  return o.onfinish = i, o.oncancel = r ?? null, o;
}
function _(u, c = "has-vertical-scrollbar") {
  const s = u.scrollHeight > u.clientHeight;
  u.classList.toggle(c, s);
}
function te(u, c) {
  const s = { ...u, disabled: !1 };
  if (!c || typeof window > "u")
    return s;
  const a = Object.entries(c).map(([r, o]) => ({
    width: Number(r),
    options: o
  })), l = Z(a, ["width"]), i = window.innerWidth;
  for (const { width: r, options: o } of l)
    i >= r && Object.assign(s, o);
  return s;
}
function ae(u, c) {
  return Y(u, c);
}
const ie = /* @__PURE__ */ U({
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
  setup(u, { expose: c, emit: s }) {
    const a = u, l = s, i = b(a.modelValue), r = b(!1), o = b(!1), f = b(null), e = V("detailsRef"), n = V("contentRef"), z = y(() => a.theme ? `sd_${a.theme.replace(" ", "_")}` : ""), S = y(() => r.value || o.value), P = y(() => ({
      durationMin: a.durationMin,
      durationMax: a.durationMax,
      durationPerHeight: a.durationPerHeight,
      easing: a.easing
    }));
    function v() {
      return te(P.value, a.breakpoints);
    }
    function k() {
      f.value && (f.value.cancel(), f.value = null);
    }
    function M(t) {
      !e.value || !n.value || (r.value = !1, o.value = !1, f.value = null, i.value = t, e.value.open = t, e.value.style.height = "", e.value.style.overflow = "", e.value.classList.remove("is-opening", "is-closing"), n.value.classList.remove("is-opening", "is-closing"), t ? (e.value.classList.add("open"), n.value.classList.add("open"), _(n.value, a.scrollbarClass)) : (e.value.classList.remove("open"), n.value.classList.remove("open")), l("update:modelValue", t), l("animationEnd", t), l(t ? "open" : "close"));
    }
    function E(t) {
      t ? r.value = !1 : o.value = !1;
    }
    function W() {
      if (!e.value || !n.value) return;
      const t = v();
      r.value = !0, e.value.classList.add("is-opening"), n.value.classList.add("is-opening"), l("animationStart", !0);
      const d = e.value.offsetHeight, m = e.value.querySelector(".SimpleDetailsSummary").offsetHeight + n.value.offsetHeight;
      f.value && (f.value.cancel(), f.value = null);
      const w = R(d, m, t);
      f.value = $(
        e.value,
        d,
        m,
        w,
        t.easing ?? a.easing,
        () => M(!0),
        () => E(!0)
      );
    }
    function q() {
      if (!e.value || !n.value) return;
      const t = v();
      o.value = !0, e.value.classList.add("is-closing"), n.value.classList.add("is-closing"), l("animationStart", !1);
      const d = e.value.offsetHeight, m = e.value.querySelector(".SimpleDetailsSummary").offsetHeight;
      f.value && (f.value.cancel(), f.value = null);
      const w = R(d, m, t);
      f.value = $(
        e.value,
        d,
        m,
        w,
        t.easing ?? a.easing,
        () => M(!1),
        () => E(!1)
      );
    }
    function g() {
      if (!e.value) return;
      const t = e.value.offsetHeight;
      e.value.style.height = `${t}px`, e.value.style.overflow = "hidden", e.value.open = !0, requestAnimationFrame(() => W());
    }
    function h() {
      e.value && (e.value.style.overflow = "hidden", q());
    }
    function p() {
      !e.value || !n.value || (e.value.open = !0, e.value.classList.add("open"), n.value.classList.add("open"), i.value = !0, l("update:modelValue", !0), l("open"));
    }
    function L() {
      !e.value || !n.value || (e.value.open = !1, e.value.classList.remove("open"), n.value.classList.remove("open"), i.value = !1, l("update:modelValue", !1), l("close"));
    }
    function H() {
      if (v().disabled) {
        i.value ? L() : p();
        return;
      }
      if (S.value) {
        k(), r.value ? (r.value = !1, h()) : (o.value = !1, g());
        return;
      }
      i.value ? h() : g();
    }
    function N(t) {
      t.preventDefault(), a.clickArea.includes("summary") && H();
    }
    const B = ae(() => {
      if (!a.breakpoints) return;
      v().disabled && !i.value && (k(), p());
    }, 100);
    function j() {
      !i.value && !r.value && (v().disabled ? p() : g());
    }
    function F() {
      i.value && !o.value && (v().disabled ? L() : h());
    }
    function I() {
      H();
    }
    return c({
      open: j,
      close: F,
      toggle: I,
      isOpen: y(() => i.value),
      isAnimating: S
    }), G(() => a.modelValue, (t) => {
      t !== i.value && !S.value && (v().disabled ? t ? p() : L() : t ? g() : h());
    }), J(() => {
      e.value && n.value && a.modelValue && (e.value.open = !0, e.value.classList.add("open"), n.value.classList.add("open"), _(n.value, a.scrollbarClass)), a.breakpoints && (window.addEventListener("resize", B), v().disabled && !i.value && p());
    }), K(() => {
      k(), a.breakpoints && window.removeEventListener("resize", B);
    }), (t, d) => (O(), x("details", {
      ref_key: "detailsRef",
      ref: e,
      class: Q(["SimpleDetails", z.value]),
      onClick: d[0] || (d[0] = D(() => {
      }, ["stop"]))
    }, [
      A("summary", {
        class: "SimpleDetailsSummary",
        onClick: D(N, ["prevent"])
      }, [
        A("span", null, [
          C(t.$slots, "summary")
        ]),
        a.button ? (O(), x("button", {
          key: 0,
          class: "SimpleDetailsButton",
          role: "button",
          type: "button",
          onClick: D(H, ["stop"])
        }, [
          C(t.$slots, "button")
        ])) : X("", !0)
      ]),
      A("div", {
        ref_key: "contentRef",
        ref: n,
        class: "SimpleDetailsBody"
      }, [
        C(t.$slots, "default")
      ], 512)
    ], 2));
  }
});
export {
  ie as SimpleDetails
};
//# sourceMappingURL=simple-details-vue.js.map
