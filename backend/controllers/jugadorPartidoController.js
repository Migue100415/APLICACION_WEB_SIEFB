const JugadorPartido =
require("../models/JugadorPartido");

const Persona =
require("../models/Persona");

const Partido =
require("../models/Partido");

const crearJugadorPartido =
async (req, res) => {

    try {

        const existeRegistro =
            await JugadorPartido.findOne({

                jugador_id: req.body.jugador_id,

                partido_id: req.body.partido_id

            });

        if (existeRegistro) {

            return res.status(400).json({
                mensaje:
                "El jugador ya tiene registro para este partido"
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


        const partido =
            await Partido.findById(
                req.body.partido_id
            );

        if (!partido) {

            return res.status(404).json({
                mensaje: "Partido no encontrado"
            });

        }

        const registro =
            new JugadorPartido(req.body);

        await registro.save();

        res.status(201).json(registro);

    } catch (error) {

        res.status(500).json({
            mensaje:
            "Error al crear registro jugador-partido"
        });

    }

};

const obtenerJugadorPartido =
async (req, res) => {

    try {

        const registros =
            await JugadorPartido.find()

            .populate(
                "jugador_id",
                "nombre documento"
            )

            .populate(
                "partido_id",
                "fecha equipo_rival"
            );

        res.json(registros);

    } catch (error) {

        res.status(500).json({
            mensaje:
            "Error al consultar registros"
        });

    }

};

const obtenerJugadorPartidoPorId =
async (req, res) => {

    try {

        const registro =
            await JugadorPartido.findById(
                req.params.id
            )

            .populate(
                "jugador_id",
                "nombre documento"
            )

            .populate(
                "partido_id",
                "fecha equipo_rival"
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


const actualizarJugadorPartido =
async (req, res) => {

    try {

        const registro =
            await JugadorPartido.findByIdAndUpdate(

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


const eliminarJugadorPartido =
async (req, res) => {

    try {

        const registro =
            await JugadorPartido.findByIdAndDelete(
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
            "Registro del jugador en el partido eliminado correctamente"
        });

    } catch (error) {

        res.status(500).json({
            mensaje:
            "Error al eliminar registro"
        });

    }

};



module.exports = {

    crearJugadorPartido,

    obtenerJugadorPartido,

    obtenerJugadorPartidoPorId,

    actualizarJugadorPartido,

    eliminarJugadorPartido

};

