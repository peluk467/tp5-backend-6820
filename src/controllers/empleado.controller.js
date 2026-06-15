const Empleado = require('../models/empleado.model');

exports.create = async (req, res) => {
  try {
    const emp = await Empleado.create(req.body);
    res.json({ status: '1', msg: 'Empleado creado', empleado: emp });
  } catch (err) {
    res.status(400).json({ status: '0', msg: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const items = await Empleado.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ status: '0', msg: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const emp = await Empleado.findByPk(req.params.id);
    if (!emp) return res.status(404).json({ status: '0', msg: 'Empleado no encontrado' });
    res.json(emp);
  } catch (err) {
    res.status(500).json({ status: '0', msg: err.message });
  }
};
