const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/publicacion.controller');

router.post('/', ctrl.create);
router.get('/', ctrl.getAll);
router.get('/search', ctrl.search); 
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.delete);

module.exports = router;
