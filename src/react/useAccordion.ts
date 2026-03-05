import { useState } from 'react'

export function useAccordion(count: number) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const states = Array.from({ length: count }, (_, i) => openIndex === i)

  function getHandlers(index: number) {
    return {
      open: states[index],
      onOpenChange: (open: boolean) => setOpenIndex(open ? index : null),
    }
  }

  return { states, getHandlers }
}
