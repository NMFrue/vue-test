<script setup lang="ts">
import { RouterLink, type RouteLocationRaw } from 'vue-router'
 
withDefaults(
  defineProps<{
    to: RouteLocationRaw // Ziel wird vom Aufrufer festgelegt
    label?: string // für Screenreader und Tooltip
  }>(),
  { label: 'Hinzufügen' },
)
</script>
 
<template>
  <RouterLink :to="to" class="add-button" :aria-label="label" :title="label">+</RouterLink>
</template>
 
<style scoped lang="scss">
.add-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  font-size: 1.75rem;
  line-height: 1;
  color: #fff;
  text-decoration: none;
  background: #2563eb;
  border-radius: 50%;
 
  &:hover {
    background: #1d4ed8;
  }
}
</style>
 