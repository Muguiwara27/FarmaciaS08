/**
 * Middleware de autorización por roles.
 * Factory function que recibe los roles permitidos y retorna el middleware.
 * Debe usarse DESPUÉS de authenticateToken.
 *
 * Ejemplo: authorizeRoles('ADMIN', 'ALMACEN')
 */
const authorizeRoles = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'No autenticado.'
      });
    }

    if (!rolesPermitidos.includes(req.user.rol)) {
      return res.status(403).json({
        success: false,
        message: `Acceso denegado. Se requiere uno de los siguientes roles: ${rolesPermitidos.join(', ')}`
      });
    }

    next();
  };
};

module.exports = { authorizeRoles };
