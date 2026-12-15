<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useCourseStore } from '@/stores/courseStore'
import KursElement from '@/components/KursElement.vue'
 
const { courses, participants } = storeToRefs(useCourseStore())
 
const stats = computed(() => [
  { label: 'Kurse', value: courses.value.length },
  { label: 'Teilnehmer', value: participants.value.length },
  {
    label: 'Anmeldungen',
    value: participants.value.reduce((sum, p) => sum + p.courseIds.length, 0),
  },
])
</script>
 
<template>
  <header class="header">
    <strong>Kursverwaltung</strong>
  </header>
 
  <main class="content">
    <h1>Übersicht</h1>
    <p class="intro">Willkommen in der Kurs- und Teilnehmerverwaltung.</p>
 
    <ul class="stats">
      <li v-for="stat in stats" :key="stat.label" class="stat">
        <span class="stat__value">{{ stat.value }}</span>
        <span class="stat__label">{{ stat.label }}</span>
      </li>
    </ul>
 
    <h2>Kurse</h2>
    <ul class="courses">
      <li v-for="course in courses" :key="course.id">
        <KursElement :id="course.id" :name="course.name" />
      </li>
    </ul>
  </main>
</template>
 
<style scoped lang="scss">
.header {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #ddd;
}
 
.content {
  max-width: 60rem;
  margin: 0 auto;
  padding: 1.5rem;
}
 
.intro {
  color: #555;
}
 
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: 1rem;
  margin: 1.5rem 0 2rem;
  padding: 0;
  list-style: none;
}
 
.stat {
  display: flex;
  flex-direction: column;
  padding: 1.25rem;
  border: 1px solid #ddd;
  border-radius: 0.5rem;
 
  &__value {
    font-size: 2rem;
    font-weight: 700;
  }
 
  &__label {
    color: #555;
  }
}
 
.courses {  
  display: grid;
  gap: 0.75rem;
  padding: 0;
  list-style: none;
}
</style>
 