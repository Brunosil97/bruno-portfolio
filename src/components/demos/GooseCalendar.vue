<script setup lang="ts">
import { computed, ref } from 'vue'

const start = Date.UTC(2026, 6, 1)
const DAY = 86_400_000
const LENGTH = 214
const day = (month: number, date: number, year = 2026) =>
  Math.round((Date.UTC(year, month - 1, date) - start) / DAY)

/** The last day each one shows. Regular nights have none. */
const events: { name: string; last?: number }[] = [
  { name: 'World Cup', last: day(7, 19) },
  { name: 'Halloween', last: day(10, 31) },
  { name: 'Christmas', last: day(12, 25) },
  { name: 'New Year’s Eve', last: day(12, 31) },
  { name: 'Sport, music, karaoke' },
]
const today = ref(day(11, 6))
const label = computed(() =>
  new Date(start + today.value * DAY).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }),
)
const live = computed(() => events.filter((e) => (e.last ?? Infinity) >= today.value))
const at = (d = LENGTH) => `${(d / LENGTH) * 100}%`
</script>

<template>
  <div class="year" :style="{ '--at': at(today) }">
    <label for="date">{{ label }}</label>
    <input
      id="date"
      v-model.number="today"
      type="range"
      min="0"
      :max="LENGTH"
      :aria-valuetext="`${label}. Showing ${live.map((e) => e.name).join(', ')}`"
    />
    <ul>
      <li v-for="e in events" :key="e.name" :class="{ gone: !live.includes(e) }">
        <i :style="{ width: at(e.last) }" />
        <span>{{ e.name }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.year {
  position: relative;
}
label {
  display: block;
  width: fit-content;
  margin-left: var(--at);
  translate: calc(-1 * var(--at)) 0;
  font-size: clamp(30px, 3.4vw, 56px);
  line-height: 1.1;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
input {
  appearance: none;
  display: block;
  width: 100%;
  height: 44px;
  margin: 0;
  background: linear-gradient(currentColor, currentColor) center / 100% 1px no-repeat;
  cursor: ew-resize;
}
input::-webkit-slider-thumb {
  appearance: none;
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: 50%;
  background: #f0c987;
}
input::-moz-range-thumb {
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: 50%;
  background: #f0c987;
}
ul {
  position: relative;
  display: grid;
  gap: 3px;
}
li {
  position: relative;
  padding: 11px 14px;
  transition: opacity 0.2s;
}
li i {
  position: absolute;
  inset: 0 auto 0 0;
  background: #f0c987;
  transition: background-color 0.2s;
}
li span {
  position: relative;
  color: #10222f;
  white-space: nowrap;
}
.gone i {
  background: rgb(255 246 230 / 0.14);
}
.gone span {
  color: inherit;
  text-decoration: line-through;
}
</style>
