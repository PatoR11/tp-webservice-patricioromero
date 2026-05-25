import { Routes } from '@angular/router';
import { Peliculas } from './components/peliculas/peliculas'; // <-- Verificá que el import esté bien

export const routes: Routes = [
  { path: '', redirectTo: 'peliculas', pathMatch: 'full' }, // Si está vacío, redirige a películas
  { path: 'peliculas', component: Peliculas },
  // Acá abajo vas a tener las rutas de los otros puntos (divisas, automovil, etc.)
];