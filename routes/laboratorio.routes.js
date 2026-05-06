const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../controllers/laboratorio.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');

router.use(authenticateToken);

router.get('/', authorizeRoles('ADMIN', 'ALMACEN'), getAll);
router.get('/:id', authorizeRoles('ADMIN', 'ALMACEN'), getById);
router.post('/', authorizeRoles('ADMIN'), create);
router.put('/:id', authorizeRoles('ADMIN'), update);
router.delete('/:id', authorizeRoles('ADMIN'), remove);

module.exports = router;
