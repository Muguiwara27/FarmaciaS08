const { Medicamento, TipoMedic, Especialidad } = require('../models');

/**
 * GET /api/medicamentos
 * Listar todos los medicamentos
 */
const getAll = async (req, res) => {
  try {
    const medicamentos = await Medicamento.findAll({
      include: [
        { model: TipoMedic, as: 'tipoMedicamento' },
        { model: Especialidad, as: 'especialidad' }
      ]
    });

    res.json({
      success: true,
      data: medicamentos
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener medicamentos.',
      error: error.message
    });
  }
};

/**
 * GET /api/medicamentos/:id
 * Obtener un medicamento por su código
 */
const getById = async (req, res) => {
  try {
    const medicamento = await Medicamento.findByPk(req.params.id, {
      include: [
        { model: TipoMedic, as: 'tipoMedicamento' },
        { model: Especialidad, as: 'especialidad' }
      ]
    });

    if (!medicamento) {
      return res.status(404).json({
        success: false,
        message: 'Medicamento no encontrado.'
      });
    }

    res.json({
      success: true,
      data: medicamento
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener el medicamento.',
      error: error.message
    });
  }
};

/**
 * POST /api/medicamentos
 * Crear un nuevo medicamento
 */
const create = async (req, res) => {
  try {
    const {
      descripcionMed, fechaFabricacion, fechaVencimiento,
      Presentacion, stock, precioVentaUni, precioVentaPres,
      CodTipoMed, Marca, CodEspec
    } = req.body;

    if (!descripcionMed) {
      return res.status(400).json({
        success: false,
        message: 'La descripción del medicamento es obligatoria.'
      });
    }

    const medicamento = await Medicamento.create({
      descripcionMed, fechaFabricacion, fechaVencimiento,
      Presentacion, stock: stock || 0, precioVentaUni: precioVentaUni || 0,
      precioVentaPres, CodTipoMed, Marca, CodEspec
    });

    res.status(201).json({
      success: true,
      message: 'Medicamento creado exitosamente.',
      data: medicamento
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
      message: 'Error al crear el medicamento.',
      error: error.message
    });
  }
};

/**
 * PUT /api/medicamentos/:id
 * Actualizar un medicamento
 */
const update = async (req, res) => {
  try {
    const medicamento = await Medicamento.findByPk(req.params.id);

    if (!medicamento) {
      return res.status(404).json({
        success: false,
        message: 'Medicamento no encontrado.'
      });
    }

    await medicamento.update(req.body);

    res.json({
      success: true,
      message: 'Medicamento actualizado exitosamente.',
      data: medicamento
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
      message: 'Error al actualizar el medicamento.',
      error: error.message
    });
  }
};

/**
 * DELETE /api/medicamentos/:id
 * Eliminar un medicamento (solo ADMIN)
 */
const remove = async (req, res) => {
  try {
    const medicamento = await Medicamento.findByPk(req.params.id);

    if (!medicamento) {
      return res.status(404).json({
        success: false,
        message: 'Medicamento no encontrado.'
      });
    }

    await medicamento.destroy();

    res.json({
      success: true,
      message: 'Medicamento eliminado exitosamente.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el medicamento.',
      error: error.message
    });
  }
};

module.exports = { getAll, getById, create, update, remove };
