<template>
  <div class="test-container">
    <h1>SimpleDetails Test Cases</h1>

    <section class="test-section">
      <h2>1. Default (базовый)</h2>
      <SimpleDetails>
        <template #summary>Базовый пример</template>
        <template #button>▼</template>
        <template #default>
          <p>Простой контент с настройками по умолчанию.</p>
        </template>
      </SimpleDetails>
    </section>

    <section class="test-section">
      <h2>2. Темы</h2>
      <div class="themes-grid">
        <SimpleDetails theme="default">
          <template #summary>Default тема</template>
          <template #button>▼</template>
          <template #default>
            <p>Светлая тема по умолчанию</p>
          </template>
        </SimpleDetails>

        <SimpleDetails theme="dark">
          <template #summary>Dark тема</template>
          <template #button>▼</template>
          <template #default>
            <p>Тёмная тема</p>
          </template>
        </SimpleDetails>

        <SimpleDetails theme="material">
          <template #summary>Material тема</template>
          <template #button>▼</template>
          <template #default>
            <p>Material Design стиль</p>
          </template>
        </SimpleDetails>

        <SimpleDetails theme="cute">
          <template #summary>Cute тема</template>
          <template #button>▼</template>
          <template #default>
            <p>Милая/игривая тема</p>
          </template>
        </SimpleDetails>

        <SimpleDetails theme="sunny">
          <template #summary>Sunny тема</template>
          <template #button>▼</template>
          <template #default>
            <p>Тёплая солнечная тема</p>
          </template>
        </SimpleDetails>

        <SimpleDetails theme="blood dragon">
          <template #summary>Blood Dragon тема</template>
          <template #button>▼</template>
          <template #default>
            <p>Красно-тёмная тема</p>
          </template>
        </SimpleDetails>
      </div>
    </section>

    <section class="test-section">
      <h2>3. v-model binding</h2>
      <div class="controls">
        <button @click="isOpen1 = !isOpen1">
          Toggle ({{ isOpen1 ? 'открыт' : 'закрыт' }})
        </button>
      </div>
      <SimpleDetails v-model="isOpen1" theme="material">
        <template #summary>Управляемый через v-model</template>
        <template #button>▼</template>
        <template #default>
          <p>Состояние: {{ isOpen1 ? 'открыт' : 'закрыт' }}</p>
          <p>Можно управлять кнопкой сверху или кликом на summary.</p>
        </template>
      </SimpleDetails>
    </section>

    <section class="test-section">
      <h2>4. clickArea варианты</h2>

      <SimpleDetails click-area="summary" theme="dark">
        <template #summary>clickArea="summary" — клик только на текст</template>
        <template #button>▼</template>
        <template #default>
          <p>Кнопка не реагирует на клик, только summary.</p>
        </template>
      </SimpleDetails>

      <SimpleDetails click-area="button" theme="dark">
        <template #summary>clickArea="button" — клик только на кнопку</template>
        <template #button>▼</template>
        <template #default>
          <p>Summary не реагирует на клик, только кнопка.</p>
        </template>
      </SimpleDetails>

      <SimpleDetails click-area="summary-and-button" theme="dark">
        <template #summary>clickArea="summary-and-button" — оба</template>
        <template #button>▼</template>
        <template #default>
          <p>И summary и кнопка реагируют на клик (по умолчанию).</p>
        </template>
      </SimpleDetails>
    </section>

    <section class="test-section">
      <h2>5. Без кнопки (button=false)</h2>
      <SimpleDetails :button="false" theme="cute">
        <template #summary>Компонент без кнопки — клик на весь summary</template>
        <template #default>
          <p>Кнопка скрыта, переключение по клику на summary.</p>
        </template>
      </SimpleDetails>
    </section>

    <section class="test-section">
      <h2>6. Длительность анимации</h2>

      <SimpleDetails :duration-max="300" :duration-min="100" theme="sunny">
        <template #summary>Быстрая анимация (100-300ms)</template>
        <template #button>▼</template>
        <template #default>
          <p>Быстрое открытие и закрытие.</p>
          <p>durationMin: 100, durationMax: 300</p>
        </template>
      </SimpleDetails>

      <SimpleDetails :duration-max="2000" :duration-min="500" :duration-per-height="2"
                     theme="sunny">
        <template #summary>Медленная анимация (500-2000ms)</template>
        <template #button>▼</template>
        <template #default>
          <p>Медленное плавное открытие.</p>
          <p>durationMin: 500, durationMax: 2000, durationPerHeight: 2</p>
        </template>
      </SimpleDetails>
    </section>

    <section class="test-section">
      <h2>7. Easing функции</h2>
      <div class="easing-grid">
        <SimpleDetails :duration-min="500" easing="linear">
          <template #summary>linear</template>
          <template #button>▼</template>
          <template #default><p>Линейная анимация без ускорения.</p></template>
        </SimpleDetails>

        <SimpleDetails :duration-min="500" easing="ease">
          <template #summary>ease</template>
          <template #button>▼</template>
          <template #default><p>Стандартный ease.</p></template>
        </SimpleDetails>

        <SimpleDetails :duration-min="500" easing="ease-in">
          <template #summary>ease-in</template>
          <template #button>▼</template>
          <template #default><p>Медленный старт, быстрый конец.</p></template>
        </SimpleDetails>

        <SimpleDetails :duration-min="500" easing="ease-out">
          <template #summary>ease-out</template>
          <template #button>▼</template>
          <template #default><p>Быстрый старт, медленный конец.</p></template>
        </SimpleDetails>

        <SimpleDetails :duration-min="500" easing="ease-in-out">
          <template #summary>ease-in-out</template>
          <template #button>▼</template>
          <template #default><p>Медленный старт и конец.</p></template>
        </SimpleDetails>
      </div>
    </section>

    <section class="test-section">
      <h2>8. Программное управление (ref)</h2>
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
        <template #summary>Управляемый через ref методы</template>
        <template #button>▼</template>
        <template #default>
          <p>Используйте кнопки выше для управления.</p>
          <p>Методы: open(), close(), toggle()</p>
          <p>Свойства: isOpen, isAnimating</p>
        </template>
      </SimpleDetails>
    </section>

    <section class="test-section">
      <h2>9. События</h2>
      <div class="events-log">
        <strong>Лог событий:</strong>
        <span v-for="(event, i) in eventsLog" :key="i" class="event-tag">{{ event }}</span>
        <button v-if="eventsLog.length" class="clear-btn" @click="eventsLog = []">Clear</button>
      </div>
      <SimpleDetails
        theme="blood dragon"
        @close="logEvent('close')"
        @open="logEvent('open')"
        @animation-start="(opening) => logEvent(`animationStart(${opening})`)"
        @animation-end="(opening) => logEvent(`animationEnd(${opening})`)"
      >
        <template #summary>Компонент с событиями</template>
        <template #button>▼</template>
        <template #default>
          <p>Открывайте/закрывайте чтобы увидеть события в логе.</p>
        </template>
      </SimpleDetails>
    </section>

    <section class="test-section">
      <h2>10. Длинный контент (scrollbar)</h2>
      <SimpleDetails theme="dark">
        <template #summary>Много контента — проверка скроллбара</template>
        <template #button>▼</template>
        <template #default>
          <p v-for="i in 20" :key="i">
            Параграф {{ i }}. Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Amet assumenda dolores eaque ipsum minus, placeat sapiente veniam voluptas.
          </p>
        </template>
      </SimpleDetails>
    </section>

    <section class="test-section">
      <h2>11. Быстрые клики (отмена анимации)</h2>
      <SimpleDetails :duration-max="1500" :duration-min="800" theme="cute">
        <template #summary>Кликайте быстро несколько раз!</template>
        <template #button>▼</template>
        <template #default>
          <p>Анимация медленная (800-1500ms).</p>
          <p>Попробуйте кликнуть несколько раз подряд — анимация должна корректно отменяться и
            менять направление.</p>
        </template>
      </SimpleDetails>
    </section>

    <section class="test-section">
      <h2>12. Breakpoints (адаптивные настройки)</h2>

      <SimpleDetails
        :breakpoints="{
          1024: { disabled: true }
        }"
        theme="material"
      >
        <template #summary>disabled: true на экранах >= 1024px</template>
        <template #button>▼</template>
        <template #default>
          <p>На широких экранах (>=1024px) анимация отключена и элемент всегда открыт.</p>
          <p>Уменьшите окно браузера чтобы увидеть анимацию.</p>
        </template>
      </SimpleDetails>

      <SimpleDetails
        :breakpoints="{
          768: { durationMin: 200, durationMax: 400, easing: 'ease-out' },
          1200: { durationMin: 100, durationMax: 200, easing: 'linear' }
        }"
        theme="dark"
      >
        <template #summary>Разная скорость для разных экранов</template>
        <template #button>▼</template>
        <template #default>
          <p>Базовая анимация: 333-1000ms, ease-in-out</p>
          <p>>=768px: 200-400ms, ease-out</p>
          <p>>=1200px: 100-200ms, linear</p>
          <p>Попробуйте изменить размер окна!</p>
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
        <template #summary>Постепенное ускорение + отключение</template>
        <template #button>▼</template>
        <template #default>
          <p>Мобильные (&lt;600px): очень медленно (800-1500ms)</p>
          <p>Планшеты (>=600px): средне (400-800ms)</p>
          <p>Ноутбуки (>=900px): быстро (200-400ms)</p>
          <p>Десктоп (>=1200px): отключено</p>
        </template>
      </SimpleDetails>
    </section>

    <section class="test-section">
      <h2>13. Изначально открытый (modelValue=true)</h2>
      <SimpleDetails :model-value="true" theme="sunny">
        <template #summary>Открыт по умолчанию</template>
        <template #button>▼</template>
        <template #default>
          <p>Этот компонент открыт при загрузке страницы.</p>
        </template>
      </SimpleDetails>
    </section>

    <section class="test-section">
      <h2>14. Вложенные компоненты</h2>
      <SimpleDetails theme="dark">
        <template #summary>Внешний уровень</template>
        <template #button>▼</template>
        <template #default>
          <p>Контент внешнего уровня.</p>

          <SimpleDetails theme="material">
            <template #summary>Вложенный уровень 1</template>
            <template #button>▼</template>
            <template #default>
              <p>Контент вложенного уровня 1.</p>

              <SimpleDetails theme="cute">
                <template #summary>Вложенный уровень 2</template>
                <template #button>▼</template>
                <template #default>
                  <p>Самый глубокий уровень вложенности.</p>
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
