import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { RegistroContable } from '../../shared/models/registro-contable.model';

@Injectable({
  providedIn: 'root'
})
export class RegistroContableService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/registros-contables`;

  obtenerRegistros(): Observable<RegistroContable[]> {
    return this.http.get<RegistroContable[]>(this.apiUrl);
  }

  obtenerRegistroPorId(id: string): Observable<RegistroContable> {
    return this.http.get<RegistroContable>(`${this.apiUrl}/${id}`);
  }

  crearRegistro(
    registro: RegistroContable
  ): Observable<RegistroContable> {
    return this.http.post<RegistroContable>(
      this.apiUrl,
      registro
    );
  }

  actualizarRegistro(
    id: string,
    registro: RegistroContable
  ): Observable<RegistroContable> {
    return this.http.put<RegistroContable>(
      `${this.apiUrl}/${id}`,
      registro
    );
  }

  eliminarRegistro(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}