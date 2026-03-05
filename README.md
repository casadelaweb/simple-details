# simple-details

Lightweight animated `<details>` / accordion component for **Vanilla JS**, **Vue 3**, and **React**.

- Smooth height animation via Web Animations API
- 6 built-in color themes
- Responsive breakpoints — change animation speed or disable per screen size
- Accordion mode
- Scrollbar-aware body styling
- Full TypeScript support
- Zero dependencies (only [es-toolkit](https://es-toolkit.slash.page/) as a utility layer)

---

## Installation

```bash
npm install simple-details
```

---

## Styles

Import the full bundle (all themes included):

```js
import 'simple-details/styles'
```

Or import a single theme:

```js
import 'simple-details/styles/themes/default'
import 'simple-details/styles/themes/dark'
import 'simple-details/styles/themes/material'
import 'simple-details/styles/themes/cute'
import 'simple-details/styles/themes/sunny'
import 'simple-details/styles/themes/blood-dragon'
```

---

## Vanilla JS

### HTML structure

```html
<details class="SimpleDetails">
  <summary class="SimpleDetailsSummary">
    <span>Title</span>
    <button class="SimpleDetailsButton" type="button">▼</button>
  </summary>
  <div class="SimpleDetailsBody">
    Content goes here.
  </div>
</details>
```

The `<button>` inside summary is optional (see [`clickArea`](#clickarea)).

### Basic usage

```js
import { SimpleDetails } from 'simple-details'

const instance = new SimpleDetails({
  theme: 'default',
  selectors: {
    details: '.SimpleDetails',
    summary: '.SimpleDetailsSummary',
    button: '.SimpleDetailsButton',
    content: '.SimpleDetailsBody',
    scrollbars: { vertical: 'has-vertical-scrollbar' },
  },
})

instance.init()
```

### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `selectors` | `iSelectors` | see below | CSS selectors used to find elements |
| `theme` | `ColorTheme` | `'default'` | Color theme |
| `clickArea` | `ClickArea` | `'summary-and-button'` | Which area responds to clicks |
| `durationMin` | `number` | `333` | Minimum animation duration, ms |
| `durationMax` | `number` | `1000` | Maximum animation duration, ms |
| `durationPerHeight` | `number` | `0.5` | Duration added per pixel of height difference |
| `easing` | `EasingFunction` | `'ease-in-out'` | CSS easing function |
| `accordion` | `boolean` | `false` | Only one element open at a time |
| `breakpoints` | `Breakpoints` | `undefined` | Responsive overrides |
| `onOpen` | `() => void` | — | Fired when element finishes opening |
| `onClose` | `() => void` | — | Fired when element finishes closing |
| `onAnimationStart` | `(opening: boolean) => void` | — | Fired when animation starts |
| `onAnimationEnd` | `(opening: boolean) => void` | — | Fired when animation ends |

Default selectors:

```js
{
  details: '.SimpleDetails',
  summary: '.SimpleDetailsSummary',
  button: '.SimpleDetailsButton',
  content: '.SimpleDetailsBody',
  scrollbars: { vertical: 'has-vertical-scrollbar' },
}
```

### Instance methods

```js
instance.init()         // Initialize (find elements, attach listeners)
instance.openAll()      // Open all elements with animation
instance.collapseAll()  // Close all elements with animation
instance.destroy()      // Remove listeners and clean up
```

### Initially open

Add the `open` attribute to the `<details>` element:

```html
<details class="SimpleDetails" open>
  ...
</details>
```

### Accordion mode

```js
const instance = new SimpleDetails({
  accordion: true,
  selectors: { details: '.accordion-item', ... },
})
instance.init()
```

Opening any element will automatically close the currently open one.

---

## Vue 3

```js
import { SimpleDetails } from 'simple-details/vue'
```

### Basic usage

```vue
<SimpleDetails>
  <template #summary>Title</template>
  <template #button>▼</template>
  <template #default>
    Content goes here.
  </template>
</SimpleDetails>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `boolean` | `false` | Open state (v-model) |
| `button` | `boolean` | `true` | Show the toggle button |
| `clickArea` | `ClickArea` | `'summary-and-button'` | Which area responds to clicks |
| `theme` | `ColorTheme` | `'default'` | Color theme |
| `durationMin` | `number` | `333` | Minimum animation duration, ms |
| `durationMax` | `number` | `1000` | Maximum animation duration, ms |
| `durationPerHeight` | `number` | `0.5` | Duration added per pixel of height difference |
| `easing` | `EasingFunction` | `'ease-in-out'` | CSS easing function |
| `breakpoints` | `Breakpoints` | `undefined` | Responsive overrides |
| `scrollbarClass` | `string` | `'has-vertical-scrollbar'` | Class added when content overflows |

### Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `boolean` | Emitted on open/close (used by v-model) |
| `open` | — | Fired when element finishes opening |
| `close` | — | Fired when element finishes closing |
| `animationStart` | `opening: boolean` | Fired when animation starts |
| `animationEnd` | `opening: boolean` | Fired when animation ends |

### Exposed ref API

```vue
<SimpleDetails ref="detailsRef">...</SimpleDetails>
```

```js
detailsRef.value?.open()       // Open with animation
detailsRef.value?.close()      // Close with animation
detailsRef.value?.toggle()     // Toggle with animation
detailsRef.value?.isOpen       // boolean
detailsRef.value?.isAnimating  // boolean
```

### Controlled state (v-model)

```vue
<script setup>
import { ref } from 'vue'
const isOpen = ref(false)
</script>

<template>
  <button @click="isOpen = !isOpen">Toggle</button>
  <SimpleDetails v-model="isOpen">
    <template #summary>Title</template>
    <template #default>Content</template>
  </SimpleDetails>
</template>
```

### Accordion with `useAccordion`

```js
import { useAccordion } from 'simple-details/vue'
```

```vue
<script setup>
const { models } = useAccordion(3)
</script>

<template>
  <SimpleDetails v-model="models[0]">
    <template #summary>Item 1</template>
    <template #default>Content 1</template>
  </SimpleDetails>
  <SimpleDetails v-model="models[1]">
    <template #summary>Item 2</template>
    <template #default>Content 2</template>
  </SimpleDetails>
  <SimpleDetails v-model="models[2]">
    <template #summary>Item 3</template>
    <template #default>Content 3</template>
  </SimpleDetails>
</template>
```

---

## React

```js
import { SimpleDetails } from 'simple-details/react'
```

### Basic usage

```jsx
<SimpleDetails summary="Title" buttonContent="▼">
  Content goes here.
</SimpleDetails>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | — | Controlled open state |
| `defaultOpen` | `boolean` | `false` | Initial open state (uncontrolled) |
| `onOpenChange` | `(open: boolean) => void` | — | Fired on open/close |
| `summary` | `ReactNode` | — | Summary content |
| `buttonContent` | `ReactNode` | — | Button content |
| `button` | `boolean` | `true` | Show the toggle button |
| `clickArea` | `ClickArea` | `'summary-and-button'` | Which area responds to clicks |
| `theme` | `ColorTheme` | `'default'` | Color theme |
| `durationMin` | `number` | `333` | Minimum animation duration, ms |
| `durationMax` | `number` | `1000` | Maximum animation duration, ms |
| `durationPerHeight` | `number` | `0.5` | Duration added per pixel of height difference |
| `easing` | `EasingFunction` | `'ease-in-out'` | CSS easing function |
| `breakpoints` | `Breakpoints` | `undefined` | Responsive overrides |
| `scrollbarClass` | `string` | `'has-vertical-scrollbar'` | Class added when content overflows |
| `onOpen` | `() => void` | — | Fired when element finishes opening |
| `onClose` | `() => void` | — | Fired when element finishes closing |
| `onAnimationStart` | `(opening: boolean) => void` | — | Fired when animation starts |
| `onAnimationEnd` | `(opening: boolean) => void` | — | Fired when animation ends |
| `className` | `string` | — | Additional CSS class |

### Ref API

```jsx
const ref = useRef(null)

<SimpleDetails ref={ref}>...</SimpleDetails>

ref.current?.open()       // Open with animation
ref.current?.close()      // Close with animation
ref.current?.toggle()     // Toggle with animation
ref.current?.isOpen       // boolean
ref.current?.isAnimating  // boolean
```

### Controlled state

```jsx
const [isOpen, setIsOpen] = useState(false)

<SimpleDetails open={isOpen} onOpenChange={setIsOpen} summary="Title">
  Content
</SimpleDetails>
```

### Accordion with `useAccordion`

```js
import { useAccordion } from 'simple-details/react'
```

```jsx
function App() {
  const { getHandlers } = useAccordion(3)

  return (
    <>
      <SimpleDetails {...getHandlers(0)} summary="Item 1">Content 1</SimpleDetails>
      <SimpleDetails {...getHandlers(1)} summary="Item 2">Content 2</SimpleDetails>
      <SimpleDetails {...getHandlers(2)} summary="Item 3">Content 3</SimpleDetails>
    </>
  )
}
```

---

## Common options

### `clickArea`

Controls which part of the summary triggers the toggle.

| Value | Behavior |
|-------|----------|
| `'summary-and-button'` | Clicking anywhere on the summary or button toggles (default) |
| `'summary'` | Only the summary text area responds to clicks |
| `'button'` | Only the button responds to clicks |

### `theme` (ColorTheme)

| Value | Description |
|-------|-------------|
| `'default'` | Light theme |
| `'dark'` | Dark theme |
| `'material'` | Material Design style |
| `'cute'` | Playful pastel theme |
| `'sunny'` | Warm yellow theme |
| `'blood dragon'` | Red-dark neon theme |
| `'custom'` | No built-in styles — use your own CSS |

### `easing` (EasingFunction)

`'ease'` · `'ease-in'` · `'ease-out'` · `'ease-in-out'` · `'linear'`

### `breakpoints`

Override any animation option at specific viewport widths. Options are applied when `window.innerWidth >= breakpoint`.

```js
breakpoints: {
  768: { durationMin: 200, durationMax: 400, easing: 'ease-out' },
  1200: { durationMin: 100, durationMax: 200, easing: 'linear' },
  1600: { disabled: true },
}
```

`BreakpointOptions`:

| Key | Type | Description |
|-----|------|-------------|
| `disabled` | `boolean` | Disable animation (element always open, no toggle) |
| `durationMin` | `number` | Override minimum duration |
| `durationMax` | `number` | Override maximum duration |
| `durationPerHeight` | `number` | Override duration-per-height factor |
| `easing` | `EasingFunction` | Override easing function |

---

## Custom CSS

Add `theme="custom"` and style the component with CSS variables:

```css
.SimpleDetails {
  --sd_background: #fff;
  --sd_border: 1px solid #e0e0e0;
  --sd_border-radius: 8px;
  --sd_summary-padding: 12px 16px;
  --sd_body-padding: 0 16px 16px;
  --sd_bodyMaxHeight: 480px;
}
```

---

## TypeScript

All types are exported from each entry point:

```ts
import type {
  EasingFunction,
  ColorTheme,
  ClickArea,
  Breakpoints,
  BreakpointOptions,
} from 'simple-details'        // or 'simple-details/vue' / 'simple-details/react'
```
