import { SimpleDetails } from './index'
import 'src/styles/main.scss'

const defaultSelectors = {
  summary: '.SimpleDetailsSummary',
  button: '.SimpleDetailsButton',
  content: '.SimpleDetailsBody',
  scrollbars: { vertical: 'has-vertical-scrollbar' },
}

const mainInstance = new SimpleDetails({
  theme: 'default',
  selectors: { details: '.sd-main', ...defaultSelectors },
})
mainInstance.init()

const themes = ['default', 'dark', 'material', 'cute', 'sunny', 'blood_dragon'] as const
themes.forEach(themeId => {
  const theme = themeId.replace('_', ' ') as any
  const instance = new SimpleDetails({
    theme,
    selectors: { details: `.sd-theme-${themeId}`, ...defaultSelectors },
  })
  instance.init()
})

const programmaticInstance = new SimpleDetails({
  theme: 'material',
  selectors: { details: '.sd-programmatic', ...defaultSelectors },
})
programmaticInstance.init()

document.getElementById('btn-open-all')?.addEventListener('click', () => programmaticInstance.openAll())
document.getElementById('btn-collapse-all')?.addEventListener('click', () => programmaticInstance.collapseAll())
document.getElementById('btn-destroy')?.addEventListener('click', () => {
  programmaticInstance.destroy()
  document.getElementById('programmatic-status')!.textContent = 'Status: destroyed'
})
document.getElementById('btn-reinit')?.addEventListener('click', () => {
  programmaticInstance.init()
  document.getElementById('programmatic-status')!.textContent = 'Status: active'
})

const slowInstance = new SimpleDetails({
  theme: 'cute',
  durationMin: 800,
  durationMax: 1500,
  selectors: { details: '.sd-slow', ...defaultSelectors },
})
slowInstance.init()

const breakpointsDisabled = new SimpleDetails({
  theme: 'material',
  breakpoints: { 1024: { disabled: true } },
  selectors: { details: '.sd-bp-disabled', ...defaultSelectors },
})
breakpointsDisabled.init()

const breakpointsSpeed = new SimpleDetails({
  theme: 'dark',
  breakpoints: {
    768: { durationMin: 200, durationMax: 400, easing: 'ease-out' },
    1200: { durationMin: 100, durationMax: 200, easing: 'linear' },
  },
  selectors: { details: '.sd-bp-speed', ...defaultSelectors },
})
breakpointsSpeed.init()

const breakpointsGradual = new SimpleDetails({
  theme: 'cute',
  durationMin: 800,
  durationMax: 1500,
  breakpoints: {
    600: { durationMin: 400, durationMax: 800 },
    900: { durationMin: 200, durationMax: 400 },
    1200: { disabled: true },
  },
  selectors: { details: '.sd-bp-gradual', ...defaultSelectors },
})
breakpointsGradual.init()

Object.assign(window, {
  sdMain: mainInstance,
  sdProgrammatic: programmaticInstance,
  sdSlow: slowInstance,
})
