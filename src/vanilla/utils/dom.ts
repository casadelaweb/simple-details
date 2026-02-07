import type { iElementData, iSelectors } from 'src/types/index.d'

export function updateElementsData(elements: HTMLDetailsElement[], selectors: iSelectors): iElementData[] {
  return elements.map((element) => {
    const isOpen = element.classList.contains('open') || element.hasAttribute('open')
    const content = element.querySelector<HTMLElement>(selectors.content)
    const summary = element.querySelector<HTMLElement>(selectors.summary)

    if (!content || !summary) {
      throw new Error(`SimpleDetails: Missing required elements (summary or content) in ${ element }`)
    }

    if (isOpen) {
      content.classList.add('open')
    }

    return {
      details: element,
      summary,
      button: element.querySelector<HTMLElement>(selectors.button),
      content,
      parameters: { isOpen, isClosing: false, isOpening: false, animation: null },
    }
  })
}

export function updateDetailsStyles(element: HTMLElement, isOpen: boolean): void {
  if (isOpen) {
    element.classList.add('open')
  } else {
    element.classList.remove('open')
  }
}
