const express = require('express');
const router = express.Router();
const PrestamosController = require('../controllers/PrestamosController');
const controller = new PrestamosController();

router.get('/', controller.listar);
router.post('/', controller.registrar);
router.put('/:id', controller.actualizar);
router.delete('/:id', controller.eliminar);

module.exports = router;