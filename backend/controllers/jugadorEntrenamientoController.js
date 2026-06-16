const JugadorEntrenamiento =
require("../models/JugadorEntrenamiento");

const Persona =
require("../models/Persona");

const Entrenamiento =
require("../models/Entrenamiento");

const crearJugadorEntrenamiento =
async (req, res) => {

    try {


        const existeRegistro =
            await JugadorEntrenamiento.findOne({

                jugador_id: req.body.jugador_id,

                entrenamiento_id:
                req.body.entrenamiento_id

            });

        if (existeRegistro) {

            return res.status(400).json({
                mensaje:
                "El jugador ya tiene asistencia registrada para este entrenamiento"
            });

        }

        const jugador =
            await Persona.findById(
                req.body.jugador_id
            );

        if (!jugador) {

            return res.status(404).json({
                mensaje: "Jugador no encontrado"
            });

        }


        if (jugador.tipo !== "JUGADOR") {

            return res.status(400).json({
                mensaje: "La persona seleccionada no es un jugador"
            });

        }

        const entrenamiento =
            await Entrenamiento.findById(
                req.body.entrenamiento_id
            );

        if (!entrenamiento) {

            return res.status(404).json({
                mensaje: "Entrenamiento no encontrado"
            });

        }

        const registro =
            new JugadorEntrenamiento(req.body);

        await registro.save();

        res.status(201).json(registro);

    } catch (error) {

        res.status(500).json({
            mensaje:
            "Error al crear registro jugador-entrenamiento"
        });

    }

};


const obtenerJugadorEntrenamiento =
async (req, res) => {

    try {

        const registros =
            await JugadorEntrenamiento.find()

            .populate(
                "jugador_id",
                "nombre documento"
            )

            .populate(
                "entrenamiento_id",
                "fecha observaciones"
            );

        res.json(registros);

    } catch (error) {

        res.status(500).json({
            mensaje:
            "Error al consultar registros"
        });

    }

};


const obtenerJugadorEntrenamientoPorId =
async (req, res) => {

    try {

        const registro =
            await JugadorEntrenamiento.findById(
                req.params.id
            )

            .populate(
                "jugador_id",
                "nombre documento"
            )

            .populate(
                "entrenamiento_id",
                "fecha observaciones"
            );

        if (!registro) {

            return res.status(404).json({
                mensaje:
                "Registro no encontrado"
            });

        }

        res.json(registro);

    } catch (error) {

        res.status(500).json({
            mensaje:
            "Error al consultar registro"
        });

    }

};


const actualizarJugadorEntrenamiento =
async (req, res) => {

    try {

        const registro =
            await JugadorEntrenamiento.findByIdAndUpdate(

                req.params.id,

                req.body,

                { new: true }

            );

        if (!registro) {

            return res.status(404).json({
                mensaje:
                "Registro no encontrado"
            });

        }

        res.json(registro);

    } catch (error) {

        res.status(500).json({
            mensaje:
            "Error al actualizar registro"
        });

    }

};

const eliminarJugadorEntrenamiento =
async (req, res) => {

    try {

        const registro =
            await JugadorEntrenamiento.findByIdAndDelete(
                req.params.id
            );

        if (!registro) {

            return res.status(404).json({
                mensaje:
                "Registro no encontrado"
            });

        }

        res.json({
            mensaje:
            "Registro del jugador en el entrenamiento eliminado correctamente"
        });

    } catch (error) {

        res.status(500).json({
            mensaje:
            "Error al eliminar registro"
        });

    }

};

module.exports = {

    crearJugadorEntrenamiento,

    obtenerJugadorEntrenamiento,

    obtenerJugadorEntrenamientoPorId,

    actualizarJugadorEntrenamiento,

    eliminarJugadorEntrenamiento

};