import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Partido } from '../../shared/models/partido.model';

@Injectable({
  providedIn: 'root'
})
export class PartidoService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/partidos`;

  obtenerPartidos(): Observable<Partido[]> {
    return this.http.get<Partido[]>(this.apiUrl);
  }

  obtenerPartidoPorId(id: string): Observable<Partido> {
    return this.http.get<Partido>(`${this.apiUrl}/${id}`);
  }

  crearPartido(partido: Partido): Observable<Partido> {
    return this.http.post<Partido>(this.apiUrl, partido);
  }

  actualizarPartido(id: string, partido: Partido): Observable<Partido> {
    return this.http.put<Partido>(`${this.apiUrl}/${id}`, partido);
  }

  eliminarPartido(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}