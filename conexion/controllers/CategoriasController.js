const conectar = require("../conexion/db");

class CategoriasController {

    registrar = async (req, res) => {
        let { nombre, descripcion } = req.body;

        let respuesta = await conectar.query(
            "INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)",
            [nombre, descripcion]
        );

        return res.json({
            mensaje: "Categoria registrada correctamente",
            categoria: respuesta[0]
        });
    }

    listar = async (req, res) => {
        let respuesta = await conectar.query(
            "SELECT * FROM categorias"
        );

        return res.json(respuesta[0]);
    }

    actualizar = async (req, res) => {
        let { id } = req.params;
        let { nombre, descripcion } = req.body;

        let respuesta = await conectar.query(
            "UPDATE categorias SET nombre = ?, descripcion = ? WHERE id = ?",
            [nombre, descripcion, id]
        );

        return res.json({
            mensaje: "Categoria actualizada correctamente"
        });
    }

    eliminar = async (req, res) => {
        let { id } = req.params;

        let respuesta = await conectar.query(
            "DELETE FROM categorias WHERE id = ?",
            [id]
        );

        return res.json({
            mensaje: "Categoria eliminada correctamente"
        });
    }

}

module.exports = CategoriasController;