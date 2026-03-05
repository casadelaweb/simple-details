import { ref, computed } from 'vue'

export function useAccordion(count: number) {
  const openIndex = ref<number | null>(null)

  const models = Array.from({ length: count }, (_, i) =>
    computed({
      get: () => openIndex.value === i,
      set: (val: boolean) => {
        openIndex.value = val ? i : (openIndex.value === i ? null : openIndex.value)
      },
    })
  )

  return { models }
}
