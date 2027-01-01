<script setup lang="ts">
import { ref } from 'vue'

const kinds = [
  { name: 'Christmas party', fields: ['Date in December', 'Number of guests', 'Food and drink'] },
  { name: 'Daytime room hire', fields: ['Date and hours', 'What it’s for', 'Number of people'] },
  { name: 'Private booking', fields: ['Date', 'Occasion', 'Number of guests'] },
]
const kind = ref(0)
</script>

<template>
  <div class="words">
    <slot />
    <div class="kinds" role="group" aria-label="Type of enquiry">
      <button
        v-for="(k, i) in kinds"
        :key="k.name"
        type="button"
        class="pill"
        :aria-pressed="i === kind"
        @click="kind = i"
      >
        {{ k.name }}
      </button>
    </div>
  </div>
  <div class="form" aria-live="polite">
    <strong>{{ kinds[kind]!.name }}</strong>
    <div>Your name</div>
    <div v-for="f in kinds[kind]!.fields" :key="f">{{ f }}</div>
    <p>
      <span>Send to the pub</span>
      Illustration of the form, not a live one.
    </p>
  </div>
</template>

<style scoped>
.words {
  flex: 1 1 400px;
}
.kinds {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 28px;
}
.pill {
  --pill-line: #1e3a2b;
  --pill-ink: #1e3a2b;
}
.pill[aria-pressed='true'] {
  --pill-bg: #1e3a2b;
  --pill-ink: #f4ead4;
}
.form {
  flex: 1 1 420px;
  display: flex;
  flex-direction: column;
  min-height: 400px;
  padding: clamp(24px, 3vw, 40px);
  border-radius: 20px;
  background: #fff;
}
.form > strong {
  margin-bottom: 8px;
  font-size: 28px;
  letter-spacing: -0.03em;
}
.form > div {
  border-bottom: 2px solid #1e3a2b;
  padding: 12px 0 10px;
  color: #4c5c50;
}
.form p {
  margin-top: auto;
  padding-top: 24px;
  font-size: 15px;
  color: #4c5c50;
}
.form span {
  display: block;
  width: fit-content;
  margin-bottom: 14px;
  padding: 11px 22px;
  border-radius: 999px;
  background: #1e3a2b;
  color: #f4ead4;
  font-size: 18px;
  font-weight: 700;
}
</style>
