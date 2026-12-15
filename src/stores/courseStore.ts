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
 
  function participantsNotInCourse(courseId: number): Participant[] {
    return participants.value.filter((p) => !p.courseIds.includes(courseId))
  }
 
  // Gibt false zurück, wenn nichts hinzugefügt wurde (unbekannt, schon angemeldet, Kurs voll)
  function addParticipantToCourse(participantId: number, courseId: number): boolean {
    const participant = participants.value.find((p) => p.id === participantId)
    const course = courseById(courseId)
    if (!participant || !course) return false
    if (participant.courseIds.includes(courseId)) return false
    if (participantsOfCourse(courseId).length >= course.maxParticipants) return false
 
    participant.courseIds.push(courseId)
    return true
  }
 
  return {
    courses,
    participants,
    loadTestData,
    courseById,
    participantsOfCourse,
    participantsNotInCourse,
    addParticipantToCourse,
  }
})
 