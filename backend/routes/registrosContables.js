const express = require("express");

const router = express.Router();

const {

    crearRegistroContable,

    obtenerRegistrosContables,

    obtenerRegistroContablePorId,

    actualizarRegistroContable,

    eliminarRegistroContable

} = require(
    "../controllers/registroContableController"
);

router.post(
    "/",
    crearRegistroContable
);

router.get(
    "/",
    obtenerRegistrosContables
);

router.get(
    "/:id",
    obtenerRegistroContablePorId
);

router.put(
    "/:id",
    actualizarRegistroContable
);

router.delete(
    "/:id",
    eliminarRegistroContable
);

module.exports = router;