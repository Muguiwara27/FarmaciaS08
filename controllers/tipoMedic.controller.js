const { TipoMedic } = require('../models');

const getAll = async (req, res) => {
  try {
    const tipos = await TipoMedic.findAll();
    res.json({ success: true, data: tipos });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al obtener tipos.', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const { descripcion } = req.body;
    if (!descripcion) {
      return res.status(400).json({ success: false, message: 'La descripción es obligatoria.' });
    }
    const tipo = await TipoMedic.create({ descripcion });
    res.status(201).json({ success: true, message: 'Tipo creado.', data: tipo });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al crear tipo.', error: error.message });
  }
};

module.exports = { getAll, create };
