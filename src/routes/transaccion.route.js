const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/transaccion.controller');

router.post('/', ctrl.create);
router.get('/', ctrl.getAll);
router.get('/cliente/:email', ctrl.getByEmail);
router.get('/origen-destino/:origen/:destino', ctrl.getByOrigenDestino);

module.exports = router;
