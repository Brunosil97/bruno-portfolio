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
  return { where: `${doc.name}, page ${row + col + 2}`, quote: doc.quotes[col] }
})
</script>

<template>
  <div>
    <div class="scroll">
      <table>
        <thead>
          <tr>
            <td></td>
            <th v-for="q in questions" :key="q" scope="col">{{ q }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(d, row) in documents" :key="d.name">
            <th scope="row">{{ d.name }}</th>
            <td v-for="(a, col) in d.answers" :key="col">
              <button
                type="button"
                :aria-pressed="at.row === row && at.col === col"
                @click="at = { row, col }"
              >
                {{ a }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="source" role="status">
      <span>{{ source.quote }}</span>
      <span class="note">{{ source.where }}</span>
    </p>
    <p class="note">A general example with made-up documents, not the firm’s own screens.</p>
  </div>
</template>

<style scoped>
.scroll {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
}
th,
td {
  padding: 0;
  border: 1px solid #c3ccd0;
  text-align: left;
  font-weight: 400;
}
th,
button {
  padding: 13px 14px;
}
thead th {
  color: #4a575d;
}
button {
  display: block;
  width: 100%;
  border: 0;
  background: none;
  text-align: left;
}
button:hover {
  background: #f1f4f5;
}
button:focus-visible {
  outline-offset: -3px;
}
button[aria-pressed='true'] {
  background: #ffe04d;
}
.source {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 20px;
  align-items: baseline;
  justify-content: space-between;
  min-height: 3.6em;
  padding: 18px 0;
  font-size: clamp(20px, 1.9vw, 30px);
  line-height: 1.3;
}
@media (max-width: 860px) {
  th,
  button {
    padding: 11px 8px;
    font-size: 15px;
    line-height: 1.3;
  }
}
</style>
