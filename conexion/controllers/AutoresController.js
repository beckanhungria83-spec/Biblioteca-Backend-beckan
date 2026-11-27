const conectar = require("../conexion/db");

class AutoresController {

    registrar = async (req, res) => {
        let { nombre, nacionalidad, fecha_nacimiento } = req.body;

        let respuesta = await conectar.query(
            "INSERT INTO autores (nombre, nacionalidad, fecha_nacimiento) VALUES (?, ?, ?)",
            [nombre, nacionalidad, fecha_nacimiento]
        );

        return res.json({
            mensaje: "Autor registrado correctamente",
            autor: respuesta[0]
        });
    }

    listar = async (req, res) => {
        let respuesta = await conectar.query(
            "SELECT * FROM autores"
        );

        return res.json(respuesta[0]);
    }

    actualizar = async (req, res) => {
        let { id } = req.params;
        let { nombre, nacionalidad, fecha_nacimiento } = req.body;

        let respuesta = await conectar.query(
            "UPDATE autores SET nombre = ?, nacionalidad = ?, fecha_nacimiento = ? WHERE id = ?",
            [nombre, nacionalidad, fecha_nacimiento, id]
        );

        if (respuesta[0].affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Autor no encontrado"
            });
        }

        return res.json({
            mensaje: "Autor actualizado correctamente"
        });
    }

    eliminar = async (req, res) => {
        let { id } = req.params;

        let respuesta = await conectar.query(
            "DELETE FROM autores WHERE id = ?",
            [id]
        );

        if (respuesta[0].affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Autor no encontrado"
            });
        }

        return res.json({
            mensaje: "Autor eliminado correctamente"
        });
    }

}

module.exports = AutoresController;