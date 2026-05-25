import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  // Usamos 'template' directo para no renegar con rutas de archivos externos
  template: '<router-outlet></router-outlet>' 
})
export class App {
  title = 'tp-webservice';
}