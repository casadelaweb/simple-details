import {
  calculateDuration,
  animateHeight,
  setupScrollbarStyles,
  type AnimationOptions,
} from './helpers'

export interface DetailsCallbacks {
  onStateChange?: (state: { isOpen: boolean; isOpening: boolean; isClosing: boolean }) => void
  onOpenChange?: (open: boolean) => void
  onOpen?: () => void
  onClose?: () => void
  onAnimationStart?: (opening: boolean) => void
  onAnimationEnd?: (opening: boolean) => void
}

export interface DetailsControllerOptions {
  details: HTMLDetailsElement
  content: HTMLElement
  summary: HTMLElement
  button?: HTMLElement | null
  getOptions: () => AnimationOptions & { disabled: boolean }
  getScrollbarClass: () => string
  callbacks?: DetailsCallbacks
  initialOpen?: boolean
}

export class DetailsController {
  private _animation: Animation | null = null
  private readonly details: HTMLDetailsElement
  private readonly content: HTMLElement
  private readonly summary: HTMLElement
  private readonly button: HTMLElement | null | undefined
  private readonly getOptions: () => AnimationOptions & { disabled: boolean }
  private readonly getScrollbarClass: () => string
  private readonly callbacks: DetailsCallbacks

  constructor(options: DetailsControllerOptions) {
    this.details = options.details
    this.content = options.content
    this.summary = options.summary
    this.button = options.button
    this.getOptions = options.getOptions
    this.getScrollbarClass = options.getScrollbarClass
    this.callbacks = options.callbacks ?? {}

    const initialOpen = options.initialOpen ?? false
    this.button?.setAttribute('aria-expanded', String(initialOpen))

    if (initialOpen) {
      this._isOpen = true
      this.details.open = true
      this.details.classList.add('open')
      this.content.classList.add('open')
      setupScrollbarStyles(this.content, this.getScrollbarClass())
    }
  }

  private _isOpen = false

  get isOpen() {
    return this._isOpen
  }

  private _isOpening = false

  get isOpening() {
    return this._isOpening
  }

  private _isClosing = false

  get isClosing() {
    return this._isClosing
  }

  get isAnimating() {
    return this._isOpening || this._isClosing
  }

  public cancelAnimation(): void {
    if (this._animation) {
      this._animation.cancel()
      this._animation = null
    }
  }

  public openWithAnimation(): void {
    const startHeight = this.details.offsetHeight
    this.details.style.height = `${ startHeight }px`
    this.details.style.overflow = 'hidden'
    this.details.open = true
    requestAnimationFrame(() => this.expand())
  }

  public closeWithAnimation(): void {
    this.details.style.overflow = 'hidden'
    this.shrink()
  }

  public openInstant(): void {
    this._isOpen = true
    this.details.open = true
    this.details.classList.add('open')
    this.content.classList.add('open')
    setupScrollbarStyles(this.content, this.getScrollbarClass())
    this.updateButtonAria(true)
    this.notifyState()
    this.callbacks.onOpenChange?.(true)
    this.callbacks.onOpen?.()
  }

  public closeInstant(): void {
    this._isOpen = false
    this.details.open = false
    this.details.classList.remove('open')
    this.content.classList.remove('open')
    this.updateButtonAria(false)
    this.notifyState()
    this.callbacks.onOpenChange?.(false)
    this.callbacks.onClose?.()
  }

  public toggle(): void {
    const options = this.getOptions()

    if (options.disabled) {
      if (this._isOpen) {
        this.closeInstant()
      } else {
        this.openInstant()
      }
      return
    }

    if (this.isAnimating) {
      this.cancelAnimation()
      if (this._isOpening) {
        this._isOpening = false
        this.closeWithAnimation()
      } else {
        this._isClosing = false
        this.openWithAnimation()
      }
      return
    }

    if (this._isOpen) {
      this.closeWithAnimation()
    } else {
      this.openWithAnimation()
    }
  }

  public open(): void {
    if (!this._isOpen && !this._isOpening) {
      const options = this.getOptions()
      if (options.disabled) {
        this.openInstant()
      } else {
        this.openWithAnimation()
      }
    }
  }

  public close(): void {
    if (this._isOpen && !this._isClosing) {
      const options = this.getOptions()
      if (options.disabled) {
        this.closeInstant()
      } else {
        this.closeWithAnimation()
      }
    }
  }

  public destroy(): void {
    this.cancelAnimation()
  }

  private updateButtonAria(open: boolean): void {
    this.button?.setAttribute('aria-expanded', String(open))
  }

  private notifyState(): void {
    this.callbacks.onStateChange?.({
      isOpen: this._isOpen,
      isOpening: this._isOpening,
      isClosing: this._isClosing,
    })
  }

  private onAnimationFinish(open: boolean): void {
    this._isOpening = false
    this._isClosing = false
    this._animation = null
    this._isOpen = open

    this.details.open = open
    this.details.style.height = ''
    this.details.style.overflow = ''
    this.details.classList.remove('is-opening', 'is-closing')
    this.content.classList.remove('is-opening', 'is-closing')

    if (open) {
      this.details.classList.add('open')
      this.content.classList.add('open')
      setupScrollbarStyles(this.content, this.getScrollbarClass())
    } else {
      this.details.classList.remove('open')
      this.content.classList.remove('open')
    }

    this.updateButtonAria(open)
    this.notifyState()
    this.callbacks.onOpenChange?.(open)
    this.callbacks.onAnimationEnd?.(open)
    if (open) {
      this.callbacks.onOpen?.()
    } else {
      this.callbacks.onClose?.()
    }
  }

  private onAnimationCancel(wasOpening: boolean): void {
    if (wasOpening) {
      this._isOpening = false
    } else {
      this._isClosing = false
    }
    this.notifyState()
  }

  private expand(): void {
    const options = this.getOptions()

    this._isOpening = true
    this.details.classList.add('is-opening')
    this.content.classList.add('is-opening')
    this.notifyState()
    this.callbacks.onAnimationStart?.(true)

    const startHeight = this.details.offsetHeight
    const endHeight = this.summary.offsetHeight + this.content.offsetHeight

    this.cancelAnimation()

    this._animation = animateHeight(
      this.details,
      startHeight,
      endHeight,
      calculateDuration(startHeight, endHeight, options),
      options.easing ?? 'ease-in-out',
      () => this.onAnimationFinish(true),
      () => this.onAnimationCancel(true),
    )
  }

  private shrink(): void {
    const options = this.getOptions()

    this._isClosing = true
    this.details.classList.add('is-closing')
    this.content.classList.add('is-closing')
    this.notifyState()
    this.callbacks.onAnimationStart?.(false)

    const startHeight = this.details.offsetHeight
    const endHeight = this.summary.offsetHeight

    this.cancelAnimation()

    this._animation = animateHeight(
      this.details,
      startHeight,
      endHeight,
      calculateDuration(startHeight, endHeight, options),
      options.easing ?? 'ease-in-out',
      () => this.onAnimationFinish(false),
      () => this.onAnimationCancel(false),
    )
  }
}
