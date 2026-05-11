import { Component, Inject, PLATFORM_ID, afterNextRender, ChangeDetectorRef } from '@angular/core'
import { CommonModule } from '@angular/common'
import { RouterLink } from '@angular/router'
import { take } from 'rxjs/operators'
import { ApiService } from '../../services/api.service'
import { AuthService } from '../../services/auth.service'
import { Reserva } from '../../models'

@Component({
  selector: 'app-mis-reservas',
  imports: [CommonModule, RouterLink],
  templateUrl: './mis-reservas.html',
  styleUrl: './mis-reservas.css'
})
export class MisReservas {
  reservas: Reserva[] = []
  cargando = true
  error = ''
  cancelando: number | null = null

  constructor(
    private api: ApiService,
    public auth: AuthService,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    afterNextRender(() => {
      if (!this.auth.isLoggedIn()) {
        this.cargando = false
        this.cdr.detectChanges()
        return
      }

      this.api.getMisReservas().pipe(take(1)).subscribe({
        next: (data) => {
          this.reservas = data
          this.cargando = false
          this.cdr.detectChanges()
        },
        error: () => {
          this.error = 'Error al cargar reservas'
          this.cargando = false
          this.cdr.detectChanges()
        }
      })
    })
  }

  cancelar(id: number): void {
    if (!confirm('¿Estás seguro de que deseas cancelar esta reserva?')) return
    this.cancelando = id
    this.api.cancelarReserva(id).subscribe({
      next: () => {
        this.reservas = this.reservas.map(r =>
          r.id === id ? { ...r, estado: 'cancelada' } : r
        )
        this.cancelando = null
        this.cdr.detectChanges()
      },
      error: () => {
        this.error = 'Error al cancelar la reserva'
        this.cancelando = null
        this.cdr.detectChanges()
      }
    })
  }

  formatearFecha(fecha: string): string {
    return new Date(fecha + 'T12:00:00').toLocaleDateString('es-GT', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    })
  }

  getBadgeClass(estado: string): string {
    return ({
      confirmada: 'badge-confirmada',
      pendiente: 'badge-pendiente',
      cancelada: 'badge-cancelada'
    } as Record<string, string>)[estado] || ''
  }
}