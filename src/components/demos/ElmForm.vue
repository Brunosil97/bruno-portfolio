<script setup lang="ts">
import { computed, ref } from 'vue'

const kinds = {
  'Christmas party': ['Date in December', 'Number of guests', 'Food and drink'],
  'Daytime room hire': ['Date and hours', 'What it’s for', 'Number of people'],
  'Private booking': ['Date', 'Occasion', 'Number of guests'],
}
const kind = ref<keyof typeof kinds>('Christmas party')
const fields = computed(() => ['Your name', ...kinds[kind.value]])
const pressed = ref(false)
</script>

<template>
  <form autocomplete="off" @submit.prevent="pressed = true">
    <div>
      <label for="kind">It’s about</label>
      <select id="kind" v-model="kind">
        <option v-for="(_, name) in kinds" :key="name">{{ name }}</option>
      </select>
    </div>
    <div v-for="(f, i) in fields" :key="f">
      <label :for="`field-${i}`">{{ f }}</label>
      <input :id="`field-${i}`" type="text" />
    </div>
    <p>
      <button type="submit">Send to the pub</button>
      <span role="status">{{ pressed ? 'This copy doesn’t send anything.' : '' }}</span>
    </p>
  </form>
</template>

<style scoped>
form > div {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 5fr);
  gap: 20px;
  align-items: center;
  border-top: 1px solid var(--rule);
}
input,
select {
  width: 100%;
  height: 54px;
  padding: 0 10px;
  border: 0;
  border-radius: 0;
  background: transparent;
  font-size: clamp(18px, 1.6vw, 24px);
}
select {
  margin-left: -4px;
  padding-left: 10px;
}
select option {
  color: #111;
}
input:focus-visible,
select:focus-visible {
  outline-offset: -2px;
}
p {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 20px;
  align-items: center;
  padding-top: 18px;
  border-top: 1px solid var(--rule);
}
button {
  min-height: 46px;
  padding: 0 20px;
  border: 0;
  background: #d9a441;
  color: #17251c;
}
button:hover {
  background: #e7b85c;
}
</style>
