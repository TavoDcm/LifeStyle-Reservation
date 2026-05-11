import { Component, OnInit, PLATFORM_ID, Inject, afterNextRender, ChangeDetectorRef } from '@angular/core'
import { CommonModule } from '@angular/common'
import { ApiService } from '../../services/api.service'
import { Profesional } from '../../models'

interface SlotDisponibilidad {
  horaInicio: string
  estado: 'disponible' | 'bloqueado'
}

@Component({
  selector: 'app-disponibilidad',
  imports: [CommonModule],
  templateUrl: './disponibilidad.html',
  styleUrl: './disponibilidad.css'
})
export class Disponibilidad implements OnInit {
  profesionales: Profesional[] = []
  profesionalSeleccionado: Profesional | null = null
  diaSeleccionado: string = 'lunes'
  slots: SlotDisponibilidad[] = []

  dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo']
  diasLabel: { [key: string]: string } = {
    lunes: 'Lunes', martes: 'Martes', miercoles: 'Miércoles',
    jueves: 'Jueves', viernes: 'Viernes', sabado: 'Sábado', domingo: 'Domingo'
  }

  cargando = false

constructor(
  private api: ApiService,
  private cdr: ChangeDetectorRef,
  @Inject(PLATFORM_ID) private platformId: Object
) {
  afterNextRender(() => {
    this.api.getProfesionales().subscribe({
      next: (data) => {
        this.profesionales = data
        if (data.length > 0) {
          this.profesionalSeleccionado = data[0]
          this.cargarSlots()
        }
        this.cdr.detectChanges()
      }
    })
  })
}

ngOnInit(): void {}

cargarSlots(): void {
  if (!this.profesionalSeleccionado) return
  this.cargando = true
  this.api.getDisponibilidad(
    this.profesionalSeleccionado.id,
    this.diaSeleccionado
  ).subscribe({
    next: (data: any[]) => {
      this.slots = data.map(s => ({
        horaInicio: s.horaInicio,
        estado: s.estado
      }))
      this.cargando = false
      this.cdr.detectChanges()
    },
    error: () => this.cargando = false
  })
}

  seleccionarProfesional(prof: Profesional): void {
    this.profesionalSeleccionado = prof
    this.cargarSlots()
  }

  seleccionarDia(dia: string): void {
    this.diaSeleccionado = dia
    this.cargarSlots()
  }

  getDisponibles(): number {
    return this.slots.filter(s => s.estado === 'disponible').length
  }

  getBloqueados(): number {
    return this.slots.filter(s => s.estado === 'bloqueado').length
  }

  getIniciales(prof: Profesional): string {
    return `${prof.nombre[0]}${prof.apellido[0]}`
  }
}