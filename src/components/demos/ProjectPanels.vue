<script setup lang="ts">
import { nextTick, ref, useTemplateRef } from 'vue'
import type { Project } from '@/data/projects'
import type { Picture } from '@/lib/picture'

defineProps<{ projects: Project[]; shots: Record<string, Picture[]> }>()

const open = ref(0)
const panels = useTemplateRef('panels')
let timer: ReturnType<typeof setTimeout> | undefined

// A short wait, so that crossing the panels doesn't open every one on the way.
function hover(i: number, e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  cancel()
  timer = setTimeout(() => (open.value = i), 90)
}
const cancel = () => clearTimeout(timer)

// The button goes away once its panel opens, so focus moves to the link that replaces it.
async function pick(i: number) {
  cancel()
  open.value = i
  await nextTick()
  panels.value?.querySelector<HTMLElement>('.on a')?.focus({ preventScroll: true })
}
</script>

<template>
  <div ref="panels" class="panels">
    <div
      v-for="(p, i) in projects"
      :key="p.slug"
      class="panel"
      :class="[p.slug, { on: i === open }]"
      :style="{ background: p.bg, color: p.ink, viewTransitionName: `panel-${p.slug}` }"
      @pointerenter="hover(i, $event)"
      @pointerleave="cancel"
    >
      <button v-if="i !== open" type="button" aria-expanded="false" @click="pick(i)">
        <span class="sr-prefix">Show </span>{{ p.name }}
      </button>
      <div v-else class="open">
        <div class="head">
          <div class="words">
            <h2 :style="{ viewTransitionName: `title-${p.slug}` }">{{ p.name }}</h2>
            <p>{{ p.line }}</p>
          </div>
          <a class="pill" :href="p.href" :style="{ '--pill-bg': p.ink, '--pill-ink': p.bg }"
            >See the project<span class="sr-prefix">: {{ p.name }}</span></a
          >
        </div>
        <div v-if="p.slug === 'pubmates'" class="phones">
          <img v-for="s in shots[p.slug]" :key="s.src" v-bind="s" />
        </div>
        <img v-else-if="shots[p.slug]" class="shot" v-bind="shots[p.slug][0]" />
        <p v-else-if="p.slug === 'drinks-data'" class="number">
          99.4%<span>of drinks matched to one catalogue, across about 2,800 venues</span>
        </p>
        <div v-else class="shot page" aria-hidden="true">
          <strong>A long read, with names on it</strong>
          <div>
            <span>Written by<br /><b>The author</b></span>
            <span>Medically reviewed by<br /><b>A named reviewer</b></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.panels {
  display: flex;
  height: clamp(560px, 42vw, 720px);
}
.panel {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  view-transition-class: panel;
}
.panel.on {
  flex-grow: 7;
}
.panel > button {
  position: absolute;
  inset: 0;
  width: 100%;
  border: 0;
  padding: 32px 0;
  background: none;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  writing-mode: vertical-rl;
  text-orientation: sideways;
  transform: rotate(180deg);
  font-size: clamp(22px, 2.1vw, 34px);
  line-height: 1;
  font-weight: 800;
  letter-spacing: -0.02em;
  white-space: nowrap;
  outline-offset: -6px;
}
.sr-prefix {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.open {
  position: absolute;
  inset: 0;
  padding: 32px var(--gutter);
}
.head {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 16px 40px;
  justify-content: space-between;
  align-items: flex-start;
}
.words {
  flex: 1 1 300px;
  max-width: 560px;
}
h2 {
  width: fit-content;
  margin-bottom: 10px;
  font-size: clamp(40px, 4.6vw, 72px);
  line-height: 1;
  letter-spacing: -0.04em;
  font-weight: 800;
}
.words p {
  line-height: 1.4;
}
.head .pill {
  flex: none;
}
.phones {
  position: absolute;
  top: 190px;
  left: var(--gutter);
  display: flex;
  gap: clamp(16px, 1.4vw, 28px);
}
.phones img {
  flex: none;
  width: clamp(250px, 20.8vw, 360px);
  align-self: flex-start;
}
.phones img:nth-child(2) {
  margin-top: 40px;
}
.shot {
  position: absolute;
  left: var(--gutter);
  top: 220px;
  width: max(880px, 62vw);
  max-width: none;
  border-radius: 12px 0 0 0;
  box-shadow:
    0 0 0 1px rgb(255 255 255 / 0.22),
    0 24px 60px rgb(0 0 0 / 0.28);
}
.page {
  height: 520px;
  padding: 44px 48px;
  background: #fff;
  box-shadow: none;
}
.page strong {
  display: block;
  max-width: 15ch;
  font-size: 46px;
  line-height: 1.04;
  letter-spacing: -0.035em;
  font-weight: 800;
}
.page div {
  display: flex;
  gap: 40px;
  margin-top: 26px;
  padding-top: 16px;
  border-top: 2px solid;
}
.number {
  position: absolute;
  left: var(--gutter);
  bottom: 36px;
  font-size: clamp(150px, 16.6vw, 290px);
  line-height: 0.8;
  letter-spacing: -0.07em;
  font-weight: 800;
  white-space: nowrap;
}
.number span {
  display: block;
  margin-top: 28px;
  max-width: 26ch;
  font-size: 22px;
  line-height: 1.3;
  letter-spacing: -0.01em;
  font-weight: 600;
  white-space: normal;
}

@media (max-width: 760px) {
  .panels {
    flex-direction: column;
    height: auto;
  }
  .panel {
    flex: none;
    height: 72px;
  }
  .panel.on {
    height: 540px;
  }
  .panel > button {
    writing-mode: horizontal-tb;
    transform: none;
    padding: 0 20px;
    font-size: 30px;
  }
  .open {
    padding: 24px 20px;
  }
  .phones {
    top: 262px;
    gap: 0;
  }
  .phones img {
    width: 300px;
  }
  .phones img:nth-child(2) {
    margin: 38px 0 0 -80px;
  }
  .phones img:nth-child(3) {
    display: none;
  }
  .shot {
    top: 262px;
    width: 560px;
  }
  .page {
    padding: 28px;
  }
  .page strong {
    font-size: 32px;
  }
  .page div {
    gap: 24px;
  }
  .number {
    font-size: 118px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .panel {
    transition:
      flex-grow 0.55s var(--ease),
      height 0.45s var(--ease);
  }
  .open {
    animation: arrive 0.35s 0.08s backwards;
  }
  @keyframes arrive {
    from {
      opacity: 0;
    }
  }
}
</style>
