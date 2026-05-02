import { Component, OnInit, PLATFORM_ID, Inject } from '@angular/core'
import { isPlatformBrowser } from '@angular/common'
import { RouterLink, RouterLinkActive, Router } from '@angular/router'
import { CommonModule } from '@angular/common'
import { AuthService } from '../../services/auth.service'
import { Usuario } from '../../models'

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {
  usuario: Usuario | null = null
  menuAbierto = false

  constructor(
    public auth: AuthService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.auth.usuario$.subscribe(u => this.usuario = u)
    }
  }

  getIniciales(): string {
    if (!this.usuario) return ''
    return `${this.usuario.nombre[0]}${this.usuario.apellido[0]}`
  }

  logout(): void {
    this.auth.logout()
    this.router.navigate(['/'])
    this.menuAbierto = false
  }

  toggleMenu(): void {
    this.menuAbierto = !this.menuAbierto
  }
}