import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'login', renderMode: RenderMode.Client },
  { path: 'registro', renderMode: RenderMode.Client },
  { path: 'reservar', renderMode: RenderMode.Client },
  { path: 'confirmacion', renderMode: RenderMode.Client },
  { path: 'disponibilidad', renderMode: RenderMode.Client },
  { path: 'resenas', renderMode: RenderMode.Client },
  { path: 'mis-reservas', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Prerender },
];