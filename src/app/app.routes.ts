import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Reservar } from './pages/reservar/reservar';
import { Confirmacion } from './pages/confirmacion/confirmacion';
import { Disponibilidad } from './pages/disponibilidad/disponibilidad';
import { Resenas } from './pages/resenas/resenas';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'reservar', component: Reservar },
  { path: 'confirmacion', component: Confirmacion },
  { path: 'disponibilidad', component: Disponibilidad },
  { path: 'resenas', component: Resenas },
  { path: '**', redirectTo: '' }
];