<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { Commits } from '@/data/commits'

interface Row {
  slug: string
  name: string
  href?: string
  color: string
}
const { rows, built } = defineProps<{ rows: Row[]; built: Commits }>()

const data = ref(built)
const week = ref<number>()

onMounted(async () => {
  try {
    const res = await fetch('/api/commits')
    if (res.status !== 200) return
    const live = (await res.json()) as Commits
    if (rows.every((r) => live.weeks[r.slug]?.length === 52)) data.value = live
  } catch {
    // The numbers from the last build stay
  }
})

const lines = computed(() =>
  rows.map((r) => {
    const counts = data.value.weeks[r.slug]!
    return { ...r, counts, total: counts.reduce((a, b) => a + b, 0) }
  }),
)
const total = computed(() => lines.value.reduce((a, l) => a + l.total, 0))
const most = computed(() => Math.max(...lines.value.flatMap((l) => l.counts)))
const active = computed(
  () =>
    data.value.weeks[rows[0]!.slug]!.filter((_, i) => lines.value.some((l) => l.counts[i])).length,
)

function start(i: number) {
  const day = new Date(data.value.until + 'T00:00:00Z')
  day.setUTCDate(day.getUTCDate() - (51 - i) * 7 - 6)
  return day
}
const format = (day: Date, options: Intl.DateTimeFormatOptions) =>
  day.toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' })

const label = computed(() =>
  week.value === undefined
    ? 'All year'
    : `Week of ${format(start(week.value), { day: 'numeric', month: 'long' })}`,
)
const months = computed(() =>
  [0, 13, 26, 39].map((i) => ({ i, name: format(start(i), { month: 'long' }) })),
)
const spoken = computed(
  () =>
    `${label.value}: ` +
    lines.value.map((l) => `${l.name} ${l.counts[week.value ?? 51]}`).join(', '),
)

function point(event: PointerEvent) {
  const box = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const i = Math.floor(((event.clientX - box.left) / box.width) * 52)
  week.value = Math.min(51, Math.max(0, i))
}
</script>

<template>
  <div class="commits">
    <p class="prose">
      {{ total }} commits in the last year, and something in {{ active }} of the 52 weeks. Most of
      the code is private, so here’s how much went into each project.
    </p>

    <p class="when" aria-hidden="true">{{ label }}</p>
    <input
      class="sr"
      type="range"
      min="0"
      max="51"
      aria-label="Commits by week"
      :value="week ?? 51"
      :aria-valuetext="spoken"
      @focus="week ??= 51"
      @blur="week = undefined"
      @input="week = Number(($event.target as HTMLInputElement).value)"
    />
    <ul @pointerleave="week = undefined">
      <li v-for="l in lines" :key="l.slug">
        <component :is="l.href ? 'a' : 'span'" :href="l.href" class="sign">{{ l.name }}</component>
        <div class="bars" aria-hidden="true" @pointermove="point" @pointerdown="point">
          <i
            v-for="(n, i) in l.counts"
            :key="i"
            :class="{ off: week !== undefined && week !== i }"
            :style="{ height: n ? `max(3px, ${(n / most) * 100}%)` : 0, background: l.color }"
          ></i>
        </div>
        <span class="count">{{ week === undefined ? l.total : l.counts[week] }}</span>
      </li>
    </ul>
    <p class="months note" aria-hidden="true">
      <span v-for="m in months" :key="m.i" :style="{ left: `${(m.i / 52) * 100}%` }">{{
        m.name
      }}</span>
    </p>
  </div>
</template>

<style scoped>
.commits {
  --cols: 148px minmax(0, 1fr) 47px;
  position: relative;
}
.when {
  padding-top: 20px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
li {
  display: grid;
  grid-template-columns: var(--cols);
  gap: 0 20px;
  align-items: end;
  border-top: 1px solid var(--rule);
}
li:first-child {
  border-top-color: currentColor;
}
li:last-child {
  border-bottom: 1px solid var(--rule);
}
.sign {
  width: fit-content;
  padding: 14px 0 9px;
  font-size: 26px;
}
a.sign {
  text-decoration: none;
}
a.sign:hover {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}
.bars {
  display: flex;
  align-items: end;
  height: 76px;
  padding-top: 10px;
  touch-action: pan-y;
}
i {
  flex: 1;
  border-right: 2px solid var(--bg, #fff);
}
.off {
  opacity: 0.3;
}
.count {
  padding-bottom: 7px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
input:focus-visible ~ ul {
  outline: 2px solid;
  outline-offset: 4px;
}
.months {
  position: relative;
  height: 1.5em;
  margin: 6px calc(47px + 20px) 0 calc(148px + 20px);
}
.months span {
  position: absolute;
}
@media (max-width: 860px) {
  li {
    grid-template-columns: minmax(0, 1fr) auto;
  }
  .bars {
    grid-row: 2;
    grid-column: 1 / -1;
    height: 46px;
    padding-top: 0;
  }
  i {
    border-right-width: 1px;
  }
  .months {
    margin-inline: 0;
  }
}
</style>
