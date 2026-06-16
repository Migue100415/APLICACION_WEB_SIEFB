const mongoose = require("mongoose");

// Esquema Jugador-Entrenamiento
const JugadorEntrenamientoSchema = new mongoose.Schema({

    jugador_id: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "Persona",

        required: true

    },

    entrenamiento_id: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "Entrenamiento",

        required: true

    },

    asistencia: {

        type: Boolean,

        required: true

    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "JugadorEntrenamiento",
    JugadorEntrenamientoSchema
);