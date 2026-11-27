const conectar = require("../conexion/db");

class PrestamosController {

    registrar = async (req, res) => {
        let { usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado } = req.body;

        let respuesta = await conectar.query(
            "INSERT INTO prestamos (usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado) VALUES (?, ?, ?, ?, ?)",
            [usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado]
        );

        return res.json({
            mensaje: "Préstamo registrado correctamente",
            prestamo: respuesta[0]
        });
    }

    listar = async (req, res) => {
        let respuesta = await conectar.query(
            "SELECT * FROM prestamos"
        );

        return res.json(respuesta[0]);
    }

    actualizar = async (req, res) => {
        let { id } = req.params;
        let { usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado } = req.body;

        let respuesta = await conectar.query(
            "UPDATE prestamos SET usuario_id = ?, libro_id = ?, fecha_prestamo = ?, fecha_devolucion = ?, estado = ? WHERE id = ?",
            [usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado, id]
        );

        if (respuesta[0].affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Préstamo no encontrado"
            });
        }

        return res.json({
            mensaje: "Préstamo actualizado correctamente"
        });
    }

    eliminar = async (req, res) => {
        let { id } = req.params;

        let respuesta = await conectar.query(
            "DELETE FROM prestamos WHERE id = ?",
            [id]
        );

        if (respuesta[0].affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Préstamo no encontrado"
            });
        }

        return res.json({
            mensaje: "Préstamo eliminado correctamente"
        });
    }

}

module.exports = PrestamosController;