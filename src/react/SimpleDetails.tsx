import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  type ReactNode,
  type MouseEvent,
} from 'react'
import type { ColorTheme, EasingFunction, Breakpoints, ClickArea } from 'src/types'
import { getActiveBreakpointOptions, debounce } from 'src/scripts/helpers'
import { DetailsController } from 'src/scripts/DetailsController'

export interface SimpleDetailsProps {
  button?: boolean
  clickArea?: ClickArea
  durationMin?: number
  durationMax?: number
  durationPerHeight?: number
  easing?: EasingFunction
  theme?: ColorTheme
  breakpoints?: Breakpoints
  scrollbarClass?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onOpen?: () => void
  onClose?: () => void
  onAnimationStart?: (opening: boolean) => void
  onAnimationEnd?: (opening: boolean) => void
  children?: ReactNode
  summary?: ReactNode
  buttonContent?: ReactNode
  className?: string
}

export interface SimpleDetailsRef {
  open: () => void
  close: () => void
  toggle: () => void
  isOpen: boolean
  isAnimating: boolean
}

const SimpleDetails = forwardRef<SimpleDetailsRef, SimpleDetailsProps>(function SimpleDetails(
  {
    button = true,
    clickArea = 'summary-and-button',
    durationMin = 333,
    durationMax = 1000,
    durationPerHeight = 0.5,
    easing = 'ease-in-out',
    theme = 'default',
    breakpoints,
    scrollbarClass = 'has-vertical-scrollbar',
    open: controlledOpen,
    defaultOpen = false,
    onOpenChange,
    onOpen,
    onClose,
    onAnimationStart,
    onAnimationEnd,
    children,
    summary,
    buttonContent,
    className,
  },
  ref
) {
  const isControlled = controlledOpen !== undefined

  const detailsRef = useRef<HTMLDetailsElement>(null)
  const summaryRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const controllerRef = useRef<DetailsController | null>(null)

  const callbacksRef = useRef({ onOpenChange, onOpen, onClose, onAnimationStart, onAnimationEnd })
  callbacksRef.current = { onOpenChange, onOpen, onClose, onAnimationStart, onAnimationEnd }

  const propsRef = useRef({
    scrollbarClass,
    durationMin,
    durationMax,
    durationPerHeight,
    easing,
    breakpoints,
    clickArea
  })
  propsRef.current = {
    scrollbarClass,
    durationMin,
    durationMax,
    durationPerHeight,
    easing,
    breakpoints,
    clickArea
  }

  const themeClass = theme ? `sd_${ theme.replace(' ', '_') }` : ''

  function getActiveOptions() {
    const p = propsRef.current
    return getActiveBreakpointOptions(
      {
        durationMin: p.durationMin,
        durationMax: p.durationMax,
        durationPerHeight: p.durationPerHeight,
        easing: p.easing
      },
      p.breakpoints
    )
  }

  const handleSummaryClick = useCallback((event: MouseEvent): void => {
    event.preventDefault()
    const { clickArea } = propsRef.current
    if (clickArea === 'summary' || clickArea === 'summary-and-button') {
      controllerRef.current?.toggle()
    }
  }, [])

  const handleButtonClick = useCallback((event: MouseEvent): void => {
    event.stopPropagation()
    const { clickArea } = propsRef.current
    if (clickArea === 'button' || clickArea === 'summary-and-button') {
      controllerRef.current?.toggle()
    }
  }, [])

  useImperativeHandle(ref, () => ({
    open: () => controllerRef.current?.open(),
    close: () => controllerRef.current?.close(),
    toggle: () => controllerRef.current?.toggle(),
    get isOpen() {
      return controllerRef.current?.isOpen ?? false
    },
    get isAnimating() {
      return controllerRef.current?.isAnimating ?? false
    },
  }), [])

  useEffect(() => {
    const details = detailsRef.current
    const summaryEl = summaryRef.current
    const content = contentRef.current
    if (!details || !summaryEl || !content) return

    const initialOpen = isControlled ? controlledOpen : defaultOpen

    const controller = new DetailsController({
      details,
      content,
      summary: summaryEl,
      button: buttonRef.current,
      getOptions: getActiveOptions,
      getScrollbarClass: () => propsRef.current.scrollbarClass,
      initialOpen: initialOpen ?? false,
      callbacks: {
        onOpenChange: (open) => callbacksRef.current.onOpenChange?.(open),
        onOpen: () => callbacksRef.current.onOpen?.(),
        onClose: () => callbacksRef.current.onClose?.(),
        onAnimationStart: (opening) => callbacksRef.current.onAnimationStart?.(opening),
        onAnimationEnd: (opening) => callbacksRef.current.onAnimationEnd?.(opening),
      },
    })

    controllerRef.current = controller

    return () => {
      controller.destroy()
      controllerRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!isControlled) return
    const controller = controllerRef.current
    if (!controller || controlledOpen === controller.isOpen || controller.isAnimating) return

    const options = getActiveOptions()
    if (options.disabled) {
      if (controlledOpen) controller.openInstant()
      else controller.closeInstant()
    } else {
      if (controlledOpen) controller.openWithAnimation()
      else controller.closeWithAnimation()
    }
  }, [controlledOpen, isControlled])

  useEffect(() => {
    if (!breakpoints) return

    const handleResize = debounce(() => {
      const controller = controllerRef.current
      if (!controller) return
      const options = getActiveOptions()
      if (options.disabled && !controller.isOpen) {
        controller.cancelAnimation()
        controller.openInstant()
      }
    }, 100)

    const controller = controllerRef.current
    if (controller) {
      const options = getActiveOptions()
      if (options.disabled && !controller.isOpen) {
        controller.openInstant()
      }
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      handleResize.cancel()
    }
  }, [breakpoints])

  const classNames = ['SimpleDetails', themeClass, className].filter(Boolean).join(' ')

  return (
    <details
      ref={ detailsRef }
      className={ classNames }
      onClick={ (e) => e.stopPropagation() }
    >
      <summary
        ref={ summaryRef as any }
        className="SimpleDetailsSummary"
        onClick={ handleSummaryClick }
      >
        <span>{ summary }</span>
        { button && (
          <button
            ref={ buttonRef }
            className="SimpleDetailsButton"
            role="button"
            type="button"
            onClick={ handleButtonClick }
          >
            { buttonContent }
          </button>
        ) }
      </summary>
      <div ref={ contentRef } className="SimpleDetailsBody">
        { children }
      </div>
    </details>
  )
})

export default SimpleDetails
