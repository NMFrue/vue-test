<script setup lang="ts" generic="T">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
 
const props = withDefaults(
  defineProps<{
    items: T[]
    itemKey: (item: T) => string | number // eindeutiger Schlüssel pro Eintrag
    searchText: (item: T) => string // Text, in dem gesucht wird
    placeholder?: string
    emptyText?: string
    debounceMs?: number // Wartezeit nach der letzten Eingabe in Millisekunden
  }>(),
  {
    placeholder: 'Suchen …',
    emptyText: 'Keine Treffer.',
    debounceMs: 1000,
  },
)
 
defineSlots<{
  item(props: { item: T }): unknown
}>()
 
// query: aktueller Inhalt des Eingabefelds (sofort)
// debouncedQuery: der Wert, nach dem tatsächlich gefiltert wird (verzögert)
const query = ref('')
const debouncedQuery = ref('')
let timer: ReturnType<typeof setTimeout> | undefined
 
watch(query, (value) => {
  clearTimeout(timer)
  timer = setTimeout(() => {
    debouncedQuery.value = value
  }, props.debounceMs)
})
 
onBeforeUnmount(() => clearTimeout(timer))
 
const filteredItems = computed(() => {
  const q = debouncedQuery.value.trim().toLowerCase()
  if (!q) return props.items
  return props.items.filter((item) => props.searchText(item).toLowerCase().includes(q))
})
</script>
 
<template>
  <div class="search-list">
    <input
      v-model="query"
      type="search"
      class="search-list__input"
      :placeholder="placeholder"
      :aria-label="placeholder"
    />
 
    <ul v-if="filteredItems.length" class="search-list__items">
      <li v-for="item in filteredItems" :key="itemKey(item)" class="search-list__item">
        <slot name="item" :item="item" />
      </li>
    </ul>
    <p v-else class="search-list__empty">{{ emptyText }}</p>
  </div>
</template>
 
<style scoped lang="scss">
.search-list {
  &__input {
    box-sizing: border-box;
    width: 100%;
    padding: 0.75rem 1rem;
    font: inherit;
    border: 1px solid #ccc;
    border-radius: 0.5rem;
  }
 
  &__items {
    display: grid;
    gap: 0.5rem;
    margin: 1rem 0 0;
    padding: 0;
    list-style: none;
  }
 
  &__empty {
    color: #777;
  }
}
</style>
 