import { describe, test, expect, beforeEach } from 'vitest'
import {
  calculateDuration,
  getActiveBreakpointOptions,
  setupScrollbarStyles
} from 'src/scripts/helpers'

describe('calculateDuration', () => {
  test('returns durationMin when heights are equal', () => {
    const result = calculateDuration(100, 100, {
      durationMin: 300,
      durationMax: 1000,
      durationPerHeight: 0.5
    })
    expect(result).toBe(300)
  })

  test('scales with height difference', () => {
    // 300 + 400 * 0.5 = 500
    const result = calculateDuration(0, 400, {
      durationMin: 300,
      durationMax: 1000,
      durationPerHeight: 0.5
    })
    expect(result).toBe(500)
  })

  test('uses absolute difference (closing vs opening)', () => {
    const opening = calculateDuration(50, 250, {
      durationMin: 300,
      durationMax: 1000,
      durationPerHeight: 0.5
    })
    const closing = calculateDuration(250, 50, {
      durationMin: 300,
      durationMax: 1000,
      durationPerHeight: 0.5
    })
    expect(opening).toBe(closing)
  })

  test('clamps to durationMax', () => {
    const result = calculateDuration(0, 5000, {
      durationMin: 300,
      durationMax: 1000,
      durationPerHeight: 1
    })
    expect(result).toBe(1000)
  })

  test('clamps to durationMin', () => {
    const result = calculateDuration(0, 10, {
      durationMin: 500,
      durationMax: 1000,
      durationPerHeight: 0
    })
    expect(result).toBe(500)
  })
})

describe('getActiveBreakpointOptions', () => {
  const base = {
    durationMin: 300,
    durationMax: 1000,
    durationPerHeight: 0.5,
    easing: 'ease-in-out' as const
  }

  beforeEach(() => {
    Object.defineProperty(window, 'innerWidth', { value: 1024, configurable: true, writable: true })
  })

  test('returns base options with disabled=false when no breakpoints', () => {
    const result = getActiveBreakpointOptions(base)
    expect(result.durationMin).toBe(300)
    expect(result.disabled).toBe(false)
  })

  test('applies breakpoint when window width matches', () => {
    Object.defineProperty(window, 'innerWidth', { value: 1200, configurable: true, writable: true })
    const result = getActiveBreakpointOptions(base, {
      1024: { durationMin: 100, durationMax: 200 },
    })
    expect(result.durationMin).toBe(100)
    expect(result.durationMax).toBe(200)
  })

  test('does not apply breakpoint when window is narrower', () => {
    Object.defineProperty(window, 'innerWidth', { value: 800, configurable: true, writable: true })
    const result = getActiveBreakpointOptions(base, {
      1024: { durationMin: 100 },
    })
    expect(result.durationMin).toBe(300)
  })

  test('applies multiple breakpoints in order', () => {
    Object.defineProperty(window, 'innerWidth', { value: 1400, configurable: true, writable: true })
    const result = getActiveBreakpointOptions(base, {
      768: { durationMin: 200 },
      1200: { durationMin: 100 },
    })
    expect(result.durationMin).toBe(100)
  })

  test('sets disabled=true from breakpoint', () => {
    Object.defineProperty(window, 'innerWidth', { value: 1200, configurable: true, writable: true })
    const result = getActiveBreakpointOptions(base, {
      1024: { disabled: true },
    })
    expect(result.disabled).toBe(true)
  })

  test('preserves base options not overridden by breakpoint', () => {
    Object.defineProperty(window, 'innerWidth', { value: 1200, configurable: true, writable: true })
    const result = getActiveBreakpointOptions(base, {
      1024: { durationMin: 50 },
    })
    expect(result.durationMax).toBe(1000)
    expect(result.durationPerHeight).toBe(0.5)
  })
})

describe('setupScrollbarStyles', () => {
  test('adds class when content overflows', () => {
    const el = document.createElement('div')
    Object.defineProperty(el, 'scrollHeight', { get: () => 500, configurable: true })
    Object.defineProperty(el, 'clientHeight', { get: () => 200, configurable: true })

    setupScrollbarStyles(el, 'has-scrollbar')

    expect(el.classList.contains('has-scrollbar')).toBe(true)
  })

  test('removes class when content fits', () => {
    const el = document.createElement('div')
    el.classList.add('has-scrollbar')
    Object.defineProperty(el, 'scrollHeight', { get: () => 100, configurable: true })
    Object.defineProperty(el, 'clientHeight', { get: () => 200, configurable: true })

    setupScrollbarStyles(el, 'has-scrollbar')

    expect(el.classList.contains('has-scrollbar')).toBe(false)
  })
})
