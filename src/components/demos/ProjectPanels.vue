<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef } from 'vue'
import type { Project } from '@/data/projects'
import type { Picture } from '@/lib/picture'

const props = defineProps<{ projects: Project[]; shots: Record<string, Picture[]> }>()

const open = ref(0)
const shown = computed(() => props.projects[open.value]!)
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
      <button v-if="i !== open" type="button" aria-expanded="false" class="sign" @click="pick(i)">
        <span class="sr">Show </span>{{ p.name }}
        <span class="plus" aria-hidden="true"></span>
      </button>
      <div v-else class="open">
        <h2 class="sign" :style="{ viewTransitionName: `title-${p.slug}` }">
          <a :href="p.href">{{ p.name }}</a>
        </h2>
        <p class="line">{{ p.line }}</p>
        <!-- The heading's link covers the panel, so this only has to look like one -->
        <span class="go" aria-hidden="true">View project</span>
        <div v-if="(shots[p.slug]?.length ?? 0) > 1" class="phones">
          <img v-for="s in shots[p.slug]" :key="s.src" v-bind="s" />
        </div>
        <img v-else-if="shots[p.slug]" class="shot" v-bind="shots[p.slug]![0]" />
        <ul v-else-if="p.slug === 'drinks-data'" class="names" aria-hidden="true">
          <li>GUINNESS DRGHT PT</li>
          <li>Guinness 568ml</li>
          <li>Pint of Guinness</li>
          <li>Guinness (draught)</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.panels {
  display: flex;
  height: clamp(480px, 64vh, 780px);
}
.panel {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  view-transition-class: panel;
}
.panel.on {
  flex-grow: 9;
}
.panel > button {
  position: absolute;
  inset: 0;
  width: 100%;
  border: 0;
  padding: 18px 0;
  background: none;
  display: flex;
  align-items: center;
  writing-mode: vertical-rl;
  text-orientation: sideways;
  font-size: clamp(30px, 3.5vw, 60px);
  line-height: 1;
  white-space: nowrap;
  outline-offset: -6px;
}
.open {
  position: absolute;
  inset: 0;
  padding: 16px var(--gutter);
}
h2 {
  width: fit-content;
  font-size: clamp(64px, 7.9vw, 140px);
  text-wrap: nowrap;
}
h2 a {
  text-decoration: none;
}
/* The whole open panel is the link */
h2 a::after {
  content: '';
  position: absolute;
  inset: 0;
}
/* These paint above the link, so let clicks and taps through to it */
.go,
.phones,
.shot,
.names {
  pointer-events: none;
}
h2 a:focus-visible {
  outline: none;
}
h2 a:focus-visible::after {
  outline: 2px solid;
  outline-offset: -8px;
}
.line {
  max-width: 17.5em;
  margin-top: 12px;
}
.go {
  display: inline-block;
  margin-top: 20px;
  padding: 11px 18px 12px;
  background: v-bind('shown.ink');
  color: v-bind('shown.bg');
  font-weight: 600;
}
.open:hover .go {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}
/* Says a closed panel opens */
.plus {
  position: absolute;
  bottom: 22px;
  left: 50%;
  width: 20px;
  height: 20px;
  translate: -50% 0;
  background:
    linear-gradient(currentColor, currentColor) center / 100% 2px no-repeat,
    linear-gradient(currentColor, currentColor) center / 2px 100% no-repeat;
}
.phones {
  position: absolute;
  right: var(--gutter);
  top: 20px;
  display: flex;
  gap: clamp(10px, 1.1vw, 20px);
}
.phones img {
  width: clamp(150px, 15.5vw, 280px);
  align-self: flex-start;
}
.phones img:nth-child(2) {
  margin-top: 56px;
}
/* A longer name, so its phones sit below it */
.heiko-education .phones {
  top: calc(40px + 7.9vw);
}
.shot {
  position: absolute;
  left: 30%;
  top: 46%;
  width: 62vw;
  max-width: none;
}
.names {
  position: absolute;
  left: var(--gutter);
  bottom: 20px;
  font-size: clamp(28px, 3.7vw, 62px);
  line-height: 1.16;
  letter-spacing: -0.02em;
}
.names li:nth-child(2) {
  margin-left: 2.5em;
}
.names li:nth-child(3) {
  margin-left: 5em;
}
.names li:nth-child(4) {
  margin-left: 7.5em;
}

/* Not enough room here for two phones and the words */
@media (min-width: 761px) and (max-width: 1100px) {
  .phones img:first-child {
    display: none;
  }
}
@media (max-width: 760px) {
  .panels {
    flex-direction: column;
    height: auto;
  }
  .panel {
    flex: none;
    height: 60px;
  }
  .panel.on {
    height: 510px;
  }
  .panel > button {
    writing-mode: horizontal-tb;
    padding: 0 18px;
    font-size: 36px;
  }
  .open {
    padding: 12px 18px;
  }
  h2 {
    font-size: 72px;
  }
  .heiko-education h2 {
    font-size: 60px;
  }
  .line {
    margin-top: 8px;
  }
  .phones {
    left: 18px;
    right: auto;
    top: 168px;
  }
  .heiko-education .phones {
    top: 168px;
  }
  .phones img {
    width: 210px;
  }
  .phones img:nth-child(2) {
    margin-top: 28px;
  }
  .shot {
    left: 18px;
    top: 176px;
    width: 560px;
  }
  /* A bar along the bottom, over the picture and under the thumb */
  .go {
    position: absolute;
    z-index: 1;
    inset: auto 0 0;
    margin: 0;
    padding: 15px 18px 16px;
  }
  .plus {
    top: 50%;
    bottom: auto;
    right: 18px;
    left: auto;
    translate: 0 -50%;
  }
  .names {
    bottom: 76px;
    font-size: 27px;
  }
  .names li:nth-child(n + 2) {
    margin-left: 0;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .panel {
    transition:
      flex-grow 0.6s var(--ease),
      height 0.5s var(--ease);
  }
  .open {
    animation: arrive 0.3s 0.06s backwards;
  }
  .phones img {
    animation: lift 0.7s var(--ease) backwards;
  }
  .phones img:nth-child(2) {
    animation-delay: 0.06s;
  }
  .shot {
    animation: lift 0.6s var(--ease) backwards;
  }
  @keyframes arrive {
    from {
      opacity: 0;
    }
  }
  @keyframes lift {
    from {
      translate: 0 80px;
    }
  }
}
</style>
