<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useCourseStore } from '@/stores/courseStore'
import TeilnehmerKachel from '@/components/TeilnehmerKachel.vue'
import AddButton from '@/components/AddButton.vue'
 
const route = useRoute()
const store = useCourseStore()
 
// Route-Parameter sind Text, die IDs im Store sind Zahlen
const courseId = computed(() => Number(route.params.id))
const course = computed(() => store.courseById(courseId.value))
const participants = computed(() => store.participantsOfCourse(courseId.value))
</script>
 
<template>
  <main class="content">
    <RouterLink to="/">← Zur Übersicht</RouterLink>
 
    <template v-if="course">
      <h1>{{ course.name }}</h1>
      <p class="description">{{ course.description }}</p>
      <p class="meta">
        Start: {{ course.startDate }} · Teilnehmer: {{ participants.length }} von
        {{ course.maxParticipants }}
      </p>
 
      <h2>Teilnehmer</h2>
      <ul v-if="participants.length" class="participants">
        <li v-for="participant in participants" :key="participant.id">
          <TeilnehmerKachel :participant="participant" />
        </li>
      </ul>
      <p v-else>Für diesen Kurs gibt es noch keine Anmeldungen.</p>
 
      <div class="actions">
        <AddButton
          :to="{ name: 'course-add-participant', params: { id: courseId } }"
          label="Teilnehmer hinzufügen"
        />
      </div>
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
 
.description {
  color: #555;
}
 
.meta {
  color: #777;
  font-size: 0.9rem;
}
 
.actions {
  margin-top: 1.5rem;
}
 
.participants {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
  gap: 0.75rem;
  padding: 0;
  list-style: none;
}
</style>
 