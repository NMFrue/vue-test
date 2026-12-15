<script setup lang="ts">
import { RouterLink } from 'vue-router'
 
defineProps<{
  id: number
  name: string
}>()
</script>
 
<template>
  <RouterLink :to="{ name: 'course-detail', params: { id } }" class="course-item">
    {{ name }}
  </RouterLink>
</template>
 
<style scoped lang="scss">
.course-item {
  display: block;
  padding: 1rem 1.25rem;
  color: inherit;
  text-decoration: none;
  border: 1px solid #ddd;
  border-radius: 0.5rem;
 
  &:hover {
    background: #f5f5f5;
  }
}
</style>
 