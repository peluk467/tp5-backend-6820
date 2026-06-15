const Socio = require('../models/socio.model');

exports.create = async (req, res) => {
  try {
    await Socio.create(req.body);
    res.json({ status: '1', msg: 'Socio creado' });
  } catch (err) { res.status(400).json({ status: '0', msg: err.message }); }
};

exports.getAll = async (req, res) => {
  const socios = await Socio.findAll();
  res.json(socios);
};

exports.getActivos = async (req, res) => {
  const activos = await Socio.findAll({ where: { activo: true } });
  res.json(activos);
};

exports.update = async (req, res) => {
  try {
    await Socio.update(req.body, { where: { id: req.params.id } });
    res.json({ status: '1', msg: 'Socio actualizado' });
  } catch (err) { res.status(400).json({ status: '0', msg: err.message }); }
};

exports.remove = async (req, res) => {
  try {
    await Socio.destroy({ where: { id: req.params.id } });
    res.json({ status: '1', msg: 'Socio eliminado' });
  } catch (err) { res.status(400).json({ status: '0', msg: err.message }); }
};
