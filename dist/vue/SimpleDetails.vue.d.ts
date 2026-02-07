import { ColorTheme, EasingFunction, Breakpoints } from './types';
type __VLS_Props = {
    button?: boolean;
    clickArea?: 'summary' | 'button' | 'summary-and-button';
    durationMin?: number;
    durationMax?: number;
    durationPerHeight?: number;
    easing?: EasingFunction;
    theme?: ColorTheme;
    breakpoints?: Breakpoints;
    scrollbarClass?: string;
    modelValue?: boolean;
};
declare function openDetails(): void;
declare function closeDetails(): void;
declare function toggle(): void;
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: {
        summary?(_: {}): any;
        button?(_: {}): any;
        default?(_: {}): any;
    };
    refs: {
        detailsRef: HTMLDetailsElement;
        contentRef: HTMLDivElement;
    };
    rootEl: HTMLDetailsElement;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<__VLS_Props, {
    open: typeof openDetails;
    close: typeof closeDetails;
    toggle: typeof toggle;
    isOpen: import('vue').ComputedRef<boolean>;
    isAnimating: import('vue').ComputedRef<boolean>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: boolean) => any;
    open: () => any;
    close: () => any;
    animationStart: (opening: boolean) => any;
    animationEnd: (opening: boolean) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
    onOpen?: (() => any) | undefined;
    onClose?: (() => any) | undefined;
    onAnimationStart?: ((opening: boolean) => any) | undefined;
    onAnimationEnd?: ((opening: boolean) => any) | undefined;
}>, {
    easing: EasingFunction;
    button: boolean;
    clickArea: "summary" | "button" | "summary-and-button";
    durationMin: number;
    durationMax: number;
    durationPerHeight: number;
    theme: ColorTheme;
    breakpoints: Breakpoints;
    scrollbarClass: string;
    modelValue: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    detailsRef: HTMLDetailsElement;
    contentRef: HTMLDivElement;
}, HTMLDetailsElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=SimpleDetails.vue.d.ts.map