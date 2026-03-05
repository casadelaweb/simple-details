import { describe, test, expect, vi, beforeEach, beforeAll, afterAll } from 'vitest'
import { DetailsController } from 'src/scripts/DetailsController'
import type { DetailsControllerOptions } from 'src/scripts/DetailsController'

// happy-dom doesn't implement Web Animations API — define it manually
let originalAnimate: typeof HTMLElement.prototype.animate
beforeAll(() => {
  originalAnimate = HTMLElement.prototype.animate
  HTMLElement.prototype.animate = vi.fn()
})
afterAll(() => {
  HTMLElement.prototype.animate = originalAnimate
})

function createMockAnimation(): Animation {
  return {
    cancel: vi.fn(),
    onfinish: null,
    oncancel: null,
  } as unknown as Animation
}

function createElements() {
  const details = document.createElement('details') as HTMLDetailsElement
  const summary = document.createElement('summary')
  const content = document.createElement('div')
  const button = document.createElement('button')
  details.appendChild(summary)
  details.appendChild(content)
  return { details, summary, content, button }
}

function defaultGetOptions() {
  return { durationMin: 300, durationMax: 1000, durationPerHeight: 0.5, disabled: false }
}

function createController(overrides: Partial<DetailsControllerOptions> = {}) {
  const els = createElements()
  const options: DetailsControllerOptions = {
    details: els.details,
    summary: els.summary,
    content: els.content,
    getOptions: defaultGetOptions,
    getScrollbarClass: () => 'has-scrollbar',
    ...overrides,
  }
  const controller = new DetailsController(options)
  return { controller, ...els }
}

describe('constructor', () => {
  test('initializes closed by default', () => {
    const { controller, details } = createController()
    expect(controller.isOpen).toBe(false)
    expect(details.open).toBe(false)
    expect(details.classList.contains('open')).toBe(false)
  })

  test('initializes open when initialOpen=true', () => {
    const { controller, details, content } = createController({ initialOpen: true })
    expect(controller.isOpen).toBe(true)
    expect(details.open).toBe(true)
    expect(details.classList.contains('open')).toBe(true)
    expect(content.classList.contains('open')).toBe(true)
  })

  test('sets aria-expanded on button initially (closed)', () => {
    const els = createElements()
    createController({ ...els, button: els.button })
    expect(els.button.getAttribute('aria-expanded')).toBe('false')
  })

  test('sets aria-expanded on button initially (open)', () => {
    const els = createElements()
    createController({ ...els, button: els.button, initialOpen: true })
    expect(els.button.getAttribute('aria-expanded')).toBe('true')
  })

  test('works without button', () => {
    expect(() => createController()).not.toThrow()
  })
})

describe('openInstant', () => {
  test('sets isOpen and DOM state', () => {
    const { controller, details, content } = createController()
    controller.openInstant()
    expect(controller.isOpen).toBe(true)
    expect(details.open).toBe(true)
    expect(details.classList.contains('open')).toBe(true)
    expect(content.classList.contains('open')).toBe(true)
  })

  test('calls onOpen callback', () => {
    const onOpen = vi.fn()
    const { controller } = createController({ callbacks: { onOpen } })
    controller.openInstant()
    expect(onOpen).toHaveBeenCalledOnce()
  })

  test('calls onOpenChange with true', () => {
    const onOpenChange = vi.fn()
    const { controller } = createController({ callbacks: { onOpenChange } })
    controller.openInstant()
    expect(onOpenChange).toHaveBeenCalledWith(true)
  })

  test('calls onStateChange with correct state', () => {
    const onStateChange = vi.fn()
    const { controller } = createController({ callbacks: { onStateChange } })
    controller.openInstant()
    expect(onStateChange).toHaveBeenCalledWith({ isOpen: true, isOpening: false, isClosing: false })
  })

  test('updates aria-expanded on button', () => {
    const els = createElements()
    const { controller } = createController({ ...els, button: els.button })
    controller.openInstant()
    expect(els.button.getAttribute('aria-expanded')).toBe('true')
  })
})

describe('closeInstant', () => {
  test('sets isOpen=false and removes DOM classes', () => {
    const { controller, details, content } = createController({ initialOpen: true })
    controller.closeInstant()
    expect(controller.isOpen).toBe(false)
    expect(details.open).toBe(false)
    expect(details.classList.contains('open')).toBe(false)
    expect(content.classList.contains('open')).toBe(false)
  })

  test('calls onClose callback', () => {
    const onClose = vi.fn()
    const { controller } = createController({ initialOpen: true, callbacks: { onClose } })
    controller.closeInstant()
    expect(onClose).toHaveBeenCalledOnce()
  })

  test('calls onOpenChange with false', () => {
    const onOpenChange = vi.fn()
    const { controller } = createController({ initialOpen: true, callbacks: { onOpenChange } })
    controller.closeInstant()
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  test('updates aria-expanded on button', () => {
    const els = createElements()
    const { controller } = createController({ ...els, button: els.button, initialOpen: true })
    controller.closeInstant()
    expect(els.button.getAttribute('aria-expanded')).toBe('false')
  })
})

describe('toggle (disabled mode)', () => {
  const disabledGetOptions = () => ({
    durationMin: 300, durationMax: 1000, durationPerHeight: 0.5, disabled: true,
  })

  test('opens instantly when closed and disabled', () => {
    const { controller } = createController({ getOptions: disabledGetOptions })
    controller.toggle()
    expect(controller.isOpen).toBe(true)
  })

  test('closes instantly when open and disabled', () => {
    const { controller } = createController({ getOptions: disabledGetOptions, initialOpen: true })
    controller.toggle()
    expect(controller.isOpen).toBe(false)
  })
})

describe('toggle (animated mode)', () => {
  let mockAnimation: Animation

  beforeEach(() => {
    mockAnimation = createMockAnimation()
    vi.mocked(HTMLElement.prototype.animate).mockReturnValue(mockAnimation)
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => { cb(0); return 0 })
  })

  test('calls animate when opening', () => {
    const { controller, details } = createController()
    controller.toggle()
    expect(details.open).toBe(true)
    expect(HTMLElement.prototype.animate).toHaveBeenCalled()
  })

  test('calls animate when closing', () => {
    const { controller } = createController({ initialOpen: true })
    controller.toggle()
    expect(HTMLElement.prototype.animate).toHaveBeenCalled()
  })

  test('calls onAnimationStart on open', () => {
    const onAnimationStart = vi.fn()
    const { controller } = createController({ callbacks: { onAnimationStart } })
    controller.toggle()
    expect(onAnimationStart).toHaveBeenCalledWith(true)
  })

  test('calls onAnimationStart on close', () => {
    const onAnimationStart = vi.fn()
    const { controller } = createController({ initialOpen: true, callbacks: { onAnimationStart } })
    controller.toggle()
    expect(onAnimationStart).toHaveBeenCalledWith(false)
  })

  test('finish animation triggers onOpen and sets isOpen=true', () => {
    const onOpen = vi.fn()
    const { controller } = createController({ callbacks: { onOpen } })
    controller.toggle()
    ;(mockAnimation as any).onfinish()
    expect(onOpen).toHaveBeenCalledOnce()
    expect(controller.isOpen).toBe(true)
  })

  test('finish animation triggers onClose and sets isOpen=false', () => {
    const onClose = vi.fn()
    const { controller } = createController({ initialOpen: true, callbacks: { onClose } })
    controller.toggle()
    ;(mockAnimation as any).onfinish()
    expect(onClose).toHaveBeenCalledOnce()
    expect(controller.isOpen).toBe(false)
  })

  test('finish animation calls onAnimationEnd', () => {
    const onAnimationEnd = vi.fn()
    const { controller } = createController({ callbacks: { onAnimationEnd } })
    controller.toggle()
    ;(mockAnimation as any).onfinish()
    expect(onAnimationEnd).toHaveBeenCalledWith(true)
  })

  test('cancel animation resets isOpening flag', () => {
    const onStateChange = vi.fn()
    const { controller } = createController({ callbacks: { onStateChange } })
    controller.toggle()
    onStateChange.mockClear()
    ;(mockAnimation as any).oncancel()
    expect(onStateChange).toHaveBeenCalledWith({ isOpen: false, isOpening: false, isClosing: false })
  })
})

describe('open / close guards', () => {
  let mockAnimation: Animation

  beforeEach(() => {
    mockAnimation = createMockAnimation()
    vi.mocked(HTMLElement.prototype.animate).mockReturnValue(mockAnimation)
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => { cb(0); return 0 })
  })

  test('open() does nothing if already open', () => {
    const { controller } = createController({ initialOpen: true })
    vi.mocked(HTMLElement.prototype.animate).mockClear()
    controller.open()
    expect(HTMLElement.prototype.animate).not.toHaveBeenCalled()
  })

  test('close() does nothing if already closed', () => {
    const { controller } = createController()
    vi.mocked(HTMLElement.prototype.animate).mockClear()
    controller.close()
    expect(HTMLElement.prototype.animate).not.toHaveBeenCalled()
  })

  test('open() animates when closed', () => {
    const { controller } = createController()
    controller.open()
    expect(HTMLElement.prototype.animate).toHaveBeenCalled()
  })

  test('close() animates when open', () => {
    const { controller } = createController({ initialOpen: true })
    controller.close()
    expect(HTMLElement.prototype.animate).toHaveBeenCalled()
  })
})

describe('cancelAnimation', () => {
  test('cancels existing animation', () => {
    const mockAnim = createMockAnimation()
    vi.mocked(HTMLElement.prototype.animate).mockReturnValue(mockAnim)
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => { cb(0); return 0 })

    const { controller } = createController()
    controller.toggle()
    controller.cancelAnimation()

    expect(mockAnim.cancel).toHaveBeenCalledOnce()
  })

  test('does not throw when no animation', () => {
    const { controller } = createController()
    expect(() => controller.cancelAnimation()).not.toThrow()
  })
})

describe('destroy', () => {
  test('cancels animation on destroy', () => {
    const mockAnim = createMockAnimation()
    vi.mocked(HTMLElement.prototype.animate).mockReturnValue(mockAnim)
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => { cb(0); return 0 })

    const { controller } = createController()
    controller.toggle()
    controller.destroy()

    expect(mockAnim.cancel).toHaveBeenCalled()
  })
})

describe('isAnimating getters', () => {
  beforeEach(() => {
    vi.mocked(HTMLElement.prototype.animate).mockReturnValue(createMockAnimation())
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => { cb(0); return 0 })
  })

  test('isOpening is true during open animation', () => {
    const { controller } = createController()
    controller.toggle()
    expect(controller.isOpening).toBe(true)
    expect(controller.isAnimating).toBe(true)
  })

  test('isClosing is true during close animation', () => {
    const { controller } = createController({ initialOpen: true })
    controller.toggle()
    expect(controller.isClosing).toBe(true)
    expect(controller.isAnimating).toBe(true)
  })
})
