const { Laboratorio } = require('../models');

/**
 * GET /api/laboratorios
 */
const getAll = async (req, res) => {
  try {
    const laboratorios = await Laboratorio.findAll();
    res.json({ success: true, data: laboratorios });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener laboratorios.',
      error: error.message
    });
  }
};

/**
 * GET /api/laboratorios/:id
 */
const getById = async (req, res) => {
  try {
    const laboratorio = await Laboratorio.findByPk(req.params.id);
    if (!laboratorio) {
      return res.status(404).json({
        success: false,
        message: 'Laboratorio no encontrado.'
      });
    }
    res.json({ success: true, data: laboratorio });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener el laboratorio.',
      error: error.message
    });
  }
};

/**
 * POST /api/laboratorios
 */
const create = async (req, res) => {
  try {
    const { razonSocial, direccion, telefono, email, contacto } = req.body;

    if (!razonSocial) {
      return res.status(400).json({
        success: false,
        message: 'La razón social es obligatoria.'
      });
    }

    const laboratorio = await Laboratorio.create({
      razonSocial, direccion, telefono, email, contacto
    });

    res.status(201).json({
      success: true,
      message: 'Laboratorio creado exitosamente.',
      data: laboratorio
    });
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        success: false,
        message: error.errors.map(e => e.message).join(', ')
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error al crear el laboratorio.',
      error: error.message
    });
  }
};

/**
 * PUT /api/laboratorios/:id
 */
const update = async (req, res) => {
  try {
    const laboratorio = await Laboratorio.findByPk(req.params.id);
    if (!laboratorio) {
      return res.status(404).json({
        success: false,
        message: 'Laboratorio no encontrado.'
      });
    }

    await laboratorio.update(req.body);
    res.json({
      success: true,
      message: 'Laboratorio actualizado exitosamente.',
      data: laboratorio
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al actualizar el laboratorio.',
      error: error.message
    });
  }
};

/**
 * DELETE /api/laboratorios/:id
 */
const remove = async (req, res) => {
  try {
    const laboratorio = await Laboratorio.findByPk(req.params.id);
    if (!laboratorio) {
      return res.status(404).json({
        success: false,
        message: 'Laboratorio no encontrado.'
      });
    }

    await laboratorio.destroy();
    res.json({
      success: true,
      message: 'Laboratorio eliminado exitosamente.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el laboratorio.',
      error: error.message
    });
  }
};

module.exports = { getAll, getById, create, update, remove };
