import { Component } from '@angular/core'
import { Router, RouterLink } from '@angular/router'
import { FormsModule } from '@angular/forms'
import { AuthService } from '../../services/auth.service'

@Component({
  selector: 'app-registro',
  imports: [FormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class Registro {
  nombre = ''
  apellido = ''
  email = ''
  password = ''
  telefono = ''
  error = ''
  cargando = false

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit(): void {
    this.error = ''
    this.cargando = true
    this.auth.registro({ nombre: this.nombre, apellido: this.apellido, email: this.email, password: this.password, telefono: this.telefono }).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => {
        this.error = err.error?.error || 'Error al registrarse'
        this.cargando = false
      }
    })
  }
}