import { Injectable } from '@angular/core'
import { HttpClient, HttpHeaders } from '@angular/common/http'
import { Observable } from 'rxjs'
import { AuthService } from './auth.service'
import { Servicio, Profesional, HorasDisponibles, Reserva, Resena } from '../models'

@Injectable({ providedIn: 'root' })
export class ApiService {
  private apiUrl = 'http://localhost:3000/api'

  constructor(private http: HttpClient, private auth: AuthService) {}

  private headers(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${this.auth.getToken()}` })
  }

  // Servicios
  getServicios(): Observable<Servicio[]> {
    return this.http.get<Servicio[]>(`${this.apiUrl}/servicios`)
  }

  // Profesionales
  getProfesionales(): Observable<Profesional[]> {
    return this.http.get<Profesional[]>(`${this.apiUrl}/profesionales`)
  }

  getProfesionalesPorServicio(servicioId: number): Observable<Profesional[]> {
    return this.http.get<Profesional[]>(`${this.apiUrl}/profesionales/servicio/${servicioId}`)
  }

  // Disponibilidad
  getHorasDisponibles(profesionalId: number, fecha: string): Observable<HorasDisponibles> {
    return this.http.get<HorasDisponibles>(
      `${this.apiUrl}/disponibilidad/horas?profesionalId=${profesionalId}&fecha=${fecha}`
    )
  }

  // Reservas (requieren token)
  crearReserva(datos: { servicioId: number; profesionalId: number; fecha: string; hora: string; notas?: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/reservas`, datos, { headers: this.headers() })
  }

  getMisReservas(): Observable<Reserva[]> {
    return this.http.get<Reserva[]>(`${this.apiUrl}/reservas/mis-reservas`, { headers: this.headers() })
  }

  cancelarReserva(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/reservas/${id}/cancelar`, {}, { headers: this.headers() })
  }

  // Reseñas
  getResenas(): Observable<Resena[]> {
    return this.http.get<Resena[]>(`${this.apiUrl}/resenas`)
  }

  crearResena(datos: { reservaId: number; calificacion: number; comentario?: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/resenas`, datos, { headers: this.headers() })
  }
  getDisponibilidad(profesionalId: number, dia: string): Observable<any[]> {
  return this.http.get<any[]>(
    `${this.apiUrl}/disponibilidad?profesionalId=${profesionalId}&dia=${dia}`
  )
}
}