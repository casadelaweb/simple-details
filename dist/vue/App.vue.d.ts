declare const _default: import('vue').DefineComponent<{}, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {
    detailsRef: ({
        $: import('vue').ComponentInternalInstance;
        $data: {};
        $props: {
            readonly button?: boolean | undefined;
            readonly clickArea?: "summary" | "button" | "summary-and-button" | undefined;
            readonly durationMin?: number | undefined;
            readonly durationMax?: number | undefined;
            readonly durationPerHeight?: number | undefined;
            readonly easing?: import('.').EasingFunction | undefined;
            readonly theme?: import('.').ColorTheme | undefined;
            readonly breakpoints?: import('.').Breakpoints | undefined;
            readonly scrollbarClass?: string | undefined;
            readonly modelValue?: boolean | undefined;
            readonly "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
            readonly onOpen?: (() => any) | undefined;
            readonly onClose?: (() => any) | undefined;
            readonly onAnimationStart?: ((opening: boolean) => any) | undefined;
            readonly onAnimationEnd?: ((opening: boolean) => any) | undefined;
        } & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps;
        $attrs: {
            [x: string]: unknown;
        };
        $refs: {
            [x: string]: unknown;
        } & {
            detailsRef: HTMLDetailsElement;
            contentRef: HTMLDivElement;
        };
        $slots: Readonly<{
            [name: string]: import('vue').Slot<any> | undefined;
        }>;
        $root: import('vue').ComponentPublicInstance | null;
        $parent: import('vue').ComponentPublicInstance | null;
        $host: Element | null;
        $emit: ((event: "update:modelValue", value: boolean) => void) & ((event: "open") => void) & ((event: "close") => void) & ((event: "animationStart", opening: boolean) => void) & ((event: "animationEnd", opening: boolean) => void);
        $el: HTMLDetailsElement;
        $options: import('vue').ComponentOptionsBase<Readonly<{
            button?: boolean;
            clickArea?: "summary" | "button" | "summary-and-button";
            durationMin?: number;
            durationMax?: number;
            durationPerHeight?: number;
            easing?: import('.').EasingFunction;
            theme?: import('.').ColorTheme;
            breakpoints?: import('.').Breakpoints;
            scrollbarClass?: string;
            modelValue?: boolean;
        }> & Readonly<{
            "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
            onOpen?: (() => any) | undefined;
            onClose?: (() => any) | undefined;
            onAnimationStart?: ((opening: boolean) => any) | undefined;
            onAnimationEnd?: ((opening: boolean) => any) | undefined;
        }>, {
            open: () => void;
            close: () => void;
            toggle: () => void;
            isOpen: import('vue').ComputedRef<boolean>;
            isAnimating: import('vue').ComputedRef<boolean>;
        }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
            "update:modelValue": (value: boolean) => any;
            open: () => any;
            close: () => any;
            animationStart: (opening: boolean) => any;
            animationEnd: (opening: boolean) => any;
        }, string, {
            easing: import('.').EasingFunction;
            button: boolean;
            clickArea: "summary" | "button" | "summary-and-button";
            durationMin: number;
            durationMax: number;
            durationPerHeight: number;
            theme: import('.').ColorTheme;
            breakpoints: import('.').Breakpoints;
            scrollbarClass: string;
            modelValue: boolean;
        }, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & {
            beforeCreate?: (() => void) | (() => void)[];
            created?: (() => void) | (() => void)[];
            beforeMount?: (() => void) | (() => void)[];
            mounted?: (() => void) | (() => void)[];
            beforeUpdate?: (() => void) | (() => void)[];
            updated?: (() => void) | (() => void)[];
            activated?: (() => void) | (() => void)[];
            deactivated?: (() => void) | (() => void)[];
            beforeDestroy?: (() => void) | (() => void)[];
            beforeUnmount?: (() => void) | (() => void)[];
            destroyed?: (() => void) | (() => void)[];
            unmounted?: (() => void) | (() => void)[];
            renderTracked?: ((e: import('vue').DebuggerEvent) => void) | ((e: import('vue').DebuggerEvent) => void)[];
            renderTriggered?: ((e: import('vue').DebuggerEvent) => void) | ((e: import('vue').DebuggerEvent) => void)[];
            errorCaptured?: ((err: unknown, instance: import('vue').ComponentPublicInstance | null, info: string) => boolean | void) | ((err: unknown, instance: import('vue').ComponentPublicInstance | null, info: string) => boolean | void)[];
        };
        $forceUpdate: () => void;
        $nextTick: typeof import('vue').nextTick;
        $watch<T extends string | ((...args: any) => any)>(source: T, cb: T extends (...args: any) => infer R ? (...args: [R, R, import('@vue/reactivity').OnCleanup]) => any : (...args: [any, any, import('@vue/reactivity').OnCleanup]) => any, options?: import('vue').WatchOptions): import('vue').WatchStopHandle;
    } & Readonly<{
        easing: import('.').EasingFunction;
        button: boolean;
        clickArea: "summary" | "button" | "summary-and-button";
        durationMin: number;
        durationMax: number;
        durationPerHeight: number;
        theme: import('.').ColorTheme;
        breakpoints: import('.').Breakpoints;
        scrollbarClass: string;
        modelValue: boolean;
    }> & Omit<Readonly<{
        button?: boolean;
        clickArea?: "summary" | "button" | "summary-and-button";
        durationMin?: number;
        durationMax?: number;
        durationPerHeight?: number;
        easing?: import('.').EasingFunction;
        theme?: import('.').ColorTheme;
        breakpoints?: import('.').Breakpoints;
        scrollbarClass?: string;
        modelValue?: boolean;
    }> & Readonly<{
        "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
        onOpen?: (() => any) | undefined;
        onClose?: (() => any) | undefined;
        onAnimationStart?: ((opening: boolean) => any) | undefined;
        onAnimationEnd?: ((opening: boolean) => any) | undefined;
    }>, "open" | "close" | "toggle" | "isAnimating" | "isOpen" | ("easing" | "button" | "clickArea" | "durationMin" | "durationMax" | "durationPerHeight" | "theme" | "breakpoints" | "scrollbarClass" | "modelValue")> & import('vue').ShallowUnwrapRef<{
        open: () => void;
        close: () => void;
        toggle: () => void;
        isOpen: import('vue').ComputedRef<boolean>;
        isAnimating: import('vue').ComputedRef<boolean>;
    }> & {} & import('vue').ComponentCustomProperties & {} & {
        $slots: {
            summary?(_: {}): any;
            button?(_: {}): any;
            default?(_: {}): any;
        };
    }) | null;
}, HTMLDivElement>;
export default _default;
//# sourceMappingURL=App.vue.d.ts.map