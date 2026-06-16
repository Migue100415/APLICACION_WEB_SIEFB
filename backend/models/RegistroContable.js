const mongoose = require("mongoose");

// Esquema de Registro Contable
const RegistroContableSchema = new mongoose.Schema({

    fecha: {
        type: Date,
        required: true
    },

    cantidad_pago: {
        type: Number,
        required: true
    },

    comprobante: {
        type: String,
        required: true
    },

    tipo: {
        type: String,
        enum: [
            "ENTRADA",
            "SALIDA"
        ],
        required: true
    },

    administrador_id: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "Persona",

        required: true

    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "RegistroContable",
    RegistroContableSchema
);