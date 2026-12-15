import type { Course, Participant } from '@/types'

export const testCourses: Course[] = [
  {
    id: 1,
    name: 'Einführung in TypeScript',
    description: 'Grundlagen der Sprache: Typen, Interfaces, Generics.',
    startDate: '2027-01-18',
    maxParticipants: 12,
  },
  {
    id: 2,
    name: 'Vue 3 Praxis',
    description: 'Komponenten, Composition API, Router und Pinia.',
    startDate: '2027-02-08',
    maxParticipants: 10,
  },
  {
    id: 3,
    name: 'Datenbanken mit SQL',
    description: 'Relationale Modelle, Abfragen, Joins.',
    startDate: '2027-03-01',
    maxParticipants: 15,
  },
  {
    id: 4,
    name: 'Testen mit Vitest',
    description: 'Unit-Tests für Komponenten und Stores.',
    startDate: '2027-03-22',
    maxParticipants: 8,
  },
]

export const testParticipants: Participant[] = [
  { id: 1, firstName: 'Anna', lastName: 'Becker', email: 'anna.becker@example.com', courseIds: [1, 2] },
  { id: 2, firstName: 'Ben', lastName: 'Schmidt', email: 'ben.schmidt@example.com', courseIds: [2] },
  { id: 3, firstName: 'Clara', lastName: 'Wagner', email: 'clara.wagner@example.com', courseIds: [1, 3] },
  { id: 4, firstName: 'David', lastName: 'Fischer', email: 'david.fischer@example.com', courseIds: [3, 4] },
  { id: 5, firstName: 'Eva', lastName: 'Weber', email: 'eva.weber@example.com', courseIds: [] },
]
