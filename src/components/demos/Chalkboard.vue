<script setup lang="ts">
import { ref } from 'vue'

const fridays = ['8 January', '15 January']
const friday = ref<number>()
</script>

<template>
  <figure>
    <div
      class="board"
      role="img"
      aria-label="Chalkboard: this week, quiz Wed 8, live music Fri, roasts Sunday 12 till gone"
    >
      <b>This week</b>
      <span>Quiz Wed 8</span>
      <span class="ask">Live music Fri</span>
      <span>Roasts Sunday,</span>
      <span class="late">12 till gone</span>
    </div>
    <table>
      <caption class="sr">
        What the app made of the chalkboard
      </caption>
      <tbody>
        <tr>
          <th scope="row">Quiz</th>
          <td>Wednesday 6 January, 8pm</td>
        </tr>
        <tr>
          <th scope="row">Live music</th>
          <td>
            <span aria-live="polite">{{
              friday === undefined ? 'Which Friday?' : `Friday ${fridays[friday]}`
            }}</span>
            <span class="choices" role="group" aria-label="Which Friday?">
              <button
                v-for="(f, i) in fridays"
                :key="f"
                type="button"
                :aria-pressed="i === friday"
                @click="friday = i"
              >
                {{ f }}
              </button>
            </span>
          </td>
        </tr>
        <tr>
          <th scope="row">Roasts</th>
          <td>Sunday 10 January, from noon</td>
        </tr>
      </tbody>
    </table>
    <figcaption class="note">A simplified version with a made-up pub. Pick a Friday.</figcaption>
  </figure>
</template>

<style scoped>
@import '@fontsource/gochi-hand/latin-400.css';

.board {
  display: flex;
  flex-direction: column;
  padding: clamp(20px, 3vw, 44px) clamp(22px, 3.4vw, 52px) clamp(24px, 3vw, 48px);
  background: #20262a;
  color: #f4f1e6;
  font:
    clamp(30px, 3.5vw, 56px)/1.12 'Gochi Hand',
    cursive;
}
.board b {
  width: fit-content;
  margin-bottom: 0.3em;
  padding-right: 0.5em;
  border-bottom: 3px solid;
  border-radius: 0 0 40% 60%;
  font-size: 1.25em;
  font-weight: 400;
  rotate: -1.5deg;
}
.board span:nth-child(2) {
  rotate: -0.6deg;
}
.ask {
  margin-left: 0.5em;
  rotate: 0.7deg;
  color: #ffc45c;
}
.late {
  margin-left: 2.4em;
}
table {
  width: 100%;
  border-collapse: collapse;
  background: #fff6e0;
  color: #17222e;
}
th,
td {
  padding: 13px 20px;
  text-align: left;
  vertical-align: top;
}
tr + tr > * {
  border-top: 1px solid #d9cfb5;
}
th {
  width: 30%;
  font-weight: 650;
}
.choices {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  margin-left: 16px;
}
button {
  min-height: 27px;
  padding: 0;
  border: 0;
  background: none;
  text-decoration: underline;
  text-underline-offset: 3px;
}
button[aria-pressed='true'] {
  text-decoration: none;
  opacity: 0.68;
}
figcaption {
  padding-top: 12px;
}
@media (max-width: 860px) {
  th,
  td {
    padding: 12px 14px;
  }
  .choices {
    display: flex;
    margin: 0;
  }
  button {
    min-height: 40px;
  }
}
</style>
