import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent,
} from 'react'
import type { ColorTheme, EasingFunction, Breakpoints } from 'src/types'
import {
  calculateDuration,
  animateHeight,
  setupScrollbarStyles,
  getActiveBreakpointOptions,
  debounce,
} from 'src/scripts/helpers'

export interface SimpleDetailsProps {
  button?: boolean
  clickArea?: 'summary' | 'button' | 'summary-and-button'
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

  const [isOpen, setIsOpen] = useState(isControlled ? controlledOpen : defaultOpen)

  const detailsRef = useRef<HTMLDetailsElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<Animation | null>(null)
  const isOpeningRef = useRef(false)
  const isClosingRef = useRef(false)

  const isOpenRef = useRef(isOpen)
  isOpenRef.current = isOpen

  const callbacksRef = useRef({ onOpenChange, onOpen, onClose, onAnimationStart, onAnimationEnd })
  callbacksRef.current = { onOpenChange, onOpen, onClose, onAnimationStart, onAnimationEnd }

  const propsRef = useRef({ scrollbarClass, durationMin, durationMax, durationPerHeight, easing, breakpoints })
  propsRef.current = { scrollbarClass, durationMin, durationMax, durationPerHeight, easing, breakpoints }

  const themeClass = theme ? `sd_${theme.replace(' ', '_')}` : ''

  function getActiveOptions() {
    const p = propsRef.current
    return getActiveBreakpointOptions(
      { durationMin: p.durationMin, durationMax: p.durationMax, durationPerHeight: p.durationPerHeight, easing: p.easing },
      p.breakpoints
    )
  }

  function cancelCurrentAnimation(): void {
    if (animationRef.current) {
      animationRef.current.cancel()
      animationRef.current = null
    }
  }

  function onAnimationFinish(open: boolean): void {
    const details = detailsRef.current
    const content = contentRef.current
    if (!details || !content) return

    isOpeningRef.current = false
    isClosingRef.current = false
    animationRef.current = null

    setIsOpen(open)
    details.open = open

    details.style.height = ''
    details.style.overflow = ''

    details.classList.remove('is-opening', 'is-closing')
    content.classList.remove('is-opening', 'is-closing')

    if (open) {
      details.classList.add('open')
      content.classList.add('open')
      setupScrollbarStyles(content, propsRef.current.scrollbarClass)
    } else {
      details.classList.remove('open')
      content.classList.remove('open')
    }

    const cbs = callbacksRef.current
    cbs.onOpenChange?.(open)
    cbs.onAnimationEnd?.(open)
    if (open) {
      cbs.onOpen?.()
    } else {
      cbs.onClose?.()
    }
  }

  function onAnimationCancel(wasOpening: boolean): void {
    if (wasOpening) {
      isOpeningRef.current = false
    } else {
      isClosingRef.current = false
    }
  }

  function expand(): void {
    const details = detailsRef.current
    const content = contentRef.current
    if (!details || !content) return

    const options = getActiveOptions()

    isOpeningRef.current = true
    details.classList.add('is-opening')
    content.classList.add('is-opening')

    callbacksRef.current.onAnimationStart?.(true)

    const startHeight = details.offsetHeight
    const summaryEl = details.querySelector('.SimpleDetailsSummary') as HTMLElement
    const endHeight = summaryEl.offsetHeight + content.offsetHeight

    if (animationRef.current) {
      animationRef.current.cancel()
      animationRef.current = null
    }

    const duration = calculateDuration(startHeight, endHeight, options)

    animationRef.current = animateHeight(
      details,
      startHeight,
      endHeight,
      duration,
      options.easing ?? easing,
      () => onAnimationFinish(true),
      () => onAnimationCancel(true)
    )
  }

  function shrink(): void {
    const details = detailsRef.current
    const content = contentRef.current
    if (!details || !content) return

    const options = getActiveOptions()

    isClosingRef.current = true
    details.classList.add('is-closing')
    content.classList.add('is-closing')

    callbacksRef.current.onAnimationStart?.(false)

    const startHeight = details.offsetHeight
    const summaryEl = details.querySelector('.SimpleDetailsSummary') as HTMLElement
    const endHeight = summaryEl.offsetHeight

    if (animationRef.current) {
      animationRef.current.cancel()
      animationRef.current = null
    }

    const duration = calculateDuration(startHeight, endHeight, options)

    animationRef.current = animateHeight(
      details,
      startHeight,
      endHeight,
      duration,
      options.easing ?? easing,
      () => onAnimationFinish(false),
      () => onAnimationCancel(false)
    )
  }

  function openWithAnimation(): void {
    const details = detailsRef.current
    if (!details) return

    const startHeight = details.offsetHeight
    details.style.height = `${startHeight}px`
    details.style.overflow = 'hidden'

    details.open = true

    requestAnimationFrame(() => expand())
  }

  function closeWithAnimation(): void {
    const details = detailsRef.current
    if (!details) return

    details.style.overflow = 'hidden'
    shrink()
  }

  function openInstant(): void {
    const details = detailsRef.current
    const content = contentRef.current
    if (!details || !content) return

    details.open = true
    details.classList.add('open')
    content.classList.add('open')
    setIsOpen(true)
    callbacksRef.current.onOpenChange?.(true)
    callbacksRef.current.onOpen?.()
  }

  function closeInstant(): void {
    const details = detailsRef.current
    const content = contentRef.current
    if (!details || !content) return

    details.open = false
    details.classList.remove('open')
    content.classList.remove('open')
    setIsOpen(false)
    callbacksRef.current.onOpenChange?.(false)
    callbacksRef.current.onClose?.()
  }

  const handleToggle = useCallback((): void => {
    const options = getActiveOptions()

    if (options.disabled) {
      if (isOpenRef.current) {
        closeInstant()
      } else {
        openInstant()
      }
      return
    }

    const isAnimating = isOpeningRef.current || isClosingRef.current
    if (isAnimating) {
      cancelCurrentAnimation()
      if (isOpeningRef.current) {
        isOpeningRef.current = false
        closeWithAnimation()
      } else {
        isClosingRef.current = false
        openWithAnimation()
      }
      return
    }

    if (isOpenRef.current) {
      closeWithAnimation()
    } else {
      openWithAnimation()
    }
  }, [])

  const handleSummaryClick = useCallback((event: MouseEvent): void => {
    event.preventDefault()
    if (clickArea.includes('summary')) {
      handleToggle()
    }
  }, [clickArea, handleToggle])

  const handleButtonClick = useCallback((event: MouseEvent): void => {
    event.stopPropagation()
    if (clickArea.includes('button')) {
      handleToggle()
    }
  }, [clickArea, handleToggle])

  const openDetails = useCallback((): void => {
    if (!isOpenRef.current && !isOpeningRef.current) {
      const options = getActiveOptions()
      if (options.disabled) {
        openInstant()
      } else {
        openWithAnimation()
      }
    }
  }, [])

  const closeDetails = useCallback((): void => {
    if (isOpenRef.current && !isClosingRef.current) {
      const options = getActiveOptions()
      if (options.disabled) {
        closeInstant()
      } else {
        closeWithAnimation()
      }
    }
  }, [])

  useImperativeHandle(ref, () => ({
    open: openDetails,
    close: closeDetails,
    toggle: handleToggle,
    get isOpen() { return isOpenRef.current },
    get isAnimating() { return isOpeningRef.current || isClosingRef.current },
  }), [openDetails, closeDetails, handleToggle])

  useEffect(() => {
    if (!isControlled) return
    const isAnimating = isOpeningRef.current || isClosingRef.current
    if (controlledOpen === isOpenRef.current || isAnimating) return

    const options = getActiveOptions()
    if (options.disabled) {
      if (controlledOpen) {
        openInstant()
      } else {
        closeInstant()
      }
    } else {
      if (controlledOpen) {
        openWithAnimation()
      } else {
        closeWithAnimation()
      }
    }
  }, [controlledOpen, isControlled])

  useEffect(() => {
    const details = detailsRef.current
    const content = contentRef.current
    const initialOpen = isControlled ? controlledOpen : defaultOpen

    if (details && content && initialOpen) {
      details.open = true
      details.classList.add('open')
      content.classList.add('open')
      setupScrollbarStyles(content, scrollbarClass)
    }
  }, [])

  useEffect(() => {
    if (!breakpoints) return

    const handleResize = debounce(() => {
      const options = getActiveOptions()
      if (options.disabled && !isOpenRef.current) {
        cancelCurrentAnimation()
        openInstant()
      }
    }, 100)

    const options = getActiveOptions()
    if (options.disabled && !isOpenRef.current) {
      openInstant()
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      handleResize.cancel()
    }
  }, [breakpoints])

  useEffect(() => {
    return () => cancelCurrentAnimation()
  }, [])

  const classNames = ['SimpleDetails', themeClass, className].filter(Boolean).join(' ')

  return (
    <details
      ref={detailsRef}
      className={classNames}
      onClick={(e) => e.stopPropagation()}
    >
      <summary
        className="SimpleDetailsSummary"
        onClick={handleSummaryClick}
      >
        <span>{summary}</span>
        {button && (
          <button
            className="SimpleDetailsButton"
            role="button"
            type="button"
            onClick={handleButtonClick}
          >
            {buttonContent}
          </button>
        )}
      </summary>
      <div ref={contentRef} className="SimpleDetailsBody">
        {children}
      </div>
    </details>
  )
})

export default SimpleDetails
