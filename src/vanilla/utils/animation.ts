import type { iSelectors } from 'src/types/index.d'
import {
  calculateDuration as calcDuration,
  animateHeight,
  setupScrollbarStyles as setupScrollbar,
  type AnimationOptions
} from 'src/scripts/helpers'

export function calculateDuration(
  startHeight: number,
  endHeight: number,
  options: AnimationOptions
): number {
  return calcDuration(startHeight, endHeight, options)
}

export function animateElement(
  element: HTMLElement,
  startHeight: string,
  endHeight: string,
  duration: number,
  easing: string,
  onFinish: () => void,
  onCancel: () => void
): Animation {
  return animateHeight(
    element,
    parseInt(startHeight),
    parseInt(endHeight),
    duration,
    easing as any,
    onFinish,
    onCancel
  )
}

export function setupScrollbarStyles(element: HTMLElement, selectors: iSelectors): void {
  setupScrollbar(element, selectors.scrollbars.vertical)
}
