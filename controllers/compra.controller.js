const { sequelize, OrdenCompra, DetalleOrdenCompra, Medicamento, Laboratorio } = require('../models');

/**
 * GET /api/compras
 * Listar todas las órdenes de compra
 */
const getAll = async (req, res) => {
  try {
    const ordenes = await OrdenCompra.findAll({
      include: [
        { model: Laboratorio, as: 'laboratorio' },
        {
          model: DetalleOrdenCompra,
          as: 'detalles',
          include: [{ model: Medicamento, as: 'medicamento' }]
        }
      ],
      order: [['NroOrdenC', 'DESC']]
    });

    res.json({ success: true, data: ordenes });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener órdenes de compra.',
      error: error.message
    });
  }
};

/**
 * GET /api/compras/:id
 * Obtener una orden de compra con detalle
 */
const getById = async (req, res) => {
  try {
    const orden = await OrdenCompra.findByPk(req.params.id, {
      include: [
        { model: Laboratorio, as: 'laboratorio' },
        {
          model: DetalleOrdenCompra,
          as: 'detalles',
          include: [{ model: Medicamento, as: 'medicamento' }]
        }
      ]
    });

    if (!orden) {
      return res.status(404).json({
        success: false,
        message: 'Orden de compra no encontrada.'
      });
    }

    res.json({ success: true, data: orden });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener la orden de compra.',
      error: error.message
    });
  }
};

/**
 * POST /api/compras
 * Crear una orden de compra con detalles.
 * Actualiza automáticamente el stock de cada medicamento.
 *
 * Body esperado:
 * {
 *   "fechaEmision": "2024-01-15",
 *   "CodLab": 1,
 *   "NrofacturaProv": "FAC-001",
 *   "detalles": [
 *     { "CodMedicamento": 1, "descripcion": "Paracetamol 500mg", "cantidad": 100, "precio": 2.50 },
 *     { "CodMedicamento": 2, "descripcion": "Ibuprofeno 400mg", "cantidad": 50, "precio": 3.00 }
 *   ]
 * }
 */
const create = async (req, res) => {
  const t = await sequelize.transaction();

  try {
    const { fechaEmision, CodLab, NrofacturaProv, detalles } = req.body;

    // Validaciones
    if (!CodLab) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: 'El código del laboratorio es obligatorio.'
      });
    }

    if (!detalles || !Array.isArray(detalles) || detalles.length === 0) {
      await t.rollback();
      return res.status(400).json({
        success: false,
        message: 'Debe incluir al menos un detalle en la orden de compra.'
      });
    }

    // Verificar que el laboratorio existe
    const laboratorio = await Laboratorio.findByPk(CodLab, { transaction: t });
    if (!laboratorio) {
      await t.rollback();
      return res.status(404).json({
        success: false,
        message: 'Laboratorio no encontrado.'
      });
    }

    // Calcular total
    let total = 0;
    for (const det of detalles) {
      det.montouni = det.cantidad * det.precio;
      total += det.montouni;
    }

    // Crear la orden de compra
    const orden = await OrdenCompra.create({
      fechaEmision: fechaEmision || new Date(),
      Situacion: 'COMPLETADA',
      Total: total,
      CodLab,
      NrofacturaProv
    }, { transaction: t });

    // Crear detalles y actualizar stock
    for (const det of detalles) {
      // Verificar que el medicamento existe
      const medicamento = await Medicamento.findByPk(det.CodMedicamento, { transaction: t });
      if (!medicamento) {
        await t.rollback();
        return res.status(404).json({
          success: false,
          message: `Medicamento con código ${det.CodMedicamento} no encontrado.`
        });
      }

      // Crear detalle
      await DetalleOrdenCompra.create({
        NroOrdenC: orden.NroOrdenC,
        CodMedicamento: det.CodMedicamento,
        descripcion: det.descripcion || medicamento.descripcionMed,
        cantidad: det.cantidad,
        precio: det.precio,
        montouni: det.montouni
      }, { transaction: t });

      // Incrementar stock del medicamento
      await medicamento.increment('stock', {
        by: det.cantidad,
        transaction: t
      });
    }

    await t.commit();

    // Recargar la orden con todos los datos
    const ordenCompleta = await OrdenCompra.findByPk(orden.NroOrdenC, {
      include: [
        { model: Laboratorio, as: 'laboratorio' },
        {
          model: DetalleOrdenCompra,
          as: 'detalles',
          include: [{ model: Medicamento, as: 'medicamento' }]
        }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Orden de compra registrada exitosamente. Stock actualizado.',
      data: ordenCompleta
    });
  } catch (error) {
    await t.rollback();
    res.status(500).json({
      success: false,
      message: 'Error al registrar la orden de compra.',
      error: error.message
    });
  }
};

module.exports = { getAll, getById, create };
