import type { DetailsController } from 'src/scripts/DetailsController'

export type iElementData = {
  details: HTMLDetailsElement,
  summary: HTMLElement,
  button: HTMLElement | null,
  content: HTMLElement,
  controller: DetailsController,
}

export type ColorTheme =
  'default'
  | 'dark'
  | 'material'
  | 'cute'
  | 'sunny'
  | 'blood dragon'
  | 'custom'

export type iSelectors = {
  details: string,
  summary: string,
  button: string,
  content: string,
  scrollbars: {
    vertical: string,
  }
}

export type EasingFunction = 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear'

export type BreakpointOptions = {
  disabled?: boolean
  durationMin?: number
  durationMax?: number
  durationPerHeight?: number
  easing?: EasingFunction
}

export type Breakpoints = Record<number, BreakpointOptions>

export type ClickArea = 'summary' | 'button' | 'summary-and-button'

export type iOptions = {
  clickArea: ClickArea,
  selectors: iSelectors,
  durationMin: number,
  durationMax: number,
  durationPerHeight: number,
  easing: EasingFunction,
  theme: ColorTheme,
  accordion?: boolean,
  breakpoints?: Breakpoints,
  onOpen?: () => void,
  onClose?: () => void,
  onAnimationStart?: (opening: boolean) => void,
  onAnimationEnd?: (opening: boolean) => void,
}
