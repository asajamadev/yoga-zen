export interface User {
  id: string
  email: string
  name: string
  role: 'user' | 'admin'
  created_at: string
}

export interface YogaClass {
  id: string
  name: string
  description: string
  duration_minutes: number
  max_capacity: number
  price: number
  image_url?: string
  level: 'principiante' | 'intermedio' | 'avanzado' | 'todos'
  active: boolean
}

export interface Schedule {
  id: string
  class_id: string
  day_of_week: number
  start_time: string
  end_time: string
  instructor: string
  yoga_class?: YogaClass
}

export interface Booking {
  id: string
  user_id: string
  schedule_id: string
  booking_date: string
  status: 'confirmed' | 'cancelled' | 'completed'
  created_at: string
  schedule?: Schedule
}

export interface Testimonial {
  id: string
  name: string
  text: string
  rating: number
  avatar_url?: string
}

export interface ContactForm {
  name: string
  email: string
  phone: string
  message: string
}

export interface AuthForm {
  email: string
  password: string
}
