import { createRoot } from 'react-dom/client'
import { useRef, useState, useCallback } from 'react'
import SimpleDetails from './SimpleDetails'
import type { SimpleDetailsRef } from './SimpleDetails'
import 'src/styles/main.scss'

function App() {
  const [isOpen1, setIsOpen1] = useState(false)

  const detailsRef = useRef<SimpleDetailsRef>(null)

  const [eventsLog, setEventsLog] = useState<string[]>([])
  const logEvent = useCallback((event: string) => {
    setEventsLog(prev => {
      const next = [...prev, event]
      return next.length > 10 ? next.slice(-10) : next
    })
  }, [])

  return (
    <div className="test-container">
      <h1>SimpleDetails Test Cases (React)</h1>

      {/* 1. Default (basic) */ }
      <section className="test-section">
        <h2>1. Default (basic)</h2>
        <SimpleDetails summary="Basic example" buttonContent="▼">
          <p>Simple content with default settings.</p>
        </SimpleDetails>
      </section>

      <section className="test-section">
        <h2>2. Themes</h2>
        <div className="themes-grid">
          <SimpleDetails theme="default" summary="Default theme" buttonContent="▼">
            <p>Light theme by default</p>
          </SimpleDetails>

          <SimpleDetails theme="dark" summary="Dark theme" buttonContent="▼">
            <p>Dark theme</p>
          </SimpleDetails>

          <SimpleDetails theme="material" summary="Material theme" buttonContent="▼">
            <p>Material Design style</p>
          </SimpleDetails>

          <SimpleDetails theme="cute" summary="Cute theme" buttonContent="▼">
            <p>Cute/playful theme</p>
          </SimpleDetails>

          <SimpleDetails theme="sunny" summary="Sunny theme" buttonContent="▼">
            <p>Warm sunny theme</p>
          </SimpleDetails>

          <SimpleDetails theme="blood dragon" summary="Blood Dragon theme" buttonContent="▼">
            <p>Red-dark theme</p>
          </SimpleDetails>
        </div>
      </section>

      <section className="test-section">
        <h2>3. Controlled state (open prop)</h2>
        <div className="controls">
          <button onClick={ () => setIsOpen1(v => !v) }>
            Toggle ({ isOpen1 ? 'open' : 'closed' })
          </button>
        </div>
        <SimpleDetails
          open={ isOpen1 }
          onOpenChange={ setIsOpen1 }
          theme="material"
          summary="Controlled via open prop"
          buttonContent="▼"
        >
          <p>State: { isOpen1 ? 'open' : 'closed' }</p>
          <p>Can be controlled by the button above or by clicking summary.</p>
        </SimpleDetails>
      </section>

      <section className="test-section">
        <h2>4. clickArea variants</h2>

        <SimpleDetails clickArea="summary" theme="dark"
                       summary={ 'clickArea="summary" — click only on text' } buttonContent="▼">
          <p>Button doesn't respond to click, only summary.</p>
        </SimpleDetails>

        <SimpleDetails clickArea="button" theme="dark"
                       summary={ 'clickArea="button" — click only on button' } buttonContent="▼">
          <p>Summary doesn't respond to click, only button.</p>
        </SimpleDetails>

        <SimpleDetails clickArea="summary-and-button" theme="dark"
                       summary={ 'clickArea="summary-and-button" — both' } buttonContent="▼">
          <p>Both summary and button respond to click (default).</p>
        </SimpleDetails>
      </section>

      <section className="test-section">
        <h2>5. Without button (button=false)</h2>
        <SimpleDetails button={ false } theme="cute"
                       summary="Component without button — click on entire summary">
          <p>Button is hidden, toggling by clicking on summary.</p>
        </SimpleDetails>
      </section>

      <section className="test-section">
        <h2>6. Animation duration</h2>

        <SimpleDetails durationMin={ 100 } durationMax={ 300 } theme="sunny"
                       summary="Fast animation (100-300ms)" buttonContent="▼">
          <p>Fast open and close.</p>
          <p>durationMin: 100, durationMax: 300</p>
        </SimpleDetails>

        <SimpleDetails durationMin={ 500 } durationMax={ 2000 } durationPerHeight={ 2 }
                       theme="sunny" summary="Slow animation (500-2000ms)" buttonContent="▼">
          <p>Slow smooth opening.</p>
          <p>durationMin: 500, durationMax: 2000, durationPerHeight: 2</p>
        </SimpleDetails>
      </section>

      <section className="test-section">
        <h2>7. Easing functions</h2>
        <div className="easing-grid">
          <SimpleDetails durationMin={ 500 } easing="linear" summary="linear" buttonContent="▼">
            <p>Linear animation without acceleration.</p>
          </SimpleDetails>

          <SimpleDetails durationMin={ 500 } easing="ease" summary="ease" buttonContent="▼">
            <p>Standard ease.</p>
          </SimpleDetails>

          <SimpleDetails durationMin={ 500 } easing="ease-in" summary="ease-in" buttonContent="▼">
            <p>Slow start, fast end.</p>
          </SimpleDetails>

          <SimpleDetails durationMin={ 500 } easing="ease-out" summary="ease-out" buttonContent="▼">
            <p>Fast start, slow end.</p>
          </SimpleDetails>

          <SimpleDetails durationMin={ 500 } easing="ease-in-out" summary="ease-in-out"
                         buttonContent="▼">
            <p>Slow start and end.</p>
          </SimpleDetails>
        </div>
      </section>

      <section className="test-section">
        <h2>8. Programmatic control (ref)</h2>
        <div className="controls">
          <button onClick={ () => detailsRef.current?.open() }>Open</button>
          <button onClick={ () => detailsRef.current?.close() }>Close</button>
          <button onClick={ () => detailsRef.current?.toggle() }>Toggle</button>
          <span className="status">
            isOpen: { String(detailsRef.current?.isOpen ?? false) },
            isAnimating: { String(detailsRef.current?.isAnimating ?? false) }
          </span>
        </div>
        <SimpleDetails ref={ detailsRef } theme="material" summary="Controlled via ref methods"
                       buttonContent="▼">
          <p>Use the buttons above to control.</p>
          <p>Methods: open(), close(), toggle()</p>
          <p>Properties: isOpen, isAnimating</p>
        </SimpleDetails>
      </section>

      <section className="test-section">
        <h2>9. Events</h2>
        <div className="events-log">
          <strong>Event log:</strong>
          { eventsLog.map((event, i) => (
            <span key={ i } className="event-tag">{ event }</span>
          )) }
          { eventsLog.length > 0 && (
            <button className="clear-btn" onClick={ () => setEventsLog([]) }>Clear</button>
          ) }
        </div>
        <SimpleDetails
          theme="blood dragon"
          summary="Component with event callbacks"
          buttonContent="▼"
          onOpen={ () => logEvent('onOpen') }
          onClose={ () => logEvent('onClose') }
          onAnimationStart={ (opening) => logEvent(`onAnimationStart(${ opening })`) }
          onAnimationEnd={ (opening) => logEvent(`onAnimationEnd(${ opening })`) }
        >
          <p>Open/close to see events in the log.</p>
        </SimpleDetails>
      </section>

      <section className="test-section">
        <h2>10. Long content (scrollbar)</h2>
        <SimpleDetails theme="dark" summary="Lots of content — scrollbar test" buttonContent="▼">
          { Array.from({ length: 20 }, (_, i) => (
            <p key={ i }>
              Paragraph { i + 1 }. Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Amet assumenda dolores eaque ipsum minus, placeat sapiente veniam voluptas.
            </p>
          )) }
        </SimpleDetails>
      </section>

      <section className="test-section">
        <h2>11. Fast clicks (animation cancellation)</h2>
        <SimpleDetails durationMin={ 800 } durationMax={ 1500 } theme="cute"
                       summary="Click rapidly several times!" buttonContent="▼">
          <p>Animation is slow (800-1500ms).</p>
          <p>Try clicking several times rapidly — animation should correctly cancel and reverse
            direction.</p>
        </SimpleDetails>
      </section>

      <section className="test-section">
        <h2>12. Breakpoints (adaptive settings)</h2>

        <SimpleDetails
          breakpoints={ { 1024: { disabled: true } } }
          theme="material"
          summary="disabled: true on screens >= 1024px"
          buttonContent="▼"
        >
          <p>On wide screens ({ '>=' }1024px) animation is disabled and element is always open.</p>
          <p>Resize the browser window to see animation.</p>
        </SimpleDetails>

        <SimpleDetails
          breakpoints={ {
            768: { durationMin: 200, durationMax: 400, easing: 'ease-out' },
            1200: { durationMin: 100, durationMax: 200, easing: 'linear' },
          } }
          theme="dark"
          summary="Different speed for different screens"
          buttonContent="▼"
        >
          <p>Base animation: 333-1000ms, ease-in-out</p>
          <p>{ '>=' }768px: 200-400ms, ease-out</p>
          <p>{ '>=' }1200px: 100-200ms, linear</p>
          <p>Try resizing the window!</p>
        </SimpleDetails>

        <SimpleDetails
          durationMin={ 800 }
          durationMax={ 1500 }
          breakpoints={ {
            600: { durationMin: 400, durationMax: 800 },
            900: { durationMin: 200, durationMax: 400 },
            1200: { disabled: true },
          } }
          theme="cute"
          summary="Gradual speedup + disable"
          buttonContent="▼"
        >
          <p>Mobile ({ '<' }600px): very slow (800-1500ms)</p>
          <p>Tablets ({ '>=' }600px): medium (400-800ms)</p>
          <p>Laptops ({ '>=' }900px): fast (200-400ms)</p>
          <p>Desktop ({ '>=' }1200px): disabled</p>
        </SimpleDetails>
      </section>

      <section className="test-section">
        <h2>13. Initially open (defaultOpen=true)</h2>
        <SimpleDetails defaultOpen theme="sunny" summary="Open by default" buttonContent="▼">
          <p>This component is open on page load.</p>
        </SimpleDetails>
      </section>

      <section className="test-section">
        <h2>14. Nested components</h2>
        <SimpleDetails theme="dark" summary="Outer level" buttonContent="▼">
          <p>Outer level content.</p>

          <SimpleDetails theme="material" summary="Nested level 1" buttonContent="▼">
            <p>Nested level 1 content.</p>

            <SimpleDetails theme="cute" summary="Nested level 2" buttonContent="▼">
              <p>Deepest nesting level.</p>
            </SimpleDetails>
          </SimpleDetails>
        </SimpleDetails>
      </section>
    </div>
  )
}

createRoot(document.getElementById('app')!).render(<App />)
