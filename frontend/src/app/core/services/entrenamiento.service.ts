import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Entrenamiento } from '../../shared/models/entrenamiento.model';

@Injectable({
  providedIn: 'root'
})
export class EntrenamientoService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/entrenamientos`;

  obtenerEntrenamientos(): Observable<Entrenamiento[]> {
    return this.http.get<Entrenamiento[]>(this.apiUrl);
  }

  obtenerEntrenamientoPorId(id: string): Observable<Entrenamiento> {
    return this.http.get<Entrenamiento>(`${this.apiUrl}/${id}`);
  }

  crearEntrenamiento(
    entrenamiento: Entrenamiento
  ): Observable<Entrenamiento> {
    return this.http.post<Entrenamiento>(
      this.apiUrl,
      entrenamiento
    );
  }

  actualizarEntrenamiento(
    id: string,
    entrenamiento: Entrenamiento
  ): Observable<Entrenamiento> {
    return this.http.put<Entrenamiento>(
      `${this.apiUrl}/${id}`,
      entrenamiento
    );
  }

  eliminarEntrenamiento(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}