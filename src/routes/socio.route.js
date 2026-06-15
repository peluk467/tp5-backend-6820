const express = require('express');
const router = express.Router();
const socioCtrl = require('../controllers/socio.controller');

router.post('/', socioCtrl.create);
router.get('/', socioCtrl.getAll);
router.get('/activos', socioCtrl.getActivos);
router.put('/:id', socioCtrl.update);
router.delete('/:id', socioCtrl.remove);

module.exports = router;
