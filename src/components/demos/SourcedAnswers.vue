<script setup lang="ts">
import { ref } from 'vue'

const answers = [
  {
    question: 'When did the letter arrive?',
    answer: '12 May',
    how: 'Read by a model',
    line: 0,
  },
  {
    question: 'When is a reply due?',
    answer: '26 May',
    how: 'Worked out by a rule',
    line: 3,
  },
  {
    question: 'How much is claimed?',
    answer: '£4,200',
    how: 'Read by a model',
    line: 2,
  },
]
const letter = [
  'Received by post on 12 May.',
  'The order arrived three weeks after the agreed date.',
  'We ask you to pay £4,200 for the cost of replacing it.',
  'Please reply within 14 days of receiving this letter.',
]
const at = ref(0)
</script>

<template>
  <div class="demo">
    <div class="answers" role="group" aria-label="Answers">
      <button
        v-for="(a, i) in answers"
        :key="a.question"
        type="button"
        :aria-pressed="i === at"
        @click="at = i"
      >
        <span>{{ a.question }}</span>
        <strong>{{ a.answer }}</strong>
        <span class="note">{{ a.how }}</span>
      </button>
    </div>
    <div class="letter">
      <p>Dear customer services,</p>
      <p v-for="(l, i) in letter" :key="l" :class="{ stamp: i === 0 }">
        <mark v-if="i === answers[at]!.line">{{ l }}</mark>
        <template v-else>{{ l }}</template>
      </p>
      <p class="sr" role="status">Source: {{ letter[answers[at]!.line] }}</p>
    </div>
    <p class="note about">A general example with a made-up letter, not the firm’s own screens.</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  gap: 16px 32px;
  align-items: start;
}
button {
  display: block;
  width: 100%;
  padding: 12px 0 14px;
  border: 0;
  border-top: 1px solid var(--rule);
  background: none;
  text-align: left;
  color: #4a575d;
}
button:hover,
button[aria-pressed='true'] {
  color: #12181b;
}
button[aria-pressed='true'] {
  border-top: 3px solid;
  padding-top: 10px;
}
button span,
button strong {
  display: block;
}
button strong {
  font-size: clamp(26px, 2.6vw, 42px);
  line-height: 1.15;
  letter-spacing: -0.015em;
  font-weight: 450;
}
.letter {
  position: relative;
  display: grid;
  gap: 1.1em;
  padding: clamp(24px, 3.2vw, 56px) clamp(22px, 3.2vw, 56px) clamp(44px, 6vw, 100px);
  background: #fff;
  font-family: 'Times New Roman', Times, serif;
  font-size: clamp(18px, 1.4vw, 22px);
  line-height: 1.55;
}
.stamp {
  order: -1;
  justify-self: end;
  padding: 2px 8px;
  border: 2px solid #b3200b;
  color: #b3200b;
  font:
    15px/1.5 'Special Gothic Variable',
    sans-serif;
  rotate: 2deg;
}
mark {
  padding: 2px 0;
  background: #ffe04d;
  color: #12181b;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
.about {
  grid-column: 1 / -1;
}
@media (max-width: 860px) {
  .demo {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (prefers-reduced-motion: no-preference) {
  mark {
    background: linear-gradient(#ffe04d, #ffe04d) left / 100% 100% no-repeat;
    animation: mark 0.45s var(--ease);
  }
  @keyframes mark {
    from {
      background-size: 0 100%;
    }
  }
}
</style>
