import { toMerged } from 'es-toolkit'
import type { iElementData, iOptions, iSelectors } from 'src/types/index.d'
import { calculateDuration, animateElement, setupScrollbarStyles } from './utils/animation'
import { updateElementsData, updateDetailsStyles } from './utils/dom'
import { getActiveBreakpointOptions, debounce, type AnimationOptions } from 'src/scripts/helpers'

export class SimpleDetails {
  private static readonly optionsDefault: iOptions = {
    preferButtonIfExist: true,
    selectors: {
      details: '.SimpleDetails',
      summary: '.SimpleDetailsSummary',
      button: '.SimpleDetailsButton',
      content: '.SimpleDetailsBody',
      scrollbars: {
        vertical: 'has-vertical-scrollbar',
      },
    },
    durationMin: 333,
    durationMax: 1000,
    durationPerHeight: 0.5,
    easing: 'ease-in-out',
    theme: 'default',
    breakpoints: undefined,
  }

  public elements: iElementData[] = []
  public options: iOptions
  public selectors: iSelectors

  private readonly onClick: (event: MouseEvent) => void
  private readonly onResize: () => void

  constructor(optionsCustom?: Partial<iOptions>) {
    this.options = toMerged(SimpleDetails.optionsDefault, optionsCustom ?? {}) as iOptions
    this.selectors = this.options.selectors
    this.onClick = this.handleClick.bind(this)
    this.onResize = debounce(this.handleResize.bind(this), 100)
  }

  public init(): void {
    this.updateListeners()
    this.updateElements()
    this.checkDisabledState()
  }

  public updateElements(): void {
    const details = Array.from(document.body.querySelectorAll<HTMLDetailsElement>(this.selectors.details))
    if (details.length > 0) {
      this.elements = updateElementsData(details, this.selectors)
      this.elements.forEach((elementData) => {
        elementData.details.classList.add(`sd_${ this.options.theme.replace(' ', '_') }`)
      })
    }
  }

  public openAll(): void {
    this.elements.forEach((element) => {
      if (!element.parameters.isOpen) this.expand(element)
    })
  }

  public collapseAll(): void {
    this.elements.forEach((element) => {
      if (element.parameters.isOpen) this.shrink(element)
    })
  }

  public destroy(): void {
    window.removeEventListener('resize', this.onResize)
    document.removeEventListener('click', this.onClick)
    this.elements.forEach((data) => {
      if (data.parameters.animation) {
        data.parameters.animation.cancel()
      }
    })
    this.elements = []
  }

  private getActiveOptions(): AnimationOptions & { disabled: boolean } {
    const baseOptions: AnimationOptions = {
      durationMin: this.options.durationMin,
      durationMax: this.options.durationMax,
      durationPerHeight: this.options.durationPerHeight,
      easing: this.options.easing
    }
    return getActiveBreakpointOptions(baseOptions, this.options.breakpoints)
  }

  private expand(data: iElementData): void {
    const options = this.getActiveOptions()

    data.parameters.isOpening = true
    data.details.classList.add('is-opening')
    data.content.classList.add('is-opening')

    const startHeight = `${ data.details.offsetHeight }px`
    const endHeight = `${ data.summary.offsetHeight + data.content.offsetHeight }px`

    if (data.parameters.animation) data.parameters.animation.cancel()

    data.parameters.animation = animateElement(
      data.details,
      startHeight,
      endHeight,
      calculateDuration(data.details.offsetHeight, data.summary.offsetHeight + data.content.offsetHeight, options),
      options.easing ?? this.options.easing,
      () => this.onAnimationFinish(data, true),
      () => (data.parameters.isOpening = false)
    )
  }

  private checkDisabledState(): void {
    const options = this.getActiveOptions()
    if (options.disabled) {
      this.elements.forEach((element) => {
        if (!element.parameters.isOpen) {
          this.openInstant(element)
        }
      })
    }
  }

  private openInstant(data: iElementData): void {
    data.details.open = true
    data.parameters.isOpen = true
    updateDetailsStyles(data.details, true)
    updateDetailsStyles(data.content, true)
    setupScrollbarStyles(data.details, this.selectors)
  }

  private handleClick(event: MouseEvent): void {
    const target = event.target as HTMLElement
    const condition = target.closest(this.selectors.summary) || target.closest(this.selectors.button)

    if (condition && !target.closest('a[href]')) {
      event.preventDefault()
      const summary = target.closest(this.selectors.summary)
      const data = this.elements.find((d) => d.summary === summary)
      if (data) {
        const options = this.getActiveOptions()

        if (options.disabled) {
          if (data.parameters.isOpen) {
            data.details.open = false
            data.parameters.isOpen = false
            updateDetailsStyles(data.details, false)
            updateDetailsStyles(data.content, false)
          } else {
            this.openInstant(data)
          }
          return
        }

        data.details.style.overflow = 'hidden'
        if (!data.parameters.isOpen) this.open(data)
        else if (data.parameters.isOpen) this.shrink(data)
      }
    }
  }

  private handleResize(): void {
    this.checkDisabledState()
  }

  private onAnimationFinish(data: iElementData, open: boolean): void {
    data.details.open = open
    data.parameters.isOpen = open
    data.parameters.animation = null
    data.parameters.isClosing = false
    data.parameters.isOpening = false
    data.details.style.height = data.details.style.overflow = ''
    setupScrollbarStyles(data.details, this.selectors)
    updateDetailsStyles(data.details, open)
    updateDetailsStyles(data.content, open)
    data.content.classList.remove('is-closing', 'is-opening')
    data.details.classList.remove('is-closing', 'is-opening')
  }

  private open(data: iElementData): void {
    data.details.style.height = `${ data.details.offsetHeight }px`
    data.details.open = true
    requestAnimationFrame(() => this.expand(data))
  }

  private shrink(data: iElementData): void {
    const options = this.getActiveOptions()

    data.parameters.isClosing = true
    data.details.classList.add('is-closing')
    data.content.classList.add('is-closing')

    const startHeight = `${ data.details.offsetHeight }px`
    const endHeight = `${ data.summary.offsetHeight }px`

    if (data.parameters.animation) data.parameters.animation.cancel()

    data.parameters.animation = animateElement(
      data.details,
      startHeight,
      endHeight,
      calculateDuration(data.details.offsetHeight, data.summary.offsetHeight, options),
      options.easing ?? this.options.easing,
      () => this.onAnimationFinish(data, false),
      () => (data.parameters.isClosing = false)
    )
  }

  private updateListeners(): void {
    window.removeEventListener('resize', this.onResize)
    document.removeEventListener('click', this.onClick)

    window.addEventListener('resize', this.onResize)
    document.addEventListener('click', this.onClick)
  }
}
