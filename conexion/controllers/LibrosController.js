const conectar = require("../conexion/db");

class LibrosController {

    registrar = async (req, res) => {
        let { titulo, isbn, anio_publicacion, cantidad, autor_id, categoria_id } = req.body;

        let respuesta = await conectar.query(
            "INSERT INTO libros (titulo, isbn, anio_publicacion, cantidad, autor_id, categoria_id) VALUES (?, ?, ?, ?, ?, ?)",
            [titulo, isbn, anio_publicacion, cantidad, autor_id, categoria_id]
        );

        return res.json({
            mensaje: "Libro registrado correctamente",
            libro: respuesta[0]
        });
    }

    listar = async (req, res) => {
        let respuesta = await conectar.query(
            "SELECT * FROM libros"
        );

        return res.json(respuesta[0]);
    }

    actualizar = async (req, res) => {
        let { id } = req.params;
        let { titulo, isbn, anio_publicacion, cantidad, autor_id, categoria_id } = req.body;

        let respuesta = await conectar.query(
            "UPDATE libros SET titulo = ?, isbn = ?, anio_publicacion = ?, cantidad = ?, autor_id = ?, categoria_id = ? WHERE id = ?",
            [titulo, isbn, anio_publicacion, cantidad, autor_id, categoria_id, id]
        );

        if (respuesta[0].affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Libro no encontrado"
            });
        }

        return res.json({
            mensaje: "Libro actualizado correctamente"
        });
    }

    eliminar = async (req, res) => {
        let { id } = req.params;

        let respuesta = await conectar.query(
            "DELETE FROM libros WHERE id = ?",
            [id]
        );

        if (respuesta[0].affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Libro no encontrado"
            });
        }

        return res.json({
            mensaje: "Libro eliminado correctamente"
        });
    }

}

module.exports = LibrosController;