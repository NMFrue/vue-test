export interface Course {
  id: number
  name: string
  description: string
  startDate: string // ISO-Datum, z. B. '2027-01-18'
  maxParticipants: number
}

export interface Participant {
  id: number
  firstName: string
  lastName: string
  email: string
  courseIds: number[] // Kurse, für die die Person angemeldet ist
}
