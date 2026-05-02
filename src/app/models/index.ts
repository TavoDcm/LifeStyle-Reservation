export interface Usuario {
  id: number
  nombre: string
  apellido: string
  email: string
  tipo: 'invitado' | 'cliente'
}

export interface AuthResponse {
  mensaje: string
  token: string
  usuario: Usuario
}

export interface Categoria {
  id: number
  nombre: string
  descripcion?: string
}

export interface Servicio {
  id: number
  nombre: string
  descripcion?: string
  duracionMinutos: number
  precio: number
  categoria: Categoria
}

export interface Profesional {
  id: number
  nombre: string
  apellido: string
  especialidad: string
  fotoUrl?: string
}

export interface HorasDisponibles {
  fecha: string
  diaSemana: string
  horasDisponibles: string[]
  horasOcupadas: string[]
}

export interface Reserva {
  id: number
  fecha: string
  hora: string
  estado: 'pendiente' | 'confirmada' | 'cancelada'
  notas?: string
  servicio: Servicio
  profesional: Profesional
}

export interface Resena {
  id: number
  calificacion: number
  comentario?: string
  createdAt: string
  usuario: { nombre: string; apellido: string }
}