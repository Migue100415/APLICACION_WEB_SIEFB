import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { JugadorPartido } from '../../shared/models/jugador-partido.model';

@Injectable({
  providedIn: 'root'
})
export class JugadorPartidoService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/jugador-partido`;

  obtenerRegistros(): Observable<JugadorPartido[]> {
    return this.http.get<JugadorPartido[]>(this.apiUrl);
  }

  obtenerRegistroPorId(id: string): Observable<JugadorPartido> {
    return this.http.get<JugadorPartido>(`${this.apiUrl}/${id}`);
  }

  crearRegistro(
    registro: JugadorPartido
  ): Observable<JugadorPartido> {
    return this.http.post<JugadorPartido>(this.apiUrl, registro);
  }

  actualizarRegistro(
    id: string,
    registro: JugadorPartido
  ): Observable<JugadorPartido> {
    return this.http.put<JugadorPartido>(
      `${this.apiUrl}/${id}`,
      registro
    );
  }

  eliminarRegistro(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}