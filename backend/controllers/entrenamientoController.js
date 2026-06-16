const Entrenamiento = require("../models/Entrenamiento");


// =====================================
// CREAR ENTRENAMIENTO
// =====================================
const crearEntrenamiento = async (req, res) => {

    try {

        const entrenamiento =
            new Entrenamiento(req.body);

        await entrenamiento.save();

        res.status(201).json(entrenamiento);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al crear entrenamiento"
        });

    }

};


// =====================================
// OBTENER TODOS
// =====================================
const obtenerEntrenamientos = async (req, res) => {

    try {

        const entrenamientos =
            await Entrenamiento.find();

        res.json(entrenamientos);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al consultar entrenamientos"
        });

    }

};


// =====================================
// OBTENER POR ID
// =====================================
const obtenerEntrenamientoPorId =
async (req, res) => {

    try {

        const entrenamiento =
            await Entrenamiento.findById(
                req.params.id
            );

        if (!entrenamiento) {

            return res.status(404).json({
                mensaje: "Entrenamiento no encontrado"
            });

        }

        res.json(entrenamiento);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al consultar entrenamiento"
        });

    }

};


// =====================================
// ACTUALIZAR
// =====================================
const actualizarEntrenamiento =
async (req, res) => {

    try {

        const entrenamiento =
            await Entrenamiento.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

        if (!entrenamiento) {

            return res.status(404).json({
                mensaje: "Entrenamiento no encontrado"
            });

        }

        res.json(entrenamiento);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al actualizar entrenamiento"
        });

    }

};


// =====================================
// ELIMINAR
// =====================================
const eliminarEntrenamiento =
async (req, res) => {

    try {

        const entrenamiento =
            await Entrenamiento.findByIdAndDelete(
                req.params.id
            );

        if (!entrenamiento) {

            return res.status(404).json({
                mensaje: "Entrenamiento no encontrado"
            });

        }

        res.json({
            mensaje: "Entrenamiento eliminado correctamente"
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al eliminar entrenamiento"
        });

    }

};


// EXPORTAR
module.exports = {
    crearEntrenamiento,
    obtenerEntrenamientos,
    obtenerEntrenamientoPorId,
    actualizarEntrenamiento,
    eliminarEntrenamiento
};