const express = require("express");

const router = express.Router();

const {
    crearEntrenamiento,
    obtenerEntrenamientos,
    obtenerEntrenamientoPorId,
    actualizarEntrenamiento,
    eliminarEntrenamiento
} = require(
    "../controllers/entrenamientoController"
);


// Crear
router.post("/", crearEntrenamiento);

// Obtener todos
router.get("/", obtenerEntrenamientos);

// Obtener por ID
router.get("/:id", obtenerEntrenamientoPorId);

// Actualizar
router.put("/:id", actualizarEntrenamiento);

// Eliminar
router.delete("/:id", eliminarEntrenamiento);

module.exports = router;