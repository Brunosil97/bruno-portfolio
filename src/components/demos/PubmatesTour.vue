<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Picture } from '@/lib/picture'

type Drawing = 'board' | 'poster' | 'totals'
interface Feature {
  title: string
  text: string
  /** A screen from the app, or a drawing where there isn't one */
  shot?: string
  drawing?: Drawing
}
defineProps<{ shots: Record<string, Picture> }>()

const sides: { tab: string; heading: string; features: Feature[] }[] = [
  {
    tab: 'For pub-goers',
    heading: 'For a night out',
    features: [
      {
        title: 'Plan a night',
        text: 'Pick a day and up to three pubs, and everyone votes. Mates without the app answer from a link.',
        shot: 'vote',
      },
      {
        title: 'Run a pub crawl',
        text: 'The app finds pubs along your route, and the whole crew follows it live.',
        shot: 'crawl',
      },
      {
        title: 'Play photo bingo',
        text: 'One card of nine things to photograph, shared by everyone on the crawl.',
        shot: 'bingo',
      },
      {
        title: 'See where your mates are',
        text: 'Check-ins, 24-hour stories, cheers and comments.',
        shot: 'feed',
      },
      {
        title: 'Find something on',
        text: 'Quizzes, bands and matches nearby, on a map of UK pubs.',
        shot: 'whatsOn',
      },
      {
        title: 'Keep your lot together',
        text: 'Groups get their own table, with points that restart each season.',
        shot: 'group',
      },
    ],
  },
  {
    tab: 'For pubs',
    heading: 'For running the pub',
    features: [
      {
        title: 'Snap the chalkboard',
        text: 'A photo of the board becomes a list of events, ready to check and publish.',
        drawing: 'board',
      },
      {
        title: 'Reach regulars',
        text: 'Send one message a week to everyone who has saved the pub.',
        shot: 'owner',
      },
      {
        title: 'Claim a page',
        text: 'It takes a few steps, and the page goes live straight away.',
        shot: 'pub',
      },
      {
        title: 'Fill the walls',
        text: 'Posters, table cards and a TV screen all use the same week of events.',
        drawing: 'poster',
      },
      {
        title: 'See what’s working',
        text: 'Offers have their own QR codes. Views and check-ins are totals, never named people.',
        drawing: 'totals',
      },
    ],
  },
]

const side = ref(0)
const at = ref(0)
const current = computed(() => sides[side.value]!.features[at.value]!)
function show(i: number) {
  side.value = i
  at.value = 0
}
</script>

<template>
  <div class="top">
    <h2 class="h2">{{ sides[side]!.heading }}</h2>
    <div class="switch" role="group" aria-label="Who is it for?">
      <span class="thumb" aria-hidden="true" :style="{ transform: `translateX(${side * 100}%)` }" />
      <button
        v-for="(s, i) in sides"
        :key="s.tab"
        type="button"
        :aria-pressed="i === side"
        @click="show(i)"
      >
        {{ s.tab }}
      </button>
    </div>
  </div>
  <div class="tour">
    <div class="list">
      <button
        v-for="(f, i) in sides[side]!.features"
        :key="f.title"
        type="button"
        :aria-pressed="i === at"
        @click="at = i"
      >
        <strong>{{ f.title }}</strong>
        <span>{{ f.text }}</span>
      </button>
    </div>
    <div class="stage">
      <img v-if="current.shot" :key="current.shot" class="in" v-bind="shots[current.shot]" />
      <div
        v-else-if="current.drawing === 'board'"
        class="board in"
        role="img"
        aria-label="Drawing of a pub chalkboard listing the week"
      >
        <strong>What’s on</strong>
        <div><b>Wed</b>Quiz, 8pm</div>
        <div><b>Fri</b>Live music</div>
        <div><b>Sat</b>The match</div>
        <div><b>Sun</b>Roasts</div>
      </div>
      <div
        v-else-if="current.drawing === 'poster'"
        class="posters in"
        role="img"
        aria-label="Drawing of a poster, a table card and a TV screen showing the same quiz night"
      >
        <div class="poster">Quiz night<span>Wednesday, 8pm</span></div>
        <div class="table">Quiz night<span>Wed, 8pm</span></div>
        <div class="tv">Quiz night<span>Tonight, 8pm</span></div>
      </div>
      <div
        v-else
        class="offer in"
        role="img"
        aria-label="Drawing of an offer, claimed 24 times and used 17 times"
      >
        <strong>Pie and a pint</strong>
        <svg
          width="120"
          height="120"
          viewBox="0 0 9 9"
          shape-rendering="crispEdges"
          aria-hidden="true"
        >
          <path
            d="M0 0h3v3H0zM6 0h3v3H6zM0 6h3v3H0zM4 0h1v2H4zM4 3h2v1H4zM0 4h2v1H0zM3 4h1v2H3zM7 4h2v1H7zM5 5h2v1H5zM4 7h2v1H4zM7 6h1v2H7zM6 8h1v1H6zM8 8h1v1H8z"
            fill="#1a1206"
          />
          <path d="M1 1h1v1H1zM7 1h1v1H7zM1 7h1v1H1z" fill="#f49e0b" />
        </svg>
        <div>
          <p><b>24</b>claimed</p>
          <p><b>17</b>used</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.top {
  display: flex;
  flex-wrap: wrap;
  gap: 24px 48px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--gap-head);
}
.switch {
  position: relative;
  display: inline-flex;
  flex: none;
  padding: 5px;
  border-radius: 999px;
  background: #1a1206;
}
.switch button,
.thumb {
  width: 148px;
  border-radius: 999px;
}
.switch button {
  position: relative;
  min-height: 48px;
  border: 0;
  padding: 0;
  background: none;
  color: #fff6e0;
  font-weight: 700;
}
.switch button[aria-pressed='true'] {
  color: #1a1206;
}
.thumb {
  position: absolute;
  left: 5px;
  top: 5px;
  bottom: 5px;
  background: #f49e0b;
}
.tour {
  display: flex;
  gap: 40px 72px;
}
.list {
  flex: 1.1 1 0;
  min-width: 0;
  align-self: flex-start;
  border-bottom: 2px solid #1a1206;
}
.list button {
  display: block;
  width: 100%;
  padding: 18px 20px 20px;
  border: 0;
  border-top: 2px solid #1a1206;
  background: none;
  text-align: left;
  outline-offset: -4px;
  transition: background-color 0.2s;
}
.list button:hover {
  background: #ffefc9;
}
.list button[aria-pressed='true'] {
  background: #ffdf9a;
}
.list strong,
.list span {
  display: block;
}
.list strong {
  font-size: clamp(22px, 2.1vw, 30px);
  line-height: 1.15;
  letter-spacing: -0.025em;
}
.list span {
  max-width: 48ch;
  margin-top: 4px;
}
.stage {
  flex: 1 1 0;
  min-width: 0;
  min-height: 740px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 24px;
  background: #f49e0b;
}
.stage > img {
  width: min(330px, 78%);
}
.board {
  width: min(390px, 82%);
  padding: 36px 34px;
  background: #1f3a2d;
  border: 14px solid #8a4b1f;
  border-radius: 10px;
  color: #f7f3e8;
  font-size: clamp(21px, 2.4vw, 26px);
  rotate: -3deg;
}
.board strong {
  display: block;
  margin-bottom: 20px;
  font-size: 38px;
}
.board div {
  display: flex;
  gap: 18px;
  padding: 7px 0;
}
.board b {
  flex: 0 0 64px;
  color: #f5c14b;
}
.posters {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  align-items: flex-end;
  justify-content: center;
  width: 100%;
  padding: 20px;
  color: #fff6e0;
  font-weight: 800;
  line-height: 1;
}
.posters span {
  display: block;
  margin-top: 12px;
  color: #f49e0b;
  letter-spacing: 0;
}
.poster {
  width: min(210px, 52%);
  height: 290px;
  padding: 22px;
  background: #16466f;
  font-size: 44px;
  letter-spacing: -0.04em;
}
.poster span {
  font-size: 20px;
}
.table {
  width: min(120px, 32%);
  height: 160px;
  padding: 14px;
  background: #1a1206;
  font-size: 24px;
}
.table span {
  font-size: 14px;
}
.tv {
  width: 350px;
  max-width: 92%;
  height: 180px;
  padding: 22px;
  background: #16284e;
  border: 10px solid #1a1206;
  border-radius: 8px;
  font-size: 38px;
}
.tv span {
  font-size: 18px;
}
.offer {
  width: min(330px, 78%);
  padding: 30px;
  border-radius: 20px;
  background: #fff6e0;
}
.offer strong {
  font-size: 30px;
  line-height: 1.1;
  letter-spacing: -0.03em;
}
.offer svg {
  margin: 22px 0;
}
.offer div {
  display: flex;
  gap: 32px;
}
.offer b {
  display: block;
  font-size: 44px;
  line-height: 1;
  letter-spacing: -0.04em;
}
@media (max-width: 900px) {
  .tour {
    flex-direction: column-reverse;
  }
  .list {
    align-self: stretch;
  }
  .stage {
    flex: none;
    min-height: 0;
    height: 560px;
  }
  .stage > img {
    width: auto;
    height: 92%;
    max-width: none;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .thumb {
    transition: transform 0.28s var(--ease);
  }
  .in {
    animation: rise 0.35s var(--ease);
  }
  @keyframes rise {
    from {
      opacity: 0;
      translate: 0 16px;
    }
  }
}
</style>
