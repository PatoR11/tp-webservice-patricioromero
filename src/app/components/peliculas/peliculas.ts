import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PeliculasService } from '../../services/peliculas'; // <-- Le sacamos el ".service" del final

@Component({
  selector: 'app-peliculas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './peliculas.html',
  styleUrl: './peliculas.css'
})
export class Peliculas implements OnInit {
  listaPeliculas: any[] = [];
  cargando: boolean = true;

  constructor(private pelisService: PeliculasService) { }

  ngOnInit(): void {
    this.pelisService.obtenerPeliculas().subscribe({
      next: (data) => {
        this.listaPeliculas = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al traer películas:', err);
        this.cargando = false;
      }
    });
  }
}