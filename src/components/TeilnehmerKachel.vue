<script setup lang="ts">
import type { Participant } from '@/types'
 
defineProps<{
  participant: Participant
}>()
</script>
 
<template>
  <article class="tile">
    <h3 class="tile__name">{{ participant.firstName }} {{ participant.lastName }}</h3>
    <a class="tile__mail" :href="`mailto:${participant.email}`">{{ participant.email }}</a>
  </article>
</template>
 
<style scoped lang="scss">
.tile {
  padding: 1rem 1.25rem;
  border: 1px solid #ddd;
  border-radius: 0.5rem;
 
  &__name {
    margin: 0 0 0.25rem;
    font-size: 1.1rem;
  }
 
  &__mail {
    color: #555;
    font-size: 0.9rem;
  }
}
</style>
 