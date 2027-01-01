<script setup lang="ts">
import { computed, ref } from 'vue'

const months = ['July', 'October', 'December', 'January']
/** `last` is the final month each one shows in. Regular events have none. */
const events: { name: string; last?: number }[] = [
  { name: 'Sport, music, karaoke' },
  { name: 'World Cup', last: 0 },
  { name: 'Halloween', last: 1 },
  { name: 'Christmas', last: 2 },
  { name: 'New Year’s Eve', last: 2 },
]
const month = ref(1)
const shown = computed(() =>
  events.map(({ name, last }) => {
    if (last === undefined) return { name, state: 'weekly', text: 'Every week' }
    if (last < month.value) return { name, state: 'gone', text: 'Gone, nobody touched it' }
    return { name, state: 'up', text: last === month.value ? 'Live now' : 'Coming up' }
  }),
)
</script>

<template>
  <div class="months" role="group" aria-label="Month">
    <button
      v-for="(m, i) in months"
      :key="m"
      type="button"
      class="pill"
      :aria-pressed="i === month"
      @click="month = i"
    >
      {{ m }}
    </button>
  </div>
  <ul aria-live="polite">
    <li v-for="e in shown" :key="e.name" :class="e.state">
      <strong>{{ e.name }}</strong>
      <span>{{ e.text }}</span>
    </li>
  </ul>
</template>

<style scoped>
.months {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}
.pill {
  --pill-line: #1d5f93;
  --pill-ink: #1d5f93;
}
.pill[aria-pressed='true'] {
  --pill-bg: #1d5f93;
  --pill-ink: #fff6e6;
}
ul {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}
li {
  min-height: 170px;
  padding: 22px 20px;
  border: 2px solid #1d5f93;
  border-radius: 14px;
  transition:
    background-color 0.28s,
    color 0.28s;
}
li strong {
  display: block;
  font-size: 24px;
  line-height: 1.1;
  letter-spacing: -0.025em;
}
li span {
  display: block;
  margin-top: 8px;
}
.weekly {
  background: #f0c987;
}
.up {
  background: #1d5f93;
  color: #fff6e6;
}
.gone {
  border-style: dashed;
}
@media (max-width: 900px) {
  ul {
    grid-template-columns: 1fr;
  }
  li {
    min-height: 0;
  }
}
</style>
