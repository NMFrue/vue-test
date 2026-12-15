<script setup lang="ts" generic="T">
import { computed, ref } from 'vue'
 
const props = withDefaults(
  defineProps<{
    items: T[]
    itemKey: (item: T) => string | number // eindeutiger Schlüssel pro Eintrag
    searchText: (item: T) => string // Text, in dem gesucht wird
    placeholder?: string
    emptyText?: string
  }>(),
  {
    placeholder: 'Suchen …',
    emptyText: 'Keine Treffer.',
  },
)
 
defineSlots<{
  item(props: { item: T }): unknown
}>()
 
const query = ref('')
 
const filteredItems = computed(() => {
  const q = query.value.trim().toLowerCase()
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
 