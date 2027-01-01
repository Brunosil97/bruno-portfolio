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
    }, 750)
  }
  tick()
}
function press() {
  if (mode.value === 'running') return
  if (mode.value === 'failed') run(FAILS_AT, steps.length)
  else run(0, FAILS_AT)
}

/** Times each step has started. Only the one that failed runs twice. */
const shown = computed(() =>
  steps.map((name, i) => {
    const resumed = mode.value === 'done' || (mode.value === 'running' && done.value >= FAILS_AT)
    const retried = i === FAILS_AT && resumed && started.value
    if (i < done.value) return { name, state: 'saved', text: 'Saved', runs: retried ? 2 : 1 }
    if (i === done.value && mode.value === 'running')
      return { name, state: 'now', text: 'Working', runs: retried ? 2 : 1 }
    if (i === done.value && mode.value === 'failed')
      return { name, state: 'failed', text: 'Failed', runs: 1 }
    return { name, state: 'waiting', text: '', runs: 0 }
  }),
)
const started = computed(() => mode.value !== 'idle')
const label = computed(
  () => ({ idle: 'Run', running: 'Running', failed: 'Resume', done: 'Run again' })[mode.value],
)
const status = computed(
  () =>
    ({
      idle: '',
      running: '',
      failed: 'Step 4 failed. Steps 1 to 3 are saved.',
      done: 'Finished. Only step 4 had to run twice.',
    })[mode.value],
)
</script>

<template>
  <div>
    <table>
      <thead>
        <tr>
          <th scope="col">Step</th>
          <th scope="col">State</th>
          <th scope="col">Runs</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(s, i) in shown" :key="s.name" :class="s.state">
          <th scope="row">{{ i + 1 }}. {{ s.name }}</th>
          <td>{{ s.text }}</td>
          <td>{{ s.runs }}</td>
        </tr>
      </tbody>
    </table>
    <p>
      <button type="button" :aria-disabled="mode === 'running'" @click="press">{{ label }}</button>
      <span role="status">{{ status }}</span>
    </p>
    <p class="note">A general example made for this page, not the firm’s own steps.</p>
  </div>
</template>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
}
th,
td {
  padding: 7px 0;
  border-bottom: 1px solid var(--rule);
  text-align: left;
  font-weight: 400;
}
th:first-child {
  width: 50%;
}
td:last-child,
th:last-child {
  text-align: right;
}
tbody > tr > * {
  font-size: clamp(22px, 2.2vw, 36px);
  line-height: 1.3;
  letter-spacing: -0.012em;
}
tbody tr {
  background: linear-gradient(currentColor, currentColor) left bottom / 0 3px no-repeat;
}
.saved {
  background-size: 100% 3px;
}
.failed {
  color: #b3200b;
}
.waiting {
  color: #58656b;
}
p {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  align-items: center;
  padding-top: 18px;
}
button {
  min-width: 7.5em;
  min-height: 46px;
  padding: 0 20px;
  border: 0;
  background: #12181b;
  color: #fff;
}
button:hover {
  background: #37444a;
}
@media (prefers-reduced-motion: no-preference) {
  tbody tr {
    transition: background-size 0.7s linear;
  }
  .now {
    background-size: 100% 3px;
  }
}
</style>
