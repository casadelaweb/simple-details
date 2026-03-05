<template>
  <details ref="detailsRef"
           :class="['SimpleDetails', styles]"
           @click.stop>
    <summary ref="summaryRef"
             class="SimpleDetailsSummary"
             @click.prevent="handleSummaryClick">
      <span>
        <slot name="summary" />
      </span>
      <button v-if="props.button"
              ref="buttonRef"
              class="SimpleDetailsButton"
              role="button"
              type="button"
              @click.stop="handleButtonClick">
        <slot name="button" />
      </button>
    </summary>
    <div ref="contentRef" class="SimpleDetailsBody">
      <slot name="default" />
    </div>
  </details>
</template>

<script lang="ts" setup>
import { computed, ref, onMounted, onUnmounted, useTemplateRef, watch, shallowRef } from 'vue'
import type { ColorTheme, EasingFunction, Breakpoints, ClickArea } from 'src/types'
import { getActiveBreakpointOptions, debounce } from 'src/scripts/helpers'
import { DetailsController } from 'src/scripts/DetailsController'

const props = withDefaults(
  defineProps<{
    button?: boolean
    clickArea?: ClickArea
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
    modelValue: false,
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

const controller = shallowRef<DetailsController | null>(null)

const detailsRef = useTemplateRef<HTMLDetailsElement>('detailsRef')
const summaryRef = useTemplateRef<HTMLElement>('summaryRef')
const contentRef = useTemplateRef<HTMLElement>('contentRef')
const buttonRef = useTemplateRef<HTMLButtonElement>('buttonRef')

const styles = computed(() => {
  if (props.theme) {
    return `sd_${ props.theme.replace(' ', '_') }`
  }
  return ''
})

const isAnimating = computed(() => isOpening.value || isClosing.value)

function getActiveOptions() {
  return getActiveBreakpointOptions(
    {
      durationMin: props.durationMin,
      durationMax: props.durationMax,
      durationPerHeight: props.durationPerHeight,
      easing: props.easing,
    },
    props.breakpoints
  )
}

function handleSummaryClick(event: MouseEvent): void {
  event.preventDefault()
  if (props.clickArea === 'summary' || props.clickArea === 'summary-and-button') {
    controller.value?.toggle()
  }
}

function handleButtonClick(): void {
  if (props.clickArea === 'button' || props.clickArea === 'summary-and-button') {
    controller.value?.toggle()
  }
}

const handleResize = debounce(() => {
  if (!props.breakpoints) return
  const options = getActiveOptions()
  if (options.disabled && !isOpen.value) {
    controller.value?.cancelAnimation()
    controller.value?.openInstant()
  }
}, 100)

defineExpose({
  open: () => controller.value?.open(),
  close: () => controller.value?.close(),
  toggle: () => controller.value?.toggle(),
  isOpen: computed(() => isOpen.value),
  isAnimating,
})

watch(() => props.modelValue, (newValue) => {
  const c = controller.value
  if (!c || newValue === isOpen.value || isAnimating.value) return
  const options = getActiveOptions()
  if (options.disabled) {
    if (newValue) c.openInstant()
    else c.closeInstant()
  } else {
    if (newValue) c.openWithAnimation()
    else c.closeWithAnimation()
  }
})

onMounted(() => {
  const c = new DetailsController({
    details: detailsRef.value!,
    content: contentRef.value!,
    summary: summaryRef.value!,
    button: buttonRef.value,
    getOptions: getActiveOptions,
    getScrollbarClass: () => props.scrollbarClass,
    initialOpen: props.modelValue,
    callbacks: {
      onStateChange: (state) => {
        isOpen.value = state.isOpen
        isOpening.value = state.isOpening
        isClosing.value = state.isClosing
      },
      onOpenChange: (open) => emit('update:modelValue', open),
      onOpen: () => emit('open'),
      onClose: () => emit('close'),
      onAnimationStart: (opening) => emit('animationStart', opening),
      onAnimationEnd: (opening) => emit('animationEnd', opening),
    },
  })

  controller.value = c

  if (props.breakpoints) {
    window.addEventListener('resize', handleResize)
    const options = getActiveOptions()
    if (options.disabled && !isOpen.value) {
      c.openInstant()
    }
  }
})

onUnmounted(() => {
  controller.value?.destroy()
  handleResize.cancel()
  if (props.breakpoints) {
    window.removeEventListener('resize', handleResize)
  }
})
</script>

<style lang="sass">
@forward "../styles/main"
</style>
