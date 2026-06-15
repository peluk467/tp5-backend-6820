const Transaccion = require('../models/transaccion.model');
const { Op } = require('sequelize');

exports.create = async (req, res) => {
  try {
    await Transaccion.create(req.body);
    res.json({ status: '1', msg: 'Transacción registrada' });
  } catch (err) {
    res.status(400).json({ status: '0', msg: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const items = await Transaccion.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ status: '0', msg: err.message });
  }
};

exports.getByEmail = async (req, res) => {
  try {
    const email = req.params.email;
    const items = await Transaccion.findAll({ where: { emailCliente: email } });
    res.json(items);
  } catch (err) {
    res.status(500).json({ status: '0', msg: err.message });
  }
};

exports.getByOrigenDestino = async (req, res) => {
  try {
    const { origen, destino } = req.params;
    const items = await Transaccion.findAll({
      where: {
        idiomaOrigen: origen,
        idiomaDestino: destino
      }
    });
    res.json(items);
  } catch (err) {
    res.status(500).json({ status: '0', msg: err.message });
  }
};
