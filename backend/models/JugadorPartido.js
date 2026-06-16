const mongoose = require("mongoose");

// Esquema Jugador-Partido
const JugadorPartidoSchema = new mongoose.Schema({

    jugador_id: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "Persona",

        required: true

    },

    partido_id: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "Partido",

        required: true

    },

    goles: {
        type: Number,
        default: 0
    },

    asistencias: {
        type: Number,
        default: 0
    },

    amarillas: {
        type: Number,
        default: 0
    },

    rojas: {
        type: Number,
        default: 0
    },

    asistencia: {
        type: Boolean,
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "JugadorPartido",
    JugadorPartidoSchema
);