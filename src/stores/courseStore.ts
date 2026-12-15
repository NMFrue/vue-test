import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Course, Participant } from '@/types'
import { testCourses, testParticipants } from '@/testData'

export const useCourseStore = defineStore('courses', () => {
  const courses = ref<Course[]>([])
  const participants = ref<Participant[]>([])

  function loadTestData() {
    // Kopien, damit spätere Änderungen die Testdaten nicht verändern
    courses.value = structuredClone(testCourses)
    participants.value = structuredClone(testParticipants)
  }

  return { courses, participants, loadTestData }
})
