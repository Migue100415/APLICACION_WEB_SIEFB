const Partido = require("../models/Partido");


// =====================================
// CREAR PARTIDO
// =====================================
const crearPartido = async (req, res) => {

    try {

        const partido = new Partido(req.body);

        await partido.save();

        res.status(201).json(partido);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al crear partido"
        });

    }

};


// =====================================
// OBTENER TODOS LOS PARTIDOS
// =====================================
const obtenerPartidos = async (req, res) => {

    try {

        const partidos = await Partido.find();

        res.json(partidos);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al consultar partidos"
        });

    }

};


// =====================================
// OBTENER PARTIDO POR ID
// =====================================
const obtenerPartidoPorId = async (req, res) => {

    try {

        const partido = await Partido.findById(
            req.params.id
        );

        if (!partido) {

            return res.status(404).json({
                mensaje: "Partido no encontrado"
            });

        }

        res.json(partido);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al consultar partido"
        });

    }

};


// =====================================
// ACTUALIZAR PARTIDO
// =====================================
const actualizarPartido = async (req, res) => {

    try {

        const partido =
            await Partido.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

        if (!partido) {

            return res.status(404).json({
                mensaje: "Partido no encontrado"
            });

        }

        res.json(partido);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al actualizar partido"
        });

    }

};


// =====================================
// ELIMINAR PARTIDO
// =====================================
const eliminarPartido = async (req, res) => {

    try {

        const partido =
            await Partido.findByIdAndDelete(
                req.params.id
            );

        if (!partido) {

            return res.status(404).json({
                mensaje: "Partido no encontrado"
            });

        }

        res.json({
            mensaje: "Partido eliminado correctamente"
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al eliminar partido"
        });

    }

};


// EXPORTAR FUNCIONES
module.exports = {
    crearPartido,
    obtenerPartidos,
    obtenerPartidoPorId,
    actualizarPartido,
    eliminarPartido
};