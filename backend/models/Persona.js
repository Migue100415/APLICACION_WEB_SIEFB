const mongoose = require("mongoose");

const PersonaSchema = new mongoose.Schema({

    documento: {
        type: String,
        required: true,
        unique: true
    },

    nombre: {
        type: String,
        required: true
    },

    direccion: {
        type: String,
        required: true
    },

    telefono: {
        type: String,
        required: true
    },

    acta_medica: String,

    eps: String,

    foto: String,

    fecha_nacimiento: {
        type: Date,
        required: true
    },

    tipo: {
        type: String,
        enum: [
            "JUGADOR",
            "ADMINISTRADOR",
            "PROFESIONAL_DEPORTIVO"
        ],
        required: true
    },

    nombre_acudiente: String,

    dia_inscripcion: Date,

    arl: String,

    dia_ingreso: Date

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "Persona",
    PersonaSchema
);