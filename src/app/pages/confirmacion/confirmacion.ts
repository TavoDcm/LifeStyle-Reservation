import { Component, OnInit, PLATFORM_ID, Inject } from '@angular/core'
import { Router, RouterLink } from '@angular/router'
import { isPlatformBrowser } from '@angular/common'
import { Reserva } from '../../models'

@Component({
  selector: 'app-confirmacion',
  imports: [RouterLink],
  templateUrl: './confirmacion.html',
  styleUrl: './confirmacion.css'
})
export class Confirmacion implements OnInit {
  reserva: Reserva | null = null

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const nav = history.state
      if (nav?.reserva) {
        this.reserva = nav.reserva
      }
    }
  }

  formatearFecha(): string {
    if (!this.reserva) return ''
    return new Date(this.reserva.fecha + 'T12:00:00').toLocaleDateString('es-GT', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    })
  }

  volverAReservar(): void {
    this.router.navigate(['/reservar'])
  }
}