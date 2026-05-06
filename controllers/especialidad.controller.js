const { Especialidad } = require('../models');

const getAll = async (req, res) => {
  try {
    const especialidades = await Especialidad.findAll();
    res.json({ success: true, data: especialidades });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al obtener especialidades.', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const { descripcionEsp } = req.body;
    if (!descripcionEsp) {
      return res.status(400).json({ success: false, message: 'La descripción es obligatoria.' });
    }
    const especialidad = await Especialidad.create({ descripcionEsp });
    res.status(201).json({ success: true, message: 'Especialidad creada.', data: especialidad });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al crear especialidad.', error: error.message });
  }
};

module.exports = { getAll, create };
