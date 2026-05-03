import { Component, OnInit, PLATFORM_ID, Inject, afterNextRender, ChangeDetectorRef } from '@angular/core'
import { isPlatformBrowser } from '@angular/common'
import { CommonModule } from '@angular/common'
import { RouterLink } from '@angular/router'
import { ApiService } from '../../services/api.service'
import { AuthService } from '../../services/auth.service'
import { Resena } from '../../models'

@Component({
  selector: 'app-resenas',
  imports: [CommonModule, RouterLink],
  templateUrl: './resenas.html',
  styleUrl: './resenas.css'
})
export class Resenas implements OnInit {
  resenas: Resena[] = []
  cargando = true

constructor(
  private api: ApiService,
  public auth: AuthService,
  private cdr: ChangeDetectorRef,
  @Inject(PLATFORM_ID) private platformId: Object
) {
  afterNextRender(() => {
    this.api.getResenas().subscribe({
      next: (data) => {
        this.resenas = data
        this.cargando = false
        this.cdr.detectChanges()
      },
      error: () => this.cargando = false
    })
  })
}

ngOnInit(): void {}

  getEstrellas(calificacion: number): string {
    return '★'.repeat(calificacion) + '☆'.repeat(5 - calificacion)
  }

  getIniciales(resena: Resena): string {
    return `${resena.usuario.nombre[0]}${resena.usuario.apellido[0]}`
  }

  getPromedio(): string {
    if (this.resenas.length === 0) return '0.0'
    const suma = this.resenas.reduce((acc, r) => acc + r.calificacion, 0)
    return (suma / this.resenas.length).toFixed(1)
  }

  formatearFecha(fecha: string): string {
    return new Date(fecha).toLocaleDateString('es-GT', {
      day: 'numeric', month: 'long', year: 'numeric'
    })
  }
}