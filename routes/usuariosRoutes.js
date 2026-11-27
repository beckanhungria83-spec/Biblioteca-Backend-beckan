const express = require('express');
const router = express.Router();
const UsuariosController = require('../controllers/UsuariosController');
const controller = new UsuariosController();

router.get('/', controller.listar);
router.post('/', controller.registrar);
router.put('/:id', controller.actualizar);
router.delete('/:id', controller.eliminar);

module.exports = router;