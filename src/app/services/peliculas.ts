import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PeliculasService {
  private apiUrl = 'https://imdb-top-100-movies.p.rapidapi.com';

  constructor(private http: HttpClient) { }

  obtenerPeliculas(): Observable<any> {
    const headers = new HttpHeaders({
      // Reemplazá el texto de abajo por la clave larga que te dio el profe
      'X-RapidAPI-Key': 'c8bb3e6bd1msh92c4f89e6e765cfp19aae0jsn150e1c1ca19b',
      'X-RapidAPI-Host': 'imdb-top-100-movies.p.rapidapi.com'
    });

    return this.http.get(this.apiUrl, { headers });
  }
}