import { clamp as f, sortBy as d, debounce as g, toMerged as b } from "es-toolkit";
function y(s, e, t) {
  const o = Math.abs(e - s), n = t.durationMin + o * t.durationPerHeight;
  return f(n, t.durationMin, t.durationMax);
}
function v(s, e, t, o, n, i, r) {
  const a = s.animate(
    { height: [`${e}px`, `${t}px`] },
    { duration: o, easing: n }
  );
  return a.onfinish = i, a.oncancel = r ?? null, a;
}
function O(s, e = "has-vertical-scrollbar") {
  const t = s.scrollHeight > s.clientHeight;
  s.classList.toggle(e, t);
}
function H(s, e) {
  const t = { ...s, disabled: !1 };
  if (!e || typeof window > "u")
    return t;
  const o = Object.entries(e).map(([r, a]) => ({
    width: Number(r),
    options: a
  })), n = d(o, ["width"]), i = window.innerWidth;
  for (const { width: r, options: a } of n)
    i >= r && Object.assign(t, a);
  return t;
}
function L(s, e) {
  return g(s, e);
}
function h(s, e, t) {
  return y(s, e, t);
}
function p(s, e, t, o, n, i, r) {
  return v(
    s,
    parseInt(e),
    parseInt(t),
    o,
    n,
    i,
    r
  );
}
function u(s, e) {
  O(s, e.scrollbars.vertical);
}
function k(s, e) {
  return s.map((t) => {
    const o = t.classList.contains("open") || t.hasAttribute("open"), n = t.querySelector(e.content), i = t.querySelector(e.summary);
    if (!n || !i)
      throw new Error(`SimpleDetails: Missing required elements (summary or content) in ${t}`);
    return o && n.classList.add("open"), {
      details: t,
      summary: i,
      button: t.querySelector(e.button),
      content: n,
      parameters: { isOpen: o, isClosing: !1, isOpening: !1, animation: null }
    };
  });
}
function l(s, e) {
  e ? s.classList.add("open") : s.classList.remove("open");
}
const c = class c {
  constructor(e) {
    this.elements = [], this.options = b(c.optionsDefault, e ?? {}), this.selectors = this.options.selectors, this.onClick = this.handleClick.bind(this), this.onResize = L(this.handleResize.bind(this), 100);
  }
  init() {
    this.updateListeners(), this.updateElements(), this.checkDisabledState();
  }
  updateElements() {
    const e = Array.from(document.body.querySelectorAll(this.selectors.details));
    e.length > 0 && (this.elements = k(e, this.selectors), this.elements.forEach((t) => {
      t.details.classList.add(`sd_${this.options.theme.replace(" ", "_")}`);
    }));
  }
  openAll() {
    this.elements.forEach((e) => {
      e.parameters.isOpen || this.expand(e);
    });
  }
  collapseAll() {
    this.elements.forEach((e) => {
      e.parameters.isOpen && this.shrink(e);
    });
  }
  destroy() {
    window.removeEventListener("resize", this.onResize), document.removeEventListener("click", this.onClick), this.elements.forEach((e) => {
      e.parameters.animation && e.parameters.animation.cancel();
    }), this.elements = [];
  }
  getActiveOptions() {
    const e = {
      durationMin: this.options.durationMin,
      durationMax: this.options.durationMax,
      durationPerHeight: this.options.durationPerHeight,
      easing: this.options.easing
    };
    return H(e, this.options.breakpoints);
  }
  expand(e) {
    const t = this.getActiveOptions();
    e.parameters.isOpening = !0, e.details.classList.add("is-opening"), e.content.classList.add("is-opening");
    const o = `${e.details.offsetHeight}px`, n = `${e.summary.offsetHeight + e.content.offsetHeight}px`;
    e.parameters.animation && e.parameters.animation.cancel(), e.parameters.animation = p(
      e.details,
      o,
      n,
      h(e.details.offsetHeight, e.summary.offsetHeight + e.content.offsetHeight, t),
      t.easing ?? this.options.easing,
      () => this.onAnimationFinish(e, !0),
      () => e.parameters.isOpening = !1
    );
  }
  checkDisabledState() {
    this.getActiveOptions().disabled && this.elements.forEach((t) => {
      t.parameters.isOpen || this.openInstant(t);
    });
  }
  openInstant(e) {
    e.details.open = !0, e.parameters.isOpen = !0, l(e.details, !0), l(e.content, !0), u(e.details, this.selectors);
  }
  handleClick(e) {
    const t = e.target;
    if ((t.closest(this.selectors.summary) || t.closest(this.selectors.button)) && !t.closest("a[href]")) {
      e.preventDefault();
      const n = t.closest(this.selectors.summary), i = this.elements.find((r) => r.summary === n);
      if (i) {
        if (this.getActiveOptions().disabled) {
          i.parameters.isOpen ? (i.details.open = !1, i.parameters.isOpen = !1, l(i.details, !1), l(i.content, !1)) : this.openInstant(i);
          return;
        }
        i.details.style.overflow = "hidden", i.parameters.isOpen ? i.parameters.isOpen && this.shrink(i) : this.open(i);
      }
    }
  }
  handleResize() {
    this.checkDisabledState();
  }
  onAnimationFinish(e, t) {
    e.details.open = t, e.parameters.isOpen = t, e.parameters.animation = null, e.parameters.isClosing = !1, e.parameters.isOpening = !1, e.details.style.height = e.details.style.overflow = "", u(e.details, this.selectors), l(e.details, t), l(e.content, t), e.content.classList.remove("is-closing", "is-opening"), e.details.classList.remove("is-closing", "is-opening");
  }
  open(e) {
    e.details.style.height = `${e.details.offsetHeight}px`, e.details.open = !0, requestAnimationFrame(() => this.expand(e));
  }
  shrink(e) {
    const t = this.getActiveOptions();
    e.parameters.isClosing = !0, e.details.classList.add("is-closing"), e.content.classList.add("is-closing");
    const o = `${e.details.offsetHeight}px`, n = `${e.summary.offsetHeight}px`;
    e.parameters.animation && e.parameters.animation.cancel(), e.parameters.animation = p(
      e.details,
      o,
      n,
      h(e.details.offsetHeight, e.summary.offsetHeight, t),
      t.easing ?? this.options.easing,
      () => this.onAnimationFinish(e, !1),
      () => e.parameters.isClosing = !1
    );
  }
  updateListeners() {
    window.removeEventListener("resize", this.onResize), document.removeEventListener("click", this.onClick), window.addEventListener("resize", this.onResize), document.addEventListener("click", this.onClick);
  }
};
c.optionsDefault = {
  preferButtonIfExist: !0,
  selectors: {
    details: ".SimpleDetails",
    summary: ".SimpleDetailsSummary",
    button: ".SimpleDetailsButton",
    content: ".SimpleDetailsBody",
    scrollbars: {
      vertical: "has-vertical-scrollbar"
    }
  },
  durationMin: 333,
  durationMax: 1e3,
  durationPerHeight: 0.5,
  easing: "ease-in-out",
  theme: "default",
  breakpoints: void 0
};
let m = c;
export {
  m as SimpleDetails,
  v as animateHeight,
  y as calculateDuration,
  L as debounce,
  H as getActiveBreakpointOptions,
  O as setupScrollbarStyles
};
//# sourceMappingURL=simple-details-vanilla.js.map
