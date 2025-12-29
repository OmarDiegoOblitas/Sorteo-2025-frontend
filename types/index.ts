export interface Sorteo {
  id: number
  title: string
  description: string
  fullDescription?: string
  image: string
  category: string
  value: number
  participants: number
  ticketsAvailable: number
  daysLeft: number
  progress: number
  status: 'active' | 'finished' | 'upcoming'
  drawDate: string
  features?: string[]
}

export interface Ticket {
  number: string
  id: string
  date: string
  qrData: string
  sorteoId: number
  sorteoTitle: string
}

export interface User {
  name: string
  email: string
  phone?: string
  registrationDate: string
}
