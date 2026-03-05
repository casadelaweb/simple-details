import { EasingFunction, Breakpoints } from '../types';
export interface AnimationOptions {
    durationMin: number;
    durationMax: number;
    durationPerHeight: number;
    easing?: EasingFunction;
    disabled?: boolean;
}
export declare function calculateDuration(startHeight: number, endHeight: number, options: AnimationOptions): number;
export declare function animateHeight(element: HTMLElement, startHeight: number, endHeight: number, duration: number, easing: EasingFunction, onFinish: () => void, onCancel?: () => void): Animation;
export declare function setupScrollbarStyles(element: HTMLElement, scrollbarClass?: string): void;
export declare function getActiveBreakpointOptions<T extends AnimationOptions>(baseOptions: T, breakpoints?: Breakpoints): T & {
    disabled: boolean;
};
export declare function debounce<T extends (...args: any[]) => void>(fn: T, delay: number): import('es-toolkit').DebouncedFunction<T>;
export { clamp, sortBy } from 'es-toolkit';
//# sourceMappingURL=helpers.d.ts.map