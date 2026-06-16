const express = require("express");

const router = express.Router();

const {
    crearPartido,
    obtenerPartidos,
    obtenerPartidoPorId,
    actualizarPartido,
    eliminarPartido
} = require("../controllers/partidoController");


// Crear
router.post("/", crearPartido);

// Obtener todos
router.get("/", obtenerPartidos);

// Obtener por ID
router.get("/:id", obtenerPartidoPorId);

// Actualizar
router.put("/:id", actualizarPartido);

// Eliminar
router.delete("/:id", eliminarPartido);

module.exports = router;