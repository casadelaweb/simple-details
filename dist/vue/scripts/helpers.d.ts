import { EasingFunction, Breakpoints } from '../types';
export interface AnimationOptions {
    durationMin: number;
    durationMax: number;
    durationPerHeight: number;
    easing?: EasingFunction;
    disabled?: boolean;
}
/**
 * Вычисляет длительность анимации на основе разницы высот.
 * Использует clamp из es-toolkit для ограничения значения.
 */
export declare function calculateDuration(startHeight: number, endHeight: number, options: AnimationOptions): number;
/**
 * Анимирует высоту элемента с помощью Web Animations API
 */
export declare function animateHeight(element: HTMLElement, startHeight: number, endHeight: number, duration: number, easing: EasingFunction, onFinish: () => void, onCancel?: () => void): Animation;
/**
 * Проверяет и устанавливает класс вертикального скроллбара
 */
export declare function setupScrollbarStyles(element: HTMLElement, scrollbarClass?: string): void;
/**
 * Получает активные настройки на основе текущей ширины экрана и breakpoints.
 * Breakpoints применяются по принципу mobile-first (min-width).
 * Использует sortBy из es-toolkit для сортировки.
 */
export declare function getActiveBreakpointOptions<T extends AnimationOptions>(baseOptions: T, breakpoints?: Breakpoints): T & {
    disabled: boolean;
};
/**
 * Debounce обёртка над es-toolkit debounce.
 * Возвращает функцию с методами cancel() и flush().
 */
export declare function debounce<T extends (...args: any[]) => void>(fn: T, delay: number): import('es-toolkit').DebouncedFunction<T>;
export { clamp, sortBy } from 'es-toolkit';
//# sourceMappingURL=helpers.d.ts.map