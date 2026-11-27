const express = require('express');
const router = express.Router();
const CategoriasController = require('../controllers/CategoriasController');
const controller = new CategoriasController();

router.get('/', controller.listar);
router.post('/', controller.registrar);
router.put('/:id', controller.actualizar);
router.delete('/:id', controller.eliminar);

module.exports = router;