const router = require('express').Router();
const { getAll, getById, create } = require('../controllers/venta.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');

router.use(authenticateToken);

// ADMIN y VENDEDOR pueden gestionar ventas
router.get('/', authorizeRoles('ADMIN', 'VENDEDOR'), getAll);
router.get('/:id', authorizeRoles('ADMIN', 'VENDEDOR'), getById);
router.post('/', authorizeRoles('ADMIN', 'VENDEDOR'), create);

module.exports = router;
