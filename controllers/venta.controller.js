const { sequelize, OrdenVenta, DetalleOrdenVta, Medicamento } = require('../models');

/**
 * GET /api/ventas
 * Listar todas las órdenes de venta
 */
const getAll = async (req, res) => {
  try {
    const ordenes = await OrdenVenta.findAll({
      include: [
        {
          model: DetalleOrdenVta,
          as: 'detalles',
          include: [{ model: Medicamento, as: 'medicamento' }]
        }
      ],
      order: [['NroOrdenVta', 'DESC']]
    });

    res.json({ success: true, data: ordenes });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener órdenes de venta.',
      error: error.message
    });
  }
};

/**
 * GET /api/ventas/:id
 * Obtener una orden de venta con detalle
 */
const getById = async (req, res) => {
  try {
    const orden = await OrdenVenta.findByPk(req.params.id, {
      include: [
        {
          model: DetalleOrdenVta,
          as: 'detalles',
          include: [{ model: Medicamento, as: 'medicamento' }]
        }
      ]
    });

    if (!orden) {
      return res.status(404).json({
        success: false,
        message: 'Orden de venta no encontrada.'
      });
    }

    res.json({ success: true, data: orden });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener la orden de venta.',
      error: error.message
    });
  }
};

/**
 * POST /api/ventas
 * Crear una orden de venta con detalles.
 * Valida stock disponible y descuenta automáticamente.
 *
 * Body esperado:
 * {
 *   "fechaEmision": "2024-01-15",
 *   "Motivo": "Venta directa",
 *   "detalles": [
 *     { "CodMedicamento": 1, "cantidadRequerida": 10 },
 *     { "CodMedicamento": 2, "cantidadRequerida": 5 }
 *   ]
 * }
 */
const create = async (req, res) => {
  const t = await sequelize.transaction();

  try {
    const { fechaEmision, Motivo, detalles } = req.body;

    // Validaciones
    if (!detalles || !Array.isArray(detalles) || detalles.length === 0) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: 'Debe incluir al menos un detalle en la orden de venta.'
      });
    }

    // Verificar stock de todos los medicamentos ANTES de crear la orden
    for (const det of detalles) {
      if (!det.CodMedicamento || !det.cantidadRequerida) {
        await t.rollback();
        return res.status(400).json({
          success: false,
          message: 'Cada detalle debe incluir CodMedicamento y cantidadRequerida.'
        });
      }

      const medicamento = await Medicamento.findByPk(det.CodMedicamento, { transaction: t });

      if (!medicamento) {
        await t.rollback();
        return res.status(404).json({
          success: false,
          message: `Medicamento con código ${det.CodMedicamento} no encontrado.`
        });
      }

      if (medicamento.stock < det.cantidadRequerida) {
        await t.rollback();
        return res.status(400).json({
          success: false,
          message: `Stock insuficiente para "${medicamento.descripcionMed}". Stock disponible: ${medicamento.stock}, solicitado: ${det.cantidadRequerida}`
        });
      }
    }

    // Crear la orden de venta
    const orden = await OrdenVenta.create({
      fechaEmision: fechaEmision || new Date(),
      Motivo: Motivo || 'Venta directa',
      Situacion: 'COMPLETADA'
    }, { transaction: t });

    // Crear detalles y descontar stock
    for (const det of detalles) {
      const medicamento = await Medicamento.findByPk(det.CodMedicamento, { transaction: t });

      // Crear detalle
      await DetalleOrdenVta.create({
        NroOrdenVta: orden.NroOrdenVta,
        CodMedicamento: det.CodMedicamento,
        descripcionMed: det.descripcionMed || medicamento.descripcionMed,
        cantidadRequerida: det.cantidadRequerida
      }, { transaction: t });

      // Descontar stock del medicamento
      await medicamento.decrement('stock', {
        by: det.cantidadRequerida,
        transaction: t
      });
    }

    await t.commit();

    // Recargar la orden con todos los datos
    const ordenCompleta = await OrdenVenta.findByPk(orden.NroOrdenVta, {
      include: [
        {
          model: DetalleOrdenVta,
          as: 'detalles',
          include: [{ model: Medicamento, as: 'medicamento' }]
        }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Orden de venta registrada exitosamente. Stock actualizado.',
      data: ordenCompleta
    });
  } catch (error) {
    await t.rollback();
    res.status(500).json({
      success: false,
      message: 'Error al registrar la orden de venta.',
      error: error.message
    });
  }
};

module.exports = { getAll, getById, create };
