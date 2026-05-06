const router = require('express').Router();
const { getAll, getById, create } = require('../controllers/compra.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');

router.use(authenticateToken);

// ADMIN y ALMACEN pueden gestionar compras
router.get('/', authorizeRoles('ADMIN', 'ALMACEN'), getAll);
router.get('/:id', authorizeRoles('ADMIN', 'ALMACEN'), getById);
router.post('/', authorizeRoles('ADMIN', 'ALMACEN'), create);

module.exports = router;
