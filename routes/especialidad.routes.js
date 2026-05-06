const router = require('express').Router();
const { getAll, create } = require('../controllers/especialidad.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');

router.use(authenticateToken);

router.get('/', getAll);
router.post('/', authorizeRoles('ADMIN'), create);

module.exports = router;
