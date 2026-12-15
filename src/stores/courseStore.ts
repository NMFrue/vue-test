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
 
  function courseById(id: number): Course | undefined {
    return courses.value.find((course) => course.id === id)
  }
 
  function participantsOfCourse(courseId: number): Participant[] {
    return participants.value.filter((p) => p.courseIds.includes(courseId))
  }
 
  return { courses, participants, loadTestData, courseById, participantsOfCourse }
})
 