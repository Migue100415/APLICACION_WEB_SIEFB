const mongoose = require("mongoose");

// Esquema de Entrenamiento
const EntrenamientoSchema = new mongoose.Schema({

    fecha: {
        type: Date,
        required: true
    },

    observaciones: {
        type: String
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "Entrenamiento",
    EntrenamientoSchema
);