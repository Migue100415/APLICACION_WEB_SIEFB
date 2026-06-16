export interface JugadorEntrenamiento {
  _id?: string;

  jugador_id: string | {
    _id: string;
    nombre: string;
    documento: string;
  };

  entrenamiento_id: string | {
    _id: string;
    fecha: string;
    observaciones: string;
  };

  asistencia: boolean;
}