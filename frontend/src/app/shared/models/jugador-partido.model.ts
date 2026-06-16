export interface JugadorPartido {
  _id?: string;

  jugador_id: string | {
    _id: string;
    nombre: string;
    documento: string;
  };

  partido_id: string | {
    _id: string;
    fecha: string;
    equipo_rival: string;
  };

  goles: number;
  asistencias: number;
  amarillas: number;
  rojas: number;
  asistencia: boolean;
}