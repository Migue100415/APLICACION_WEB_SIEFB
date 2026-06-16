export interface Persona {
        _id?: string; 
        documento: string; 
        nombre: string; 
        direccion: string; 
        telefono: string; 
        acta_medica?: string; 
        eps?: string; 
        foto?: string; 
        fecha_nacimiento: string; 
        tipo: 'JUGADOR' | 'ADMINISTRADOR' | 'PROFESIONAL_DEPORTIVO'; 
        nombre_acudiente?: string; 
        dia_inscripcion?: string; 
        arl?: string; 
        dia_ingreso?: string; 
    }