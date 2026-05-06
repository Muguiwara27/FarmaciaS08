const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../controllers/medicamento.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');

// Todas las rutas requieren autenticación
router.use(authenticateToken);

// Listar y obtener - todos los roles autenticados
router.get('/', getAll);
router.get('/:id', getById);

// Crear y actualizar - ADMIN y ALMACEN
router.post('/', authorizeRoles('ADMIN', 'ALMACEN'), create);
router.put('/:id', authorizeRoles('ADMIN', 'ALMACEN'), update);

// Eliminar - solo ADMIN
router.delete('/:id', authorizeRoles('ADMIN'), remove);

module.exports = router;
