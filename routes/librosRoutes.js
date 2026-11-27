const express = require('express');
const router = express.Router();
const LibrosController = require('../controllers/LibrosController');
const controller = new LibrosController();

router.get('/', controller.listar);
router.post('/', controller.registrar);
router.put('/:id', controller.actualizar);
router.delete('/:id', controller.eliminar);

module.exports = router;