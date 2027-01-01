<script setup lang="ts">
import { computed, ref } from 'vue'

const fridays = ['8 January', '15 January']
const friday = ref<number>()
const published = ref(false)

const label = computed(() =>
  friday.value === undefined
    ? 'Choose the Friday first'
    : published.value
      ? 'Published'
      : 'Publish the week',
)
function choose(i: number) {
  friday.value = i
  published.value = false
}
function publish() {
  if (friday.value !== undefined) published.value = true
}
</script>

<template>
  <div class="demo">
    <div
      class="board"
      role="img"
      aria-label="Drawing of a chalkboard: quiz Wednesday 8pm, live music Friday, roasts Sunday"
    >
      <strong>What’s on</strong>
      <span>Wed</span> Quiz, 8pm<br /><span>Fri</span> Live music<br /><span>Sun</span> Roasts
    </div>
    <div class="card">
      <div><strong>Quiz</strong><br />Wednesday 6 January, 8pm</div>
      <div>
        <strong>Live music</strong><br />
        <span aria-live="polite">{{
          friday === undefined ? 'Which Friday is this?' : `Friday ${fridays[friday]}`
        }}</span>
        <div class="choices" role="group" aria-label="Which Friday?">
          <button
            v-for="(f, i) in fridays"
            :key="f"
            type="button"
            :aria-pressed="i === friday"
            @click="choose(i)"
          >
            {{ f }}
          </button>
        </div>
      </div>
      <div><strong>Roasts</strong><br />Sunday 10 January</div>
      <button class="publish" type="button" :aria-disabled="friday === undefined" @click="publish">
        {{ label }}
      </button>
      <p>Illustration of the feature, with made-up events.</p>
    </div>
  </div>
</template>

<style scoped>
.demo {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
.board {
  flex: 1 1 200px;
  background: #1f3a2d;
  border: 12px solid #8a4b1f;
  border-radius: 10px;
  color: #f7f3e8;
  padding: 26px 24px;
  font-size: 22px;
  line-height: 1.3;
}
.board strong {
  display: block;
  font-size: 32px;
  margin-bottom: 18px;
}
.board span {
  color: #f5c14b;
}
.card {
  flex: 1.5 1 280px;
  display: flex;
  flex-direction: column;
  background: #fff;
  color: #1a0702;
  border-radius: 20px;
  padding: 24px;
}
.card > div {
  padding: 14px 0;
}
.card > div:first-child {
  padding-top: 0;
}
.card > div + div {
  border-top: 1px solid #eadfdb;
}
.choices {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
button {
  min-height: 44px;
  padding: 0 18px;
  border: 2px solid #1a0702;
  border-radius: 999px;
  background: #fff;
  font-weight: 700;
  transition:
    background-color 0.2s,
    color 0.2s;
}
button[aria-pressed='true'],
.publish {
  background: #1a0702;
  color: #fff;
}
.publish {
  min-height: 48px;
  margin-top: auto;
}
.publish[aria-disabled='true'] {
  background: #efe3df;
  border-color: #efe3df;
  color: #6b5953;
  cursor: default;
}
p {
  margin-top: 12px;
  font-size: 14px;
  color: #6b5953;
}
</style>
