<template>
  <div class="test-container">
    <h1>SimpleDetails Test Cases (Vue)</h1>

    <!-- 1. Default (basic) -->
    <section class="test-section">
      <h2>1. Default (basic)</h2>
      <SimpleDetails>
        <template #summary>Basic example</template>
        <template #button>▼</template>
        <template #default>
          <p>Simple content with default settings.</p>
        </template>
      </SimpleDetails>
    </section>

    <!-- 2. Themes -->
    <section class="test-section">
      <h2>2. Themes</h2>
      <div class="themes-grid">
        <SimpleDetails theme="default">
          <template #summary>Default theme</template>
          <template #button>▼</template>
          <template #default>
            <p>Light theme by default</p>
          </template>
        </SimpleDetails>

        <SimpleDetails theme="dark">
          <template #summary>Dark theme</template>
          <template #button>▼</template>
          <template #default>
            <p>Dark theme</p>
          </template>
        </SimpleDetails>

        <SimpleDetails theme="material">
          <template #summary>Material theme</template>
          <template #button>▼</template>
          <template #default>
            <p>Material Design style</p>
          </template>
        </SimpleDetails>

        <SimpleDetails theme="cute">
          <template #summary>Cute theme</template>
          <template #button>▼</template>
          <template #default>
            <p>Cute/playful theme</p>
          </template>
        </SimpleDetails>

        <SimpleDetails theme="sunny">
          <template #summary>Sunny theme</template>
          <template #button>▼</template>
          <template #default>
            <p>Warm sunny theme</p>
          </template>
        </SimpleDetails>

        <SimpleDetails theme="blood dragon">
          <template #summary>Blood Dragon theme</template>
          <template #button>▼</template>
          <template #default>
            <p>Red-dark theme</p>
          </template>
        </SimpleDetails>
      </div>
    </section>

    <!-- 3. Controlled state -->
    <section class="test-section">
      <h2>3. Controlled state (v-model)</h2>
      <div class="controls">
        <button @click="isOpen1 = !isOpen1">
          Toggle ({{ isOpen1 ? 'open' : 'closed' }})
        </button>
      </div>
      <SimpleDetails v-model="isOpen1" theme="material">
        <template #summary>Controlled via v-model</template>
        <template #button>▼</template>
        <template #default>
          <p>State: {{ isOpen1 ? 'open' : 'closed' }}</p>
          <p>Can be controlled by the button above or by clicking summary.</p>
        </template>
      </SimpleDetails>
    </section>

    <!-- 4. clickArea variants -->
    <section class="test-section">
      <h2>4. clickArea variants</h2>

      <SimpleDetails click-area="summary" theme="dark">
        <template #summary>clickArea="summary" — click only on text</template>
        <template #button>▼</template>
        <template #default>
          <p>Button doesn't respond to click, only summary.</p>
        </template>
      </SimpleDetails>

      <SimpleDetails click-area="button" theme="dark">
        <template #summary>clickArea="button" — click only on button</template>
        <template #button>▼</template>
        <template #default>
          <p>Summary doesn't respond to click, only button.</p>
        </template>
      </SimpleDetails>

      <SimpleDetails click-area="summary-and-button" theme="dark">
        <template #summary>clickArea="summary-and-button" — both</template>
        <template #button>▼</template>
        <template #default>
          <p>Both summary and button respond to click (default).</p>
        </template>
      </SimpleDetails>
    </section>

    <!-- 5. Without button -->
    <section class="test-section">
      <h2>5. Without button (button=false)</h2>
      <SimpleDetails :button="false" theme="cute">
        <template #summary>Component without button — click on entire summary</template>
        <template #default>
          <p>Button is hidden, toggling by clicking on summary.</p>
        </template>
      </SimpleDetails>
    </section>

    <!-- 6. Animation duration -->
    <section class="test-section">
      <h2>6. Animation duration</h2>

      <SimpleDetails :duration-max="300" :duration-min="100" theme="sunny">
        <template #summary>Fast animation (100-300ms)</template>
        <template #button>▼</template>
        <template #default>
          <p>Fast open and close.</p>
          <p>durationMin: 100, durationMax: 300</p>
        </template>
      </SimpleDetails>

      <SimpleDetails :duration-max="2000" :duration-min="500" :duration-per-height="2"
                     theme="sunny">
        <template #summary>Slow animation (500-2000ms)</template>
        <template #button>▼</template>
        <template #default>
          <p>Slow smooth opening.</p>
          <p>durationMin: 500, durationMax: 2000, durationPerHeight: 2</p>
        </template>
      </SimpleDetails>
    </section>

    <!-- 7. Easing functions -->
    <section class="test-section">
      <h2>7. Easing functions</h2>
      <div class="easing-grid">
        <SimpleDetails :duration-min="500" easing="linear">
          <template #summary>linear</template>
          <template #button>▼</template>
          <template #default><p>Linear animation without acceleration.</p></template>
        </SimpleDetails>

        <SimpleDetails :duration-min="500" easing="ease">
          <template #summary>ease</template>
          <template #button>▼</template>
          <template #default><p>Standard ease.</p></template>
        </SimpleDetails>

        <SimpleDetails :duration-min="500" easing="ease-in">
          <template #summary>ease-in</template>
          <template #button>▼</template>
          <template #default><p>Slow start, fast end.</p></template>
        </SimpleDetails>

        <SimpleDetails :duration-min="500" easing="ease-out">
          <template #summary>ease-out</template>
          <template #button>▼</template>
          <template #default><p>Fast start, slow end.</p></template>
        </SimpleDetails>

        <SimpleDetails :duration-min="500" easing="ease-in-out">
          <template #summary>ease-in-out</template>
          <template #button>▼</template>
          <template #default><p>Slow start and end.</p></template>
        </SimpleDetails>
      </div>
    </section>

    <!-- 8. Programmatic control (ref) -->
    <section class="test-section">
      <h2>8. Programmatic control (ref)</h2>
      <div class="controls">
        <button @click="detailsRef?.open()">Open</button>
        <button @click="detailsRef?.close()">Close</button>
        <button @click="detailsRef?.toggle()">Toggle</button>
        <span class="status">
          isOpen: {{ detailsRef?.isOpen ?? false }},
          isAnimating: {{ detailsRef?.isAnimating ?? false }}
        </span>
      </div>
      <SimpleDetails ref="detailsRef" theme="material">
        <template #summary>Controlled via ref methods</template>
        <template #button>▼</template>
        <template #default>
          <p>Use the buttons above to control.</p>
          <p>Methods: open(), close(), toggle()</p>
          <p>Properties: isOpen, isAnimating</p>
        </template>
      </SimpleDetails>
    </section>

    <!-- 9. Events -->
    <section class="test-section">
      <h2>9. Events</h2>
      <div class="events-log">
        <strong>Event log:</strong>
        <span v-for="(event, i) in eventsLog" :key="i" class="event-tag">{{ event }}</span>
        <button v-if="eventsLog.length" class="clear-btn" @click="eventsLog = []">Clear</button>
      </div>
      <SimpleDetails
        theme="blood dragon"
        @close="logEvent('onClose')"
        @open="logEvent('onOpen')"
        @animation-start="(opening) => logEvent(`onAnimationStart(${ opening })`)"
        @animation-end="(opening) => logEvent(`onAnimationEnd(${ opening })`)"
      >
        <template #summary>Component with event callbacks</template>
        <template #button>▼</template>
        <template #default>
          <p>Open/close to see events in the log.</p>
        </template>
      </SimpleDetails>
    </section>

    <!-- 10. Long content (scrollbar) -->
    <section class="test-section">
      <h2>10. Long content (scrollbar)</h2>
      <SimpleDetails theme="dark">
        <template #summary>Lots of content — scrollbar test</template>
        <template #button>▼</template>
        <template #default>
          <p v-for="i in 20" :key="i">
            Paragraph {{ i }}. Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Amet assumenda dolores eaque ipsum minus, placeat sapiente veniam voluptas.
          </p>
        </template>
      </SimpleDetails>
    </section>

    <!-- 11. Fast clicks (animation cancellation) -->
    <section class="test-section">
      <h2>11. Fast clicks (animation cancellation)</h2>
      <SimpleDetails :duration-max="1500" :duration-min="800" theme="cute">
        <template #summary>Click rapidly several times!</template>
        <template #button>▼</template>
        <template #default>
          <p>Animation is slow (800-1500ms).</p>
          <p>Try clicking several times rapidly — animation should correctly cancel and reverse
            direction.</p>
        </template>
      </SimpleDetails>
    </section>

    <!-- 12. Breakpoints (adaptive settings) -->
    <section class="test-section">
      <h2>12. Breakpoints (adaptive settings)</h2>

      <SimpleDetails
        :breakpoints="{ 1024: { disabled: true } }"
        theme="material"
      >
        <template #summary>disabled: true on screens &gt;= 1024px</template>
        <template #button>▼</template>
        <template #default>
          <p>On wide screens (&gt;=1024px) animation is disabled and element is always open.</p>
          <p>Resize the browser window to see animation.</p>
        </template>
      </SimpleDetails>

      <SimpleDetails
        :breakpoints="{
          768: { durationMin: 200, durationMax: 400, easing: 'ease-out' },
          1200: { durationMin: 100, durationMax: 200, easing: 'linear' }
        }"
        theme="dark"
      >
        <template #summary>Different speed for different screens</template>
        <template #button>▼</template>
        <template #default>
          <p>Base animation: 333-1000ms, ease-in-out</p>
          <p>&gt;=768px: 200-400ms, ease-out</p>
          <p>&gt;=1200px: 100-200ms, linear</p>
          <p>Try resizing the window!</p>
        </template>
      </SimpleDetails>

      <SimpleDetails
        :breakpoints="{
          600: { durationMin: 400, durationMax: 800 },
          900: { durationMin: 200, durationMax: 400 },
          1200: { disabled: true }
        }"
        :duration-max="1500"
        :duration-min="800"
        theme="cute"
      >
        <template #summary>Gradual speedup + disable</template>
        <template #button>▼</template>
        <template #default>
          <p>Mobile (&lt;600px): very slow (800-1500ms)</p>
          <p>Tablets (&gt;=600px): medium (400-800ms)</p>
          <p>Laptops (&gt;=900px): fast (200-400ms)</p>
          <p>Desktop (&gt;=1200px): disabled</p>
        </template>
      </SimpleDetails>
    </section>

    <!-- 13. Initially open -->
    <section class="test-section">
      <h2>13. Initially open (modelValue=true)</h2>
      <SimpleDetails :model-value="true" theme="sunny">
        <template #summary>Open by default</template>
        <template #button>▼</template>
        <template #default>
          <p>This component is open on page load.</p>
        </template>
      </SimpleDetails>
    </section>

    <!-- 14. Nested components -->
    <section class="test-section">
      <h2>14. Nested components</h2>
      <SimpleDetails theme="dark">
        <template #summary>Outer level</template>
        <template #button>▼</template>
        <template #default>
          <p>Outer level content.</p>

          <SimpleDetails theme="material">
            <template #summary>Nested level 1</template>
            <template #button>▼</template>
            <template #default>
              <p>Nested level 1 content.</p>

              <SimpleDetails theme="cute">
                <template #summary>Nested level 2</template>
                <template #button>▼</template>
                <template #default>
                  <p>Deepest nesting level.</p>
                </template>
              </SimpleDetails>
            </template>
          </SimpleDetails>
        </template>
      </SimpleDetails>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import SimpleDetails from './SimpleDetails.vue'

const isOpen1 = ref(false)

const detailsRef = ref<InstanceType<typeof SimpleDetails> | null>(null)

const eventsLog = ref<string[]>([])

function logEvent(event: string) {
  eventsLog.value.push(event)
  if (eventsLog.value.length > 10) {
    eventsLog.value.shift()
  }
}
</script>

<style lang="scss">
.test-container {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  margin-bottom: 30px;
  color: #333;
}

h2 {
  font-size: 18px;
  margin: 0 0 15px;
  color: #555;
}

.test-section {
  margin-bottom: 40px;
  padding: 20px;
  border-radius: 8px;
  background: #f9f9f9;

  .SimpleDetails {
    margin-bottom: 10px;

    &:last-child {
      margin-bottom: 0;
    }
  }
}

.themes-grid,
.easing-grid {
  display: grid;
  gap: 10px;
}

.controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 15px;
  gap: 10px;

  button {
    font-size: 14px;
    padding: 8px 16px;
    cursor: pointer;
    color: white;
    border: none;
    border-radius: 4px;
    background: #007bff;

    &:hover {
      background: #0056b3;
    }
  }

  .status {
    font-family: monospace;
    font-size: 13px;
    color: #666;
  }
}

.events-log {
  font-size: 13px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 15px;
  padding: 10px;
  color: #fff;
  border-radius: 4px;
  background: #2a2a2a;
  gap: 8px;

  strong {
    margin-right: 5px;
  }

  .event-tag {
    font-family: monospace;
    padding: 2px 8px;
    border-radius: 3px;
    background: #4a4a4a;
  }

  .clear-btn {
    font-size: 12px;
    margin-left: auto;
    padding: 4px 10px;
    cursor: pointer;
    color: white;
    border: none;
    border-radius: 3px;
    background: #dc3545;
  }
}
</style>
