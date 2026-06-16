const Persona = require("../models/Persona");

// Crear
const crearPersona = async (req, res) => {

    try {

        const persona = new Persona(req.body);

        await persona.save();

        res.status(201).json(persona);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al crear persona"
        });

    }

};

// Obtener todas
const obtenerPersonas = async (req, res) => {

    try {

        const personas = await Persona.find();

        res.json(personas);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al consultar personas"
        });

    }

};

// Obtener por ID
const obtenerPersonaPorId = async (req, res) => {

    try {

        const persona = await Persona.findById(req.params.id);

        if (!persona) {

            return res.status(404).json({
                mensaje: "Persona no encontrada"
            });

        }

        res.json(persona);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al consultar persona"
        });

    }

};

// Actualizar
const actualizarPersona = async (req, res) => {

    try {

        const persona = await Persona.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(persona);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al actualizar persona"
        });

    }

};

// Eliminar
const eliminarPersona = async (req, res) => {
    try {

        const persona = await Persona.findByIdAndDelete(req.params.id);

        if (!persona) {
            return res.status(404).json({
                mensaje: "Persona no encontrada"
            });
        }

        res.status(200).json({
            mensaje: `${persona.tipo} eliminado correctamente`,
            personaEliminada: persona
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error al eliminar persona"
        });

    }
};

// EXPORTACIÓN
module.exports = {
    crearPersona,
    obtenerPersonas,
    obtenerPersonaPorId,
    actualizarPersona,
    eliminarPersona
};