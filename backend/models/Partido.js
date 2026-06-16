const mongoose = require("mongoose");

// Esquema de Partido
const PartidoSchema = new mongoose.Schema({

    fecha: {
        type: Date,
        required: true
    },

    nombre_arbitro: {
        type: String,
        required: true
    },

    nombre_cancha: {
        type: String,
        required: true
    },

    equipo_rival: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "Partido",
    PartidoSchema
);