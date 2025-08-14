import { SimpleDetails } from 'src/vanilla/SimpleDetails'

document.addEventListener('DOMContentLoaded', () => {
    const globalSimpleDetails = new SimpleDetails({
      theme: 'blood dragon',
    })

    globalSimpleDetails.init()
  },
  {
    passive: true,
    once: true,
  })