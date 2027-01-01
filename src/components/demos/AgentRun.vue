<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'

const steps = ['Read', 'Plan', 'Look it up', 'Write', 'Check']
const FAILS_AT = 3
type Mode = 'idle' | 'running' | 'failed' | 'done'

const done = ref(0)
const mode = ref<Mode>('idle')
let timer: ReturnType<typeof setTimeout> | undefined
onBeforeUnmount(() => clearTimeout(timer))

function run(from: number, to: number) {
  done.value = from
  mode.value = 'running'
  const finish = () => {
    done.value = to
    mode.value = to === steps.length ? 'done' : 'failed'
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish()
  const tick = () => {
    timer = setTimeout(() => {
      if (done.value === to) return finish()
      done.value++
      tick()
    }, 650)
  }
  tick()
}
function press() {
  if (mode.value === 'running') return
  if (mode.value === 'failed') run(FAILS_AT, steps.length)
  else run(0, FAILS_AT)
}

const shown = computed(() =>
  steps.map((name, i) => {
    if (i < done.value) return { name, state: 'saved', text: 'Saved' }
    if (i === done.value && mode.value === 'running') return { name, state: 'now', text: 'Working' }
    if (i === done.value && mode.value === 'failed')
      return { name, state: 'failed', text: 'Stopped here' }
    return { name, state: 'waiting', text: 'Waiting' }
  }),
)
const label = computed(
  () =>
    ({ idle: 'Run it', running: 'Running', failed: 'Resume from step 4', done: 'Run it again' })[
      mode.value
    ],
)
const status = computed(
  () =>
    ({
      idle: 'Five steps, none started.',
      running: 'Each step is saved as it finishes.',
      failed: 'Step 4 failed. The first three are safe.',
      done: 'Finished. The first three steps never ran twice.',
    })[mode.value],
)
</script>

<template>
  <ol aria-label="Steps in the run">
    <li v-for="s in shown" :key="s.name" :class="s.state">
      <strong>{{ s.name }}</strong>
      <span>{{ s.text }}</span>
    </li>
  </ol>
  <div class="controls">
    <button type="button" class="pill" :aria-disabled="mode === 'running'" @click="press">
      {{ label }}
    </button>
    <span role="status">{{ status }}</span>
  </div>
</template>

<style scoped>
ol {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}
li {
  min-height: 160px;
  padding: 22px 20px;
  border: 2px solid;
  border-radius: 14px;
  transition:
    background-color 0.28s,
    color 0.28s;
}
li strong {
  display: block;
  font-size: 24px;
  line-height: 1.12;
  letter-spacing: -0.025em;
}
li span {
  display: block;
  margin-top: 8px;
}
.saved,
.now,
.failed {
  color: #171c02;
}
.saved {
  background: #d3ec4b;
  border-color: #d3ec4b;
}
.now {
  background: #f3f8d8;
  border-color: #f3f8d8;
}
.failed {
  background: #ff5a36;
  border-color: #ff5a36;
}
.waiting {
  border: 2px dashed #7d8550;
}
.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 24px;
  align-items: center;
  margin-top: 24px;
  font-size: 20px;
}
.pill {
  --pill-bg: #d3ec4b;
  --pill-ink: #171c02;
  font-size: 18px;
}
@media (max-width: 900px) {
  ol {
    grid-template-columns: 1fr;
  }
  li {
    min-height: 0;
    padding: 16px 20px;
  }
}
</style>
