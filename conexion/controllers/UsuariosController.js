const conectar = require("../conexion/db");

class UsuariosController {

    registrar = async (req, res) => {
        const { nombre, correo, telefono, estado } = req.body;

        const [resultado] = await conectar.query(
            "INSERT INTO usuarios (nombre, correo, telefono, estado) VALUES (?, ?, ?, ?)",
            [nombre, correo, telefono, estado]
        );

        return res.status(201).json({
            mensaje: "Usuario registrado correctamente",
            usuario: {
                id: resultado.insertId,
                nombre,
                correo,
                telefono,
                estado
            }
        });
    };

    listar = async (req, res) => {
        const [filas] = await conectar.query(
            "SELECT * FROM usuarios"
        );

        return res.json(filas);
    };

    actualizar = async (req, res) => {
        const { id } = req.params;
        const { nombre, correo, telefono, estado } = req.body;

        const [resultado] = await conectar.query(
            "UPDATE usuarios SET nombre = ?, correo = ?, telefono = ?, estado = ? WHERE id = ?",
            [nombre, correo, telefono, estado, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });
        }

        return res.json({
            mensaje: "Usuario actualizado correctamente"
        });
    };

    eliminar = async (req, res) => {
        const { id } = req.params;

        const [resultado] = await conectar.query(
            "DELETE FROM usuarios WHERE id = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });
        }

        return res.json({
            mensaje: "Usuario eliminado correctamente"
        });
    };

}

module.exports = UsuariosController;