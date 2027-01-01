<script setup lang="ts">
import { ref } from 'vue'

const answers = [
  {
    question: 'When did the letter arrive?',
    answer: '12 May',
    how: 'Read by AI, with its source',
    line: 0,
  },
  {
    question: 'When is a reply due?',
    answer: '26 May',
    how: 'Worked out by a rule, from 12 May',
    line: 3,
  },
  {
    question: 'How much is claimed?',
    answer: '£4,200',
    how: 'Read by AI, with its source',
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
    <div class="answers">
      <button
        v-for="(a, i) in answers"
        :key="a.question"
        type="button"
        :aria-pressed="i === at"
        @click="at = i"
      >
        <span>{{ a.question }}</span>
        <strong>{{ a.answer }}</strong>
        <span>{{ a.how }}</span>
      </button>
    </div>
    <div class="letter">
      <strong>Letter about a late delivery</strong>
      <p v-for="(l, i) in letter" :key="l">
        <mark v-if="i === answers[at]!.line">{{ l }}</mark>
        <template v-else>{{ l }}</template>
      </p>
      <p class="sr" role="status">Source: {{ letter[answers[at]!.line] }}</p>
    </div>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 24px;
}
.answers {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
button {
  padding: 18px 22px;
  border: 2px solid #0b4f4a;
  border-radius: 14px;
  background: none;
  text-align: left;
  transition:
    background-color 0.2s,
    color 0.2s;
}
button[aria-pressed='true'] {
  background: #0b4f4a;
  color: #e2f6ec;
}
button span,
button strong {
  display: block;
}
button strong {
  margin-bottom: 6px;
  font-size: 28px;
  line-height: 1.15;
  letter-spacing: -0.03em;
}
.letter {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: clamp(24px, 3.4vw, 48px);
  background: #fff;
  font-size: 20px;
  line-height: 1.7;
}
.letter strong {
  font-size: 24px;
}
mark {
  margin-left: -6px;
  padding: 4px 6px;
  background: #ffd166;
  color: inherit;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
.sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
@media (max-width: 900px) {
  .demo {
    grid-template-columns: 1fr;
  }
}
@media (prefers-reduced-motion: no-preference) {
  mark {
    animation: mark 0.28s;
  }
  @keyframes mark {
    from {
      background: transparent;
    }
  }
}
</style>
