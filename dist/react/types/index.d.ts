export type iElementData = {
  details: HTMLDetailsElement,
  summary: HTMLElement,
  button: HTMLElement | null,
  content: HTMLElement,
  parameters: {
    isOpen: boolean,
    isClosing: boolean,
    isOpening: boolean,
    animation?: Animation | null
  }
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

// Настройки которые можно переопределить через breakpoints
export type BreakpointOptions = {
  disabled?: boolean
  durationMin?: number
  durationMax?: number
  durationPerHeight?: number
  easing?: EasingFunction
}

// Breakpoints: ключ - ширина экрана (min-width), значение - переопределяемые настройки
export type Breakpoints = Record<number, BreakpointOptions>

export type iOptions = {
  preferButtonIfExist: boolean,
  selectors: iSelectors,
  durationMin: number,
  durationMax: number,
  durationPerHeight: number,
  easing: EasingFunction,
  theme: ColorTheme,
  breakpoints?: Breakpoints
}
