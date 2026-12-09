const jwt = require('jsonwebtoken');
const httpError = require('../utils/httpError');

// Exige un token válido en el header Authorization: Bearer <token>
function requireAuth(req, res, next) {
    const header = req.headers.authorization || '';
    const [tipo, token] = header.split(' ');

    if (tipo !== 'Bearer' || !token) {
        return next(httpError(401, 'Debes iniciar sesión para realizar esta acción'));
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: payload.sub, role: payload.role, name: payload.name };
        next();
    } catch {
        next(httpError(401, 'La sesión expiró o el token no es válido'));
    }
}

// Solo deja pasar a usuarios con alguno de los roles indicados
function requireRole(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return next(httpError(403, 'No tienes permisos para realizar esta acción'));
        }
        next();
    };
}

module.exports = { requireAuth, requireRole };
