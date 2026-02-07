import { iSelectors } from '../../types/index.d';
import { AnimationOptions } from '../../scripts/helpers';
export declare function calculateDuration(startHeight: number, endHeight: number, options: AnimationOptions): number;
export declare function animateElement(element: HTMLElement, startHeight: string, endHeight: string, duration: number, easing: string, onFinish: () => void, onCancel: () => void): Animation;
export declare function setupScrollbarStyles(element: HTMLElement, selectors: iSelectors): void;
//# sourceMappingURL=animation.d.ts.map