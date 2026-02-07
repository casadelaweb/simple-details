<template>
  <details ref="detailsRef"
           :class="['SimpleDetails', styles]"
           @click.stop>
    <summary class="SimpleDetailsSummary"
             @click.prevent="handleSummaryClick">
      <span>
        <slot name="summary" />
      </span>
      <button v-if="props.button"
              class="SimpleDetailsButton"
              role="button"
              type="button"
              @click.stop="handleToggle">
        <slot name="button" />
      </button>
    </summary>
    <div ref="contentRef" class="SimpleDetailsBody">
      <slot name="default" />
    </div>
  </details>
</template>

<script lang="ts" setup>
import { computed, ref, onMounted, onUnmounted, useTemplateRef, watch } from 'vue'
import type { ColorTheme, EasingFunction, Breakpoints } from 'src/types'
import {
  calculateDuration,
  animateHeight,
  setupScrollbarStyles,
  getActiveBreakpointOptions,
  debounce
} from 'src/scripts/helpers'

const props = withDefaults(
  defineProps<{
    button?: boolean
    clickArea?: 'summary' | 'button' | 'summary-and-button'
    durationMin?: number
    durationMax?: number
    durationPerHeight?: number
    easing?: EasingFunction
    theme?: ColorTheme
    breakpoints?: Breakpoints
    scrollbarClass?: string
    modelValue?: boolean
  }>(),
  {
    button: true,
    clickArea: 'summary-and-button',
    durationMin: 333,
    durationMax: 1000,
    durationPerHeight: 0.5,
    easing: 'ease-in-out',
    theme: 'default',
    breakpoints: undefined,
    scrollbarClass: 'has-vertical-scrollbar',
    modelValue: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'open': []
  'close': []
  'animationStart': [opening: boolean]
  'animationEnd': [opening: boolean]
}>()

const isOpen = ref(props.modelValue)
const isOpening = ref(false)
const isClosing = ref(false)
const currentAnimation = ref<Animation | null>(null)

const detailsRef = useTemplateRef<HTMLDetailsElement>('detailsRef')
const contentRef = useTemplateRef<HTMLElement>('contentRef')

const styles = computed(() => {
  if (props.theme) {
    return `sd_${ props.theme.replace(' ', '_') }`
  }
  return ''
})

const isAnimating = computed(() => isOpening.value || isClosing.value)

const baseAnimationOptions = computed(() => ({
  durationMin: props.durationMin,
  durationMax: props.durationMax,
  durationPerHeight: props.durationPerHeight,
  easing: props.easing
}))

function getActiveOptions() {
  return getActiveBreakpointOptions(baseAnimationOptions.value, props.breakpoints)
}

function cancelCurrentAnimation(): void {
  if (currentAnimation.value) {
    currentAnimation.value.cancel()
    currentAnimation.value = null
  }
}

function onAnimationFinish(open: boolean): void {
  if (!detailsRef.value || !contentRef.value) return

  isOpening.value = false
  isClosing.value = false
  currentAnimation.value = null

  isOpen.value = open
  detailsRef.value.open = open

  detailsRef.value.style.height = ''
  detailsRef.value.style.overflow = ''

  detailsRef.value.classList.remove('is-opening', 'is-closing')
  contentRef.value.classList.remove('is-opening', 'is-closing')

  if (open) {
    detailsRef.value.classList.add('open')
    contentRef.value.classList.add('open')
    setupScrollbarStyles(contentRef.value, props.scrollbarClass)
  } else {
    detailsRef.value.classList.remove('open')
    contentRef.value.classList.remove('open')
  }

  emit('update:modelValue', open)
  emit('animationEnd', open)
  if (open) {
    emit('open')
  } else {
    emit('close')
  }
}

function onAnimationCancel(wasOpening: boolean): void {
  if (wasOpening) {
    isOpening.value = false
  } else {
    isClosing.value = false
  }
}

function expand(): void {
  if (!detailsRef.value || !contentRef.value) return

  const options = getActiveOptions()

  isOpening.value = true
  detailsRef.value.classList.add('is-opening')
  contentRef.value.classList.add('is-opening')

  emit('animationStart', true)

  const startHeight = detailsRef.value.offsetHeight
  const summaryEl = detailsRef.value.querySelector('.SimpleDetailsSummary') as HTMLElement
  const endHeight = summaryEl.offsetHeight + contentRef.value.offsetHeight

  if (currentAnimation.value) {
    currentAnimation.value.cancel()
    currentAnimation.value = null
  }

  const duration = calculateDuration(startHeight, endHeight, options)

  currentAnimation.value = animateHeight(
    detailsRef.value,
    startHeight,
    endHeight,
    duration,
    options.easing ?? props.easing,
    () => onAnimationFinish(true),
    () => onAnimationCancel(true)
  )
}

function shrink(): void {
  if (!detailsRef.value || !contentRef.value) return

  const options = getActiveOptions()

  isClosing.value = true
  detailsRef.value.classList.add('is-closing')
  contentRef.value.classList.add('is-closing')

  emit('animationStart', false)

  const startHeight = detailsRef.value.offsetHeight
  const summaryEl = detailsRef.value.querySelector('.SimpleDetailsSummary') as HTMLElement
  const endHeight = summaryEl.offsetHeight

  if (currentAnimation.value) {
    currentAnimation.value.cancel()
    currentAnimation.value = null
  }

  const duration = calculateDuration(startHeight, endHeight, options)

  currentAnimation.value = animateHeight(
    detailsRef.value,
    startHeight,
    endHeight,
    duration,
    options.easing ?? props.easing,
    () => onAnimationFinish(false),
    () => onAnimationCancel(false)
  )
}

function openWithAnimation(): void {
  if (!detailsRef.value) return

  const startHeight = detailsRef.value.offsetHeight
  detailsRef.value.style.height = `${ startHeight }px`
  detailsRef.value.style.overflow = 'hidden'

  detailsRef.value.open = true

  requestAnimationFrame(() => expand())
}

function closeWithAnimation(): void {
  if (!detailsRef.value) return

  detailsRef.value.style.overflow = 'hidden'
  shrink()
}

function openInstant(): void {
  if (!detailsRef.value || !contentRef.value) return
  detailsRef.value.open = true
  detailsRef.value.classList.add('open')
  contentRef.value.classList.add('open')
  isOpen.value = true
  emit('update:modelValue', true)
  emit('open')
}

function closeInstant(): void {
  if (!detailsRef.value || !contentRef.value) return
  detailsRef.value.open = false
  detailsRef.value.classList.remove('open')
  contentRef.value.classList.remove('open')
  isOpen.value = false
  emit('update:modelValue', false)
  emit('close')
}

function handleToggle(): void {
  const options = getActiveOptions()

  if (options.disabled) {
    if (isOpen.value) {
      closeInstant()
    } else {
      openInstant()
    }
    return
  }

  if (isAnimating.value) {
    cancelCurrentAnimation()
    if (isOpening.value) {
      isOpening.value = false
      closeWithAnimation()
    } else {
      isClosing.value = false
      openWithAnimation()
    }
    return
  }

  if (isOpen.value) {
    closeWithAnimation()
  } else {
    openWithAnimation()
  }
}

function handleSummaryClick(event: MouseEvent): void {
  event.preventDefault()
  if (props.clickArea.includes('summary')) {
    handleToggle()
  }
}

const handleResize = debounce(() => {
  if (!props.breakpoints) return

  const options = getActiveOptions()

  if (options.disabled && !isOpen.value) {
    cancelCurrentAnimation()
    openInstant()
  }
}, 100)

function openDetails(): void {
  if (!isOpen.value && !isOpening.value) {
    const options = getActiveOptions()
    if (options.disabled) {
      openInstant()
    } else {
      openWithAnimation()
    }
  }
}

function closeDetails(): void {
  if (isOpen.value && !isClosing.value) {
    const options = getActiveOptions()
    if (options.disabled) {
      closeInstant()
    } else {
      closeWithAnimation()
    }
  }
}

function toggle(): void {
  handleToggle()
}

defineExpose({
  open: openDetails,
  close: closeDetails,
  toggle,
  isOpen: computed(() => isOpen.value),
  isAnimating
})

watch(() => props.modelValue, (newValue) => {
  if (newValue !== isOpen.value && !isAnimating.value) {
    const options = getActiveOptions()
    if (options.disabled) {
      if (newValue) {
        openInstant()
      } else {
        closeInstant()
      }
    } else {
      if (newValue) {
        openWithAnimation()
      } else {
        closeWithAnimation()
      }
    }
  }
})

onMounted(() => {
  if (detailsRef.value && contentRef.value && props.modelValue) {
    detailsRef.value.open = true
    detailsRef.value.classList.add('open')
    contentRef.value.classList.add('open')
    setupScrollbarStyles(contentRef.value, props.scrollbarClass)
  }

  if (props.breakpoints) {
    window.addEventListener('resize', handleResize)
    const options = getActiveOptions()
    if (options.disabled && !isOpen.value) {
      openInstant()
    }
  }
})

onUnmounted(() => {
  cancelCurrentAnimation()
  if (props.breakpoints) {
    window.removeEventListener('resize', handleResize)
  }
})
</script>

<style lang="sass">
@forward "../styles/main"
</style>
