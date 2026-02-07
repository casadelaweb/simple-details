import { ReactNode } from 'react';
import { ColorTheme, EasingFunction, Breakpoints } from './types';
export interface SimpleDetailsProps {
    button?: boolean;
    clickArea?: 'summary' | 'button' | 'summary-and-button';
    durationMin?: number;
    durationMax?: number;
    durationPerHeight?: number;
    easing?: EasingFunction;
    theme?: ColorTheme;
    breakpoints?: Breakpoints;
    scrollbarClass?: string;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    onOpen?: () => void;
    onClose?: () => void;
    onAnimationStart?: (opening: boolean) => void;
    onAnimationEnd?: (opening: boolean) => void;
    children?: ReactNode;
    summary?: ReactNode;
    buttonContent?: ReactNode;
    className?: string;
}
export interface SimpleDetailsRef {
    open: () => void;
    close: () => void;
    toggle: () => void;
    isOpen: boolean;
    isAnimating: boolean;
}
declare const SimpleDetails: import('react').ForwardRefExoticComponent<SimpleDetailsProps & import('react').RefAttributes<SimpleDetailsRef>>;
export default SimpleDetails;
//# sourceMappingURL=SimpleDetails.d.ts.map