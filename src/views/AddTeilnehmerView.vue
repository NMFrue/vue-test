<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useCourseStore } from '@/stores/courseStore'
import type { Participant } from '@/types'
import SuchListe from '@/components/SuchListe.vue'
 
const route = useRoute()
const store = useCourseStore()
 
const courseId = computed(() => Number(route.params.id))
const course = computed(() => store.courseById(courseId.value))
 
// Nur Personen, die noch nicht im Kurs sind
const candidates = computed(() => store.participantsNotInCourse(courseId.value))
 
const isFull = computed(
  () =>
    !!course.value &&
    store.participantsOfCourse(courseId.value).length >= course.value.maxParticipants,
)
 
function fullName(p: Participant) {
  return `${p.firstName} ${p.lastName}`
}
 
function add(p: Participant) {
  store.addParticipantToCourse(p.id, courseId.value)
}
</script>
 
<template>
  <main class="content">
    <RouterLink :to="{ name: 'course-detail', params: { id: courseId } }">
      ← Zurück zum Kurs
    </RouterLink>
 
    <template v-if="course">
      <h1>Teilnehmer hinzufügen</h1>
      <p class="meta">{{ course.name }}</p>
      <p v-if="isFull" class="full">Der Kurs ist voll, es können keine Teilnehmer mehr hinzugefügt werden.</p>
 
      <SuchListe
        :items="candidates"
        :item-key="(p) => p.id"
        :search-text="(p) => `${fullName(p)} ${p.email}`"
        placeholder="Teilnehmer suchen (Name oder E-Mail)"
        empty-text="Keine passenden Teilnehmer gefunden."
      >
        <template #item="{ item }">
          <div class="row">
            <div>
              <strong>{{ fullName(item) }}</strong>
              <div class="mail">{{ item.email }}</div>
            </div>
            <button type="button" :disabled="isFull" @click="add(item)">Hinzufügen</button>
          </div>
        </template>
      </SuchListe>
    </template>
 
    <p v-else>Kurs nicht gefunden.</p>
  </main>
</template>
 
<style scoped lang="scss">
.content {
  max-width: 60rem;
  margin: 0 auto;
  padding: 1.5rem;
}
 
.meta {
  color: #777;
}
 
.full {
  color: #b45309;
}
 
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 0.5rem;
}
 
.mail {
  color: #555;
  font-size: 0.9rem;
}
 
button {
  padding: 0.5rem 1rem;
  font: inherit;
  cursor: pointer;
 
  &:disabled {
    cursor: not-allowed;
  }
}
</style>
 