import { SimpleDetails } from './index'
import 'src/styles/main.scss'

const defaultSelectors = {
  summary: '.SimpleDetailsSummary',
  button: '.SimpleDetailsButton',
  content: '.SimpleDetailsBody',
  scrollbars: { vertical: 'has-vertical-scrollbar' },
}

// 1. Default (basic) + 5. Without button + 10. Long content + 13. Initially open + 14. Nested
const mainInstance = new SimpleDetails({
  theme: 'default',
  selectors: { details: '.sd-main', ...defaultSelectors },
})
mainInstance.init()

// 2. Themes
const themes = ['default', 'dark', 'material', 'cute', 'sunny', 'blood_dragon'] as const
themes.forEach(themeId => {
  const theme = themeId.replace('_', ' ') as any
  const instance = new SimpleDetails({
    theme,
    selectors: { details: `.sd-theme-${ themeId }`, ...defaultSelectors },
  })
  instance.init()
})

// 3. Controlled state
const controlledStatusEl = document.getElementById('controlled-status')
const controlledStateText = document.getElementById('controlled-state-text')
const controlledToggleBtn = document.getElementById('btn-ctrl-toggle')

const controlledInstance = new SimpleDetails({
  theme: 'material',
  selectors: { details: '.sd-controlled', ...defaultSelectors },
  onOpen: () => {
    if (controlledStatusEl) controlledStatusEl.textContent = 'isOpen: true'
    if (controlledStateText) controlledStateText.textContent = 'open'
    if (controlledToggleBtn) controlledToggleBtn.textContent = 'Toggle (open)'
  },
  onClose: () => {
    if (controlledStatusEl) controlledStatusEl.textContent = 'isOpen: false'
    if (controlledStateText) controlledStateText.textContent = 'closed'
    if (controlledToggleBtn) controlledToggleBtn.textContent = 'Toggle (closed)'
  },
})
controlledInstance.init()

controlledToggleBtn?.addEventListener('click', () => {
  controlledInstance.elements[0]?.controller.toggle()
})

// 4. clickArea variants
new SimpleDetails({
  clickArea: 'summary',
  theme: 'dark',
  selectors: { details: '.sd-click-summary', ...defaultSelectors },
}).init()

new SimpleDetails({
  clickArea: 'button',
  theme: 'dark',
  selectors: { details: '.sd-click-button', ...defaultSelectors },
}).init()

new SimpleDetails({
  clickArea: 'summary-and-button',
  theme: 'dark',
  selectors: { details: '.sd-click-both', ...defaultSelectors },
}).init()

// 6. Animation duration
new SimpleDetails({
  theme: 'sunny',
  durationMin: 100,
  durationMax: 300,
  selectors: { details: '.sd-fast', ...defaultSelectors },
}).init()

new SimpleDetails({
  theme: 'sunny',
  durationMin: 500,
  durationMax: 2000,
  durationPerHeight: 2,
  selectors: { details: '.sd-slow-dur', ...defaultSelectors },
}).init()

// 7. Easing functions
const easings = ['linear', 'ease', 'ease-in', 'ease-out', 'ease-in-out'] as const
easings.forEach(easing => {
  new SimpleDetails({
    durationMin: 500,
    easing,
    selectors: { details: `.sd-ease-${ easing }`, ...defaultSelectors },
  }).init()
})

// 8. Programmatic control (ref)
const progStatusEl = document.getElementById('prog-status')

const updateProgStatus = () => {
  const c = progInstance.elements[0]?.controller
  if (progStatusEl && c) {
    progStatusEl.textContent = `isOpen: ${ c.isOpen }, isAnimating: ${ c.isAnimating }`
  }
}

const progInstance = new SimpleDetails({
  theme: 'material',
  selectors: { details: '.sd-programmatic', ...defaultSelectors },
  onOpen: updateProgStatus,
  onClose: updateProgStatus,
  onAnimationStart: updateProgStatus,
  onAnimationEnd: updateProgStatus,
})
progInstance.init()

document.getElementById('btn-prog-open')?.addEventListener('click', () => {
  progInstance.elements[0]?.controller.open()
})
document.getElementById('btn-prog-close')?.addEventListener('click', () => {
  progInstance.elements[0]?.controller.close()
})
document.getElementById('btn-prog-toggle')?.addEventListener('click', () => {
  progInstance.elements[0]?.controller.toggle()
})

// 9. Events
const eventsLogEl = document.getElementById('events-log')

const logEvent = (event: string) => {
  if (!eventsLogEl) return
  const tag = document.createElement('span')
  tag.className = 'event-tag'
  tag.textContent = event

  let clearBtn = eventsLogEl.querySelector<HTMLButtonElement>('.clear-btn')
  if (!clearBtn) {
    clearBtn = document.createElement('button')
    clearBtn.className = 'clear-btn'
    clearBtn.textContent = 'Clear'
    clearBtn.addEventListener('click', () => {
      eventsLogEl.querySelectorAll('.event-tag').forEach(el => el.remove())
      clearBtn!.remove()
    })
  }

  eventsLogEl.appendChild(tag)
  eventsLogEl.appendChild(clearBtn)
}

new SimpleDetails({
  theme: 'blood dragon',
  selectors: { details: '.sd-events', ...defaultSelectors },
  onOpen: () => logEvent('onOpen'),
  onClose: () => logEvent('onClose'),
  onAnimationStart: (opening) => logEvent(`onAnimationStart(${ opening })`),
  onAnimationEnd: (opening) => logEvent(`onAnimationEnd(${ opening })`),
}).init()

// 11. Fast clicks (animation cancellation)
new SimpleDetails({
  theme: 'cute',
  durationMin: 800,
  durationMax: 1500,
  selectors: { details: '.sd-slow', ...defaultSelectors },
}).init()

// 12. Breakpoints
new SimpleDetails({
  theme: 'material',
  breakpoints: { 1024: { disabled: true } },
  selectors: { details: '.sd-bp-disabled', ...defaultSelectors },
}).init()

new SimpleDetails({
  theme: 'dark',
  breakpoints: {
    768: { durationMin: 200, durationMax: 400, easing: 'ease-out' },
    1200: { durationMin: 100, durationMax: 200, easing: 'linear' },
  },
  selectors: { details: '.sd-bp-speed', ...defaultSelectors },
}).init()

new SimpleDetails({
  theme: 'cute',
  durationMin: 800,
  durationMax: 1500,
  breakpoints: {
    600: { durationMin: 400, durationMax: 800 },
    900: { durationMin: 200, durationMax: 400 },
    1200: { disabled: true },
  },
  selectors: { details: '.sd-bp-gradual', ...defaultSelectors },
}).init()

Object.assign(window, {
  sdMain: mainInstance,
  sdControlled: controlledInstance,
  sdProg: progInstance
})
