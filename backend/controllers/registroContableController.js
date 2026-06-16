const RegistroContable =
require("../models/RegistroContable");

const Persona =
require("../models/Persona");

const crearRegistroContable =
async (req, res) => {

    try {

        const administrador =
            await Persona.findById(
                req.body.administrador_id
            );

        if (!administrador) {

            return res.status(404).json({
                mensaje: "Administrador no encontrado"
            });

        }


        if (administrador.tipo !== "ADMINISTRADOR") {

            return res.status(400).json({
            mensaje: "La persona seleccionada no es un administrador"
            });

        }

        const registro =
            new RegistroContable(req.body);

        await registro.save();

        res.status(201).json(registro);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al crear registro contable"
        });

    }

};

const obtenerRegistrosContables =
async (req, res) => {

    try {

        const registros =
            await RegistroContable.find()

            .populate(
                "administrador_id",
                "nombre documento tipo"
            );

        res.json(registros);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al consultar registros"
        });

    }

};

const obtenerRegistroContablePorId =
async (req, res) => {

    try {

        const registro =
            await RegistroContable.findById(
                req.params.id
            )

            .populate(
                "administrador_id",
                "nombre documento"
            );

        if (!registro) {

            return res.status(404).json({
                mensaje: "Registro no encontrado"
            });

        }

        res.json(registro);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al consultar registro"
        });

    }

};


const actualizarRegistroContable =
async (req, res) => {

    try {

        const registro =
            await RegistroContable.findByIdAndUpdate(

                req.params.id,

                req.body,

                {
                    new: true
                }

            );

        if (!registro) {

            return res.status(404).json({
                mensaje: "Registro no encontrado"
            });

        }

        res.json(registro);

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al actualizar registro"
        });

    }

};


const eliminarRegistroContable =
async (req, res) => {

    try {

        const registro =
            await RegistroContable.findByIdAndDelete(
                req.params.id
            );

        if (!registro) {

            return res.status(404).json({
                mensaje: "Registro no encontrado"
            });

        }

        res.json({
            mensaje:
            "Registro contable eliminado correctamente"
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al eliminar registro"
        });

    }

};

module.exports = {

    crearRegistroContable,

    obtenerRegistrosContables,

    obtenerRegistroContablePorId,

    actualizarRegistroContable,

    eliminarRegistroContable

};