import { Component, OnInit, PLATFORM_ID, Inject } from '@angular/core'
import { isPlatformBrowser } from '@angular/common'
import { Router, RouterLink } from '@angular/router'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { ApiService } from '../../services/api.service'
import { AuthService } from '../../services/auth.service'
import { Servicio, Profesional } from '../../models'

@Component({
  selector: 'app-reservar',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './reservar.html',
  styleUrl: './reservar.css'
})
export class Reservar implements OnInit {
  servicios: Servicio[] = []
  profesionales: Profesional[] = []
  horasDisponibles: string[] = []
  horasOcupadas: string[] = []

  servicioSeleccionado: Servicio | null = null
  profesionalSeleccionado: Profesional | null = null
  fechaSeleccionada: string = ''
  horaSeleccionada: string = ''
  notas: string = ''

  mesActual: Date = new Date()
  diasDelMes: (number | null)[] = []
  diasSemana = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

  cargando = false
  error = ''

  constructor(
    private api: ApiService,
    public auth: AuthService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

ngOnInit(): void {
  this.generarCalendario()
  console.log('isBrowser:', isPlatformBrowser(this.platformId))
  if (isPlatformBrowser(this.platformId)) {
    console.log('Cargando servicios...')
    this.api.getServicios().subscribe({
      next: (data) => {
        console.log('Servicios recibidos:', data)
        this.servicios = data
      },
      error: (err) => {
        console.log('Error:', err)
        this.error = 'Error al cargar servicios'
      }
    })
  }
}

  // El resto de métodos quedan exactamente igual...
  seleccionarServicio(servicio: Servicio): void {
    this.servicioSeleccionado = servicio
    this.profesionalSeleccionado = null
    this.horaSeleccionada = ''
    this.horasDisponibles = []
    this.api.getProfesionalesPorServicio(servicio.id).subscribe({
      next: (data) => this.profesionales = data
    })
  }

  seleccionarProfesional(profesional: Profesional): void {
    this.profesionalSeleccionado = profesional
    this.horaSeleccionada = ''
    if (this.fechaSeleccionada) this.cargarHoras()
  }

  seleccionarFecha(dia: number | null): void {
    if (!dia) return
    const fecha = new Date(this.mesActual.getFullYear(), this.mesActual.getMonth(), dia)
    if (fecha < new Date(new Date().setHours(0,0,0,0))) return
    this.fechaSeleccionada = fecha.toISOString().split('T')[0]
    this.horaSeleccionada = ''
    if (this.profesionalSeleccionado) this.cargarHoras()
  }

  cargarHoras(): void {
    if (!this.profesionalSeleccionado || !this.fechaSeleccionada) return
    this.api.getHorasDisponibles(this.profesionalSeleccionado.id, this.fechaSeleccionada).subscribe({
      next: (data) => {
        this.horasDisponibles = data.horasDisponibles
        this.horasOcupadas = data.horasOcupadas
      }
    })
  }

  mesAnterior(): void {
    this.mesActual = new Date(this.mesActual.getFullYear(), this.mesActual.getMonth() - 1, 1)
    this.generarCalendario()
  }

  mesSiguiente(): void {
    this.mesActual = new Date(this.mesActual.getFullYear(), this.mesActual.getMonth() + 1, 1)
    this.generarCalendario()
  }

  generarCalendario(): void {
    const año = this.mesActual.getFullYear()
    const mes = this.mesActual.getMonth()
    const primerDia = new Date(año, mes, 1).getDay()
    const diasEnMes = new Date(año, mes + 1, 0).getDate()
    const offset = primerDia === 0 ? 6 : primerDia - 1
    this.diasDelMes = [
      ...Array(offset).fill(null),
      ...Array.from({ length: diasEnMes }, (_, i) => i + 1)
    ]
  }

  getNombreMes(): string {
    return this.mesActual.toLocaleDateString('es-GT', { month: 'long', year: 'numeric' })
  }

  esFechaPasada(dia: number | null): boolean {
    if (!dia) return false
    const fecha = new Date(this.mesActual.getFullYear(), this.mesActual.getMonth(), dia)
    return fecha < new Date(new Date().setHours(0,0,0,0))
  }

  esFechaSeleccionada(dia: number | null): boolean {
    if (!dia || !this.fechaSeleccionada) return false
    const fecha = new Date(this.mesActual.getFullYear(), this.mesActual.getMonth(), dia)
    return fecha.toISOString().split('T')[0] === this.fechaSeleccionada
  }

  getIniciales(profesional: Profesional): string {
    return `${profesional.nombre[0]}${profesional.apellido[0]}`
  }

  formatearFecha(): string {
    if (!this.fechaSeleccionada) return ''
    return new Date(this.fechaSeleccionada + 'T12:00:00').toLocaleDateString('es-GT', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    })
  }

  puedeConfirmar(): boolean {
    return !!this.servicioSeleccionado && !!this.profesionalSeleccionado &&
      !!this.fechaSeleccionada && !!this.horaSeleccionada
  }

  confirmarReserva(): void {
    if (!this.puedeConfirmar()) return
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login'])
      return
    }
    this.cargando = true
    this.api.crearReserva({
      servicioId: this.servicioSeleccionado!.id,
      profesionalId: this.profesionalSeleccionado!.id,
      fecha: this.fechaSeleccionada,
      hora: this.horaSeleccionada,
      notas: this.notas
    }).subscribe({
      next: (res) => {
        this.router.navigate(['/confirmacion'], {
          state: { reserva: res.reserva }
        })
      },
      error: (err) => {
        this.error = err.error?.error || 'Error al crear la reserva'
        this.cargando = false
      }
    })
  }
}