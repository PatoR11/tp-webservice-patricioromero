import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core'; // <-- Le sacamos el "Experimental"
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(), // <-- Ahora sí, el definitivo de Angular moderno
    provideRouter(routes),
    provideHttpClient()
  ]
};