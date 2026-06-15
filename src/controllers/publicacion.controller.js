const Publicacion = require('../models/publicacion.model');
const Empleado = require('../models/empleado.model');
const { Op } = require('sequelize');

exports.create = async (req, res) => {
  try {
    const pub = await Publicacion.create(req.body);
    res.json({ status: '1', msg: 'Publicación creada', publicacion: pub });
  } catch (err) {
    res.status(400).json({ status: '0', msg: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const pubs = await Publicacion.findAll({
      include: [{ model: Empleado, as: 'empleado' }]
    });
    res.json(pubs);
  } catch (err) {
    res.status(500).json({ status: '0', msg: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    await Publicacion.destroy({ where: { id: req.params.id } });
    res.json({ status: '1', msg: 'Publicación eliminada' });
  } catch (err) {
    res.status(400).json({ status: '0', msg: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    await Publicacion.update(req.body, { where: { id: req.params.id } });
    res.json({ status: '1', msg: 'Publicación actualizada' });
  } catch (err) {
    res.status(400).json({ status: '0', msg: err.message });
  }
};

exports.search = async (req, res) => {
  try {
    const { titulo, vigente } = req.query;
    const where = {};
    if (titulo) where.titulo = { [Op.iLike]: `%${titulo}%` };
    if (vigente !== undefined) where.vigente = (vigente === 'true');
    const pubs = await Publicacion.findAll({
      where,
      include: [{ model: Empleado, as: 'empleado' }]
    });
    res.json(pubs);
  } catch (err) {
    res.status(500).json({ status: '0', msg: err.message });
  }
};
