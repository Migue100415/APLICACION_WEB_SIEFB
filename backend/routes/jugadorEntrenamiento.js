const express = require("express");

const router = express.Router();

const {

    crearJugadorEntrenamiento,

    obtenerJugadorEntrenamiento,

    obtenerJugadorEntrenamientoPorId,

    actualizarJugadorEntrenamiento,

    eliminarJugadorEntrenamiento

} = require(
    "../controllers/jugadorEntrenamientoController"
);

router.post(
    "/",
    crearJugadorEntrenamiento
);

router.get(
    "/",
    obtenerJugadorEntrenamiento
);

router.get(
    "/:id",
    obtenerJugadorEntrenamientoPorId
);

router.put(
    "/:id",
    actualizarJugadorEntrenamiento
);

router.delete(
    "/:id",
    eliminarJugadorEntrenamiento
);

module.exports = router;