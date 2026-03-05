import { toMerged } from 'es-toolkit'
import type { iElementData, iOptions, iSelectors } from 'src/types/index.d'
import { getActiveBreakpointOptions, debounce, type AnimationOptions } from 'src/scripts/helpers'
import { DetailsController } from 'src/scripts/DetailsController'

export class SimpleDetails {
  private static readonly optionsDefault: iOptions = {
    clickArea: 'summary-and-button',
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
    accordion: false,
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
    this.elements.forEach((el) => el.controller.destroy())

    const detailsEls = Array.from(
      document.body.querySelectorAll<HTMLDetailsElement>(this.selectors.details)
    )

    this.elements = detailsEls.map((detailsEl) => {
      const summary = detailsEl.querySelector<HTMLElement>(this.selectors.summary)
      const content = detailsEl.querySelector<HTMLElement>(this.selectors.content)
      const button = detailsEl.querySelector<HTMLElement>(this.selectors.button)

      if (!summary || !content) {
        throw new Error(`SimpleDetails: Missing required elements (summary or content) in ${ detailsEl }`)
      }

      detailsEl.classList.add(`sd_${ this.options.theme.replace(' ', '_') }`)

      const isOpen = detailsEl.classList.contains('open') || detailsEl.hasAttribute('open')

      const controller = new DetailsController({
        details: detailsEl,
        content,
        summary,
        button,
        getOptions: () => this.getActiveOptions(),
        getScrollbarClass: () => this.selectors.scrollbars.vertical,
        initialOpen: isOpen,
        callbacks: {
          onOpen: () => {
            if (this.options.accordion) {
              this.elements
                .filter((el) => el.controller !== controller && el.controller.isOpen)
                .forEach((el) => el.controller.close())
            }
            this.options.onOpen?.()
          },
          onClose: this.options.onClose,
          onAnimationStart: this.options.onAnimationStart,
          onAnimationEnd: this.options.onAnimationEnd,
        },
      })

      return { details: detailsEl, summary, button, content, controller }
    })
  }

  public openAll(): void {
    this.elements.forEach((el) => el.controller.open())
  }

  public collapseAll(): void {
    this.elements.forEach((el) => el.controller.close())
  }

  public destroy(): void {
    window.removeEventListener('resize', this.onResize)
    document.removeEventListener('click', this.onClick)
    this.elements.forEach((el) => el.controller.destroy())
    this.elements = []
  }

  private getActiveOptions(): AnimationOptions & { disabled: boolean } {
    return getActiveBreakpointOptions(
      {
        durationMin: this.options.durationMin,
        durationMax: this.options.durationMax,
        durationPerHeight: this.options.durationPerHeight,
        easing: this.options.easing,
      },
      this.options.breakpoints,
    )
  }

  private checkDisabledState(): void {
    const options = this.getActiveOptions()
    if (options.disabled) {
      this.elements.forEach((el) => {
        if (!el.controller.isOpen) el.controller.openInstant()
      })
    }
  }

  private handleClick(event: MouseEvent): void {
    const target = event.target as HTMLElement
    const summaryEl = target.closest<HTMLElement>(this.selectors.summary)
    const buttonEl = target.closest<HTMLElement>(this.selectors.button)

    if (!summaryEl && !buttonEl) return
    if (target.closest('a[href]')) return

    event.preventDefault()

    const { clickArea } = this.options
    if (summaryEl && !buttonEl && !(clickArea === 'summary' || clickArea === 'summary-and-button')) return
    if (buttonEl && !(clickArea === 'button' || clickArea === 'summary-and-button')) return

    const summary = summaryEl ?? buttonEl!.closest<HTMLElement>(this.selectors.summary)
    const data = this.elements.find((d) => d.summary === summary)
    if (!data) return

    data.controller.toggle()
  }

  private handleResize(): void {
    this.checkDisabledState()
  }

  private updateListeners(): void {
    window.removeEventListener('resize', this.onResize)
    document.removeEventListener('click', this.onClick)

    window.addEventListener('resize', this.onResize)
    document.addEventListener('click', this.onClick)
  }
}
