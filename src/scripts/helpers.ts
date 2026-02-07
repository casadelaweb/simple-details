import { debounce as esDebounce, clamp, sortBy } from 'es-toolkit'
import type { EasingFunction, Breakpoints } from 'src/types'

export interface AnimationOptions {
  durationMin: number
  durationMax: number
  durationPerHeight: number
  easing?: EasingFunction
  disabled?: boolean
}

export function calculateDuration(
  startHeight: number,
  endHeight: number,
  options: AnimationOptions
): number {
  const heightDiff = Math.abs(endHeight - startHeight)
  const calculatedDuration = options.durationMin + heightDiff * options.durationPerHeight
  return clamp(calculatedDuration, options.durationMin, options.durationMax)
}

export function animateHeight(
  element: HTMLElement,
  startHeight: number,
  endHeight: number,
  duration: number,
  easing: EasingFunction,
  onFinish: () => void,
  onCancel?: () => void
): Animation {
  const animation = element.animate(
    { height: [`${ startHeight }px`, `${ endHeight }px`] },
    { duration, easing }
  )
  animation.onfinish = onFinish
  animation.oncancel = onCancel ?? null
  return animation
}

export function setupScrollbarStyles(
  element: HTMLElement,
  scrollbarClass: string = 'has-vertical-scrollbar'
): void {
  const hasVerticalScrollbar = element.scrollHeight > element.clientHeight
  element.classList.toggle(scrollbarClass, hasVerticalScrollbar)
}

export function getActiveBreakpointOptions<T extends AnimationOptions>(
  baseOptions: T,
  breakpoints?: Breakpoints
): T & { disabled: boolean } {
  const result: T & { disabled: boolean } = { ...baseOptions, disabled: false }

  if (!breakpoints || typeof window === 'undefined') {
    return result
  }

  const breakpointEntries = Object.entries(breakpoints).map(([width, options]) => ({
    width: Number(width),
    options
  }))
  const sortedBreakpoints = sortBy(breakpointEntries, ['width'])

  const windowWidth = window.innerWidth

  for (const { width, options } of sortedBreakpoints) {
    if (windowWidth >= width) {
      Object.assign(result, options)
    }
  }

  return result
}

export function debounce<T extends (...args: any[]) => void>(
  fn: T,
  delay: number
) {
  return esDebounce(fn, delay)
}

export { clamp, sortBy } from 'es-toolkit'
