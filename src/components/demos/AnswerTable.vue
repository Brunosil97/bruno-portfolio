<script setup lang="ts">
import { computed, ref } from 'vue'

const questions = ['Notice period', 'Renews itself', 'Who can end it']
const documents = [
  {
    name: 'Office lease',
    answers: ['3 months', 'No', 'Either side'],
    quotes: [
      '“…on three months’ written notice.”',
      '“…ends on the final day of the term.”',
      '“Either party may end this lease…”',
    ],
  },
  {
    name: 'Cleaning contract',
    answers: ['6 months', 'Yes', 'The customer'],
    quotes: [
      '“…no less than six months before…”',
      '“…continues for a further year unless…”',
      '“The customer may end this contract…”',
    ],
  },
  {
    name: 'Software licence',
    answers: ['6 months', 'Yes', 'Either side'],
    quotes: [
      '“…six months’ notice in writing.”',
      '“…renews each year on the same terms.”',
      '“Either party may give notice…”',
    ],
  },
]
const at = ref({ row: 0, col: 0 })
const source = computed(() => {
  const { row, col } = at.value
  const doc = documents[row]!
  return { where: `${doc.name}, page ${row + col + 2}:`, quote: doc.quotes[col] }
})
</script>

<template>
  <div class="rows" role="group" aria-label="Example table of answers">
    <div v-for="(d, row) in documents" :key="d.name" class="row">
      <strong>{{ d.name }}</strong>
      <button
        v-for="(a, col) in d.answers"
        :key="col"
        type="button"
        :aria-pressed="at.row === row && at.col === col"
        @click="at = { row, col }"
      >
        <span>{{ questions[col] }}</span>
        <b>{{ a }}</b>
      </button>
    </div>
  </div>
  <p role="status">
    <strong>{{ source.where }}</strong> {{ source.quote }}
  </p>
</template>

<style scoped>
.rows {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.row {
  display: grid;
  grid-template-columns: 1.1fr 1fr 1fr 1fr;
  gap: 10px;
}
.row > strong {
  display: flex;
  align-items: center;
  font-size: 22px;
  letter-spacing: -0.02em;
}
button {
  min-width: 0;
  padding: 16px 18px;
  border: 2px solid #4a2fbd;
  border-radius: 12px;
  background: #fff;
  text-align: left;
  transition:
    background-color 0.2s,
    color 0.2s;
}
button[aria-pressed='true'] {
  background: #4a2fbd;
  color: #fff;
}
button span {
  display: block;
  font-size: 16px;
}
button b {
  display: block;
  font-size: 22px;
  line-height: 1.2;
  letter-spacing: -0.02em;
}
p {
  margin-top: 16px;
  padding: 20px 24px;
  border-radius: 14px;
  background: #1b0f52;
  color: #efeaff;
  font-size: 20px;
}
@media (max-width: 760px) {
  .row {
    grid-template-columns: 1fr 1fr;
    padding-bottom: 14px;
  }
  .row > strong {
    grid-column: 1 / -1;
  }
  button {
    padding: 12px 14px;
  }
}
</style>
