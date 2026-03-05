import { AnimationOptions } from './helpers';
export interface DetailsCallbacks {
    onStateChange?: (state: {
        isOpen: boolean;
        isOpening: boolean;
        isClosing: boolean;
    }) => void;
    onOpenChange?: (open: boolean) => void;
    onOpen?: () => void;
    onClose?: () => void;
    onAnimationStart?: (opening: boolean) => void;
    onAnimationEnd?: (opening: boolean) => void;
}
export interface DetailsControllerOptions {
    details: HTMLDetailsElement;
    content: HTMLElement;
    summary: HTMLElement;
    button?: HTMLElement | null;
    getOptions: () => AnimationOptions & {
        disabled: boolean;
    };
    getScrollbarClass: () => string;
    callbacks?: DetailsCallbacks;
    initialOpen?: boolean;
}
export declare class DetailsController {
    private _animation;
    private readonly details;
    private readonly content;
    private readonly summary;
    private readonly button;
    private readonly getOptions;
    private readonly getScrollbarClass;
    private readonly callbacks;
    constructor(options: DetailsControllerOptions);
    private _isOpen;
    get isOpen(): boolean;
    private _isOpening;
    get isOpening(): boolean;
    private _isClosing;
    get isClosing(): boolean;
    get isAnimating(): boolean;
    cancelAnimation(): void;
    openWithAnimation(): void;
    closeWithAnimation(): void;
    openInstant(): void;
    closeInstant(): void;
    toggle(): void;
    open(): void;
    close(): void;
    destroy(): void;
    private updateButtonAria;
    private notifyState;
    private onAnimationFinish;
    private onAnimationCancel;
    private expand;
    private shrink;
}
//# sourceMappingURL=DetailsController.d.ts.map