import { Component } from '@angular/core'
import { Router, RouterLink } from '@angular/router'
import { FormsModule } from '@angular/forms'
import { AuthService } from '../../services/auth.service'

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = ''
  password = ''
  error = ''
  cargando = false

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit(): void {
    this.error = ''
    this.cargando = true
    this.auth.login(this.email, this.password).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => {
        this.error = err.error?.error || 'Error al iniciar sesión'
        this.cargando = false
      }
    })
  }
}