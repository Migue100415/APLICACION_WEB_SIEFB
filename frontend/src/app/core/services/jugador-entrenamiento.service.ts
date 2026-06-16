import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { JugadorEntrenamiento } from '../../shared/models/jugador-entrenamiento.model';

@Injectable({
  providedIn: 'root'
})
export class JugadorEntrenamientoService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/jugador-entrenamiento`;

  obtenerRegistros(): Observable<JugadorEntrenamiento[]> {
    return this.http.get<JugadorEntrenamiento[]>(this.apiUrl);
  }

  obtenerRegistroPorId(id: string): Observable<JugadorEntrenamiento> {
    return this.http.get<JugadorEntrenamiento>(`${this.apiUrl}/${id}`);
  }

  crearRegistro(
    registro: JugadorEntrenamiento
  ): Observable<JugadorEntrenamiento> {
    return this.http.post<JugadorEntrenamiento>(
      this.apiUrl,
      registro
    );
  }

  actualizarRegistro(
    id: string,
    registro: JugadorEntrenamiento
  ): Observable<JugadorEntrenamiento> {
    return this.http.put<JugadorEntrenamiento>(
      `${this.apiUrl}/${id}`,
      registro
    );
  }

  eliminarRegistro(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}