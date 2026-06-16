export interface RegistroContable {
  _id?: string;

  fecha: string;
  cantidad_pago: number;
  comprobante: string;

  tipo: 'ENTRADA' | 'SALIDA';

  administrador_id: string | {
    _id: string;
    nombre: string;
    documento: string;
    tipo: string;
  };
}