import { Injectable, PLATFORM_ID, Inject } from '@angular/core'
import { isPlatformBrowser } from '@angular/common'
import { HttpClient } from '@angular/common/http'
import { Observable, BehaviorSubject } from 'rxjs'
import { tap } from 'rxjs/operators'
import { AuthResponse, Usuario } from '../models'

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth'
  private usuarioSubject = new BehaviorSubject<Usuario | null>(null)
  usuario$ = this.usuarioSubject.asObservable()
  private isBrowser: boolean

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId)
    if (this.isBrowser) {
      this.usuarioSubject.next(this.getUsuarioGuardado())
    }
  }

  registro(datos: { nombre: string; apellido: string; email: string; password: string; telefono?: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/registro`, datos).pipe(
      tap(res => this.guardarSesion(res))
    )
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, { email, password }).pipe(
      tap(res => this.guardarSesion(res))
    )
  }

  logout(): void {
    if (this.isBrowser) {
      localStorage.removeItem('token')
      localStorage.removeItem('usuario')
    }
    this.usuarioSubject.next(null)
  }

  getToken(): string | null {
    return this.isBrowser ? localStorage.getItem('token') : null
  }

  isLoggedIn(): boolean {
    return !!this.getToken()
  }

  getUsuario(): Usuario | null {
    return this.usuarioSubject.value
  }

  private guardarSesion(res: AuthResponse): void {
    if (this.isBrowser) {
      localStorage.setItem('token', res.token)
      localStorage.setItem('usuario', JSON.stringify(res.usuario))
    }
    this.usuarioSubject.next(res.usuario)
  }

  private getUsuarioGuardado(): Usuario | null {
    if (!this.isBrowser) return null
    const u = localStorage.getItem('usuario')
    return u ? JSON.parse(u) : null
  }
}