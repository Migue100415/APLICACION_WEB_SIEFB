const express = require("express");

const router = express.Router();

const {

    crearJugadorPartido,

    obtenerJugadorPartido,

    obtenerJugadorPartidoPorId,

    actualizarJugadorPartido,

    eliminarJugadorPartido

} = require(
    "../controllers/jugadorPartidoController"
);

router.post(
    "/",
    crearJugadorPartido
);

router.get(
    "/",
    obtenerJugadorPartido
);

router.get(
    "/:id",
    obtenerJugadorPartidoPorId
);

router.put(
    "/:id",
    actualizarJugadorPartido
);

router.delete(
    "/:id",
    eliminarJugadorPartido
);

module.exports = router;