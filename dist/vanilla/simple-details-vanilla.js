import { clamp as m, sortBy as g, debounce as f, toMerged as b } from "es-toolkit";
function d(o, t, i) {
  const s = Math.abs(t - o), e = i.durationMin + s * i.durationPerHeight;
  return m(e, i.durationMin, i.durationMax);
}
function u(o, t, i, s, e, a, l) {
  const n = o.animate(
    { height: [`${t}px`, `${i}px`] },
    { duration: s, easing: e }
  );
  return n.onfinish = a, n.oncancel = l ?? null, n;
}
function c(o, t = "has-vertical-scrollbar") {
  const i = o.scrollHeight > o.clientHeight;
  o.classList.toggle(t, i);
}
function O(o, t) {
  const i = { ...o, disabled: !1 };
  if (!t || typeof window > "u")
    return i;
  const s = Object.entries(t).map(([l, n]) => ({
    width: Number(l),
    options: n
  })), e = g(s, ["width"]), a = window.innerWidth;
  for (const { width: l, options: n } of e)
    a >= l && Object.assign(i, n);
  return i;
}
function A(o, t) {
  return f(o, t);
}
class y {
  constructor(t) {
    this._animation = null, this._isOpen = !1, this._isOpening = !1, this._isClosing = !1, this.details = t.details, this.content = t.content, this.summary = t.summary, this.button = t.button, this.getOptions = t.getOptions, this.getScrollbarClass = t.getScrollbarClass, this.callbacks = t.callbacks ?? {};
    const i = t.initialOpen ?? !1;
    this.button?.setAttribute("aria-expanded", String(i)), i && (this._isOpen = !0, this.details.open = !0, this.details.classList.add("open"), this.content.classList.add("open"), c(this.content, this.getScrollbarClass()));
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
    this._isOpen = !0, this.details.open = !0, this.details.classList.add("open"), this.content.classList.add("open"), c(this.content, this.getScrollbarClass()), this.updateButtonAria(!0), this.notifyState(), this.callbacks.onOpenChange?.(!0), this.callbacks.onOpen?.();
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
    this._isOpening = !1, this._isClosing = !1, this._animation = null, this._isOpen = t, this.details.open = t, this.details.style.height = "", this.details.style.overflow = "", this.details.classList.remove("is-opening", "is-closing"), this.content.classList.remove("is-opening", "is-closing"), t ? (this.details.classList.add("open"), this.content.classList.add("open"), c(this.content, this.getScrollbarClass())) : (this.details.classList.remove("open"), this.content.classList.remove("open")), this.updateButtonAria(t), this.notifyState(), this.callbacks.onOpenChange?.(t), this.callbacks.onAnimationEnd?.(t), t ? this.callbacks.onOpen?.() : this.callbacks.onClose?.();
  }
  onAnimationCancel(t) {
    t ? this._isOpening = !1 : this._isClosing = !1, this.notifyState();
  }
  expand() {
    const t = this.getOptions();
    this._isOpening = !0, this.details.classList.add("is-opening"), this.content.classList.add("is-opening"), this.notifyState(), this.callbacks.onAnimationStart?.(!0);
    const i = this.details.offsetHeight, s = this.summary.offsetHeight + this.content.offsetHeight;
    this.cancelAnimation(), this._animation = u(
      this.details,
      i,
      s,
      d(i, s, t),
      t.easing ?? "ease-in-out",
      () => this.onAnimationFinish(!0),
      () => this.onAnimationCancel(!0)
    );
  }
  shrink() {
    const t = this.getOptions();
    this._isClosing = !0, this.details.classList.add("is-closing"), this.content.classList.add("is-closing"), this.notifyState(), this.callbacks.onAnimationStart?.(!1);
    const i = this.details.offsetHeight, s = this.summary.offsetHeight;
    this.cancelAnimation(), this._animation = u(
      this.details,
      i,
      s,
      d(i, s, t),
      t.easing ?? "ease-in-out",
      () => this.onAnimationFinish(!1),
      () => this.onAnimationCancel(!1)
    );
  }
}
const r = class r {
  constructor(t) {
    this.elements = [], this.options = b(r.optionsDefault, t ?? {}), this.selectors = this.options.selectors, this.onClick = this.handleClick.bind(this), this.onResize = A(this.handleResize.bind(this), 100);
  }
  init() {
    this.updateListeners(), this.updateElements(), this.checkDisabledState();
  }
  updateElements() {
    this.elements.forEach((i) => i.controller.destroy());
    const t = Array.from(
      document.body.querySelectorAll(this.selectors.details)
    );
    this.elements = t.map((i) => {
      const s = i.querySelector(this.selectors.summary), e = i.querySelector(this.selectors.content), a = i.querySelector(this.selectors.button);
      if (!s || !e)
        throw new Error(`SimpleDetails: Missing required elements (summary or content) in ${i}`);
      i.classList.add(`sd_${this.options.theme.replace(" ", "_")}`);
      const l = i.classList.contains("open") || i.hasAttribute("open"), n = new y({
        details: i,
        content: e,
        summary: s,
        button: a,
        getOptions: () => this.getActiveOptions(),
        getScrollbarClass: () => this.selectors.scrollbars.vertical,
        initialOpen: l,
        callbacks: {
          onOpen: () => {
            this.options.accordion && this.elements.filter((h) => h.controller !== n && h.controller.isOpen).forEach((h) => h.controller.close()), this.options.onOpen?.();
          },
          onClose: this.options.onClose,
          onAnimationStart: this.options.onAnimationStart,
          onAnimationEnd: this.options.onAnimationEnd
        }
      });
      return { details: i, summary: s, button: a, content: e, controller: n };
    });
  }
  openAll() {
    this.elements.forEach((t) => t.controller.open());
  }
  collapseAll() {
    this.elements.forEach((t) => t.controller.close());
  }
  destroy() {
    window.removeEventListener("resize", this.onResize), document.removeEventListener("click", this.onClick), this.elements.forEach((t) => t.controller.destroy()), this.elements = [];
  }
  getActiveOptions() {
    return O(
      {
        durationMin: this.options.durationMin,
        durationMax: this.options.durationMax,
        durationPerHeight: this.options.durationPerHeight,
        easing: this.options.easing
      },
      this.options.breakpoints
    );
  }
  checkDisabledState() {
    this.getActiveOptions().disabled && this.elements.forEach((i) => {
      i.controller.isOpen || i.controller.openInstant();
    });
  }
  handleClick(t) {
    const i = t.target, s = i.closest(this.selectors.summary), e = i.closest(this.selectors.button);
    if (!s && !e || i.closest("a[href]")) return;
    t.preventDefault();
    const { clickArea: a } = this.options;
    if (s && !e && !(a === "summary" || a === "summary-and-button") || e && !(a === "button" || a === "summary-and-button")) return;
    const l = s ?? e.closest(this.selectors.summary), n = this.elements.find((h) => h.summary === l);
    n && n.controller.toggle();
  }
  handleResize() {
    this.checkDisabledState();
  }
  updateListeners() {
    window.removeEventListener("resize", this.onResize), document.removeEventListener("click", this.onClick), window.addEventListener("resize", this.onResize), document.addEventListener("click", this.onClick);
  }
};
r.optionsDefault = {
  clickArea: "summary-and-button",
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
  accordion: !1,
  breakpoints: void 0
};
let p = r;
export {
  p as SimpleDetails,
  u as animateHeight,
  d as calculateDuration,
  A as debounce,
  O as getActiveBreakpointOptions,
  c as setupScrollbarStyles
};
//# sourceMappingURL=simple-details-vanilla.js.map
