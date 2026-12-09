const AuthService = require('../services/authService');

const service = new AuthService();

async function register(req, res) {
    const session = await service.register(req.body);
    res.status(201).json(session);
}

async function login(req, res) {
    res.json(await service.login(req.body));
}

// Devuelve el usuario del token; el frontend lo usa para restaurar la sesión al recargar
async function me(req, res) {
    res.json(await service.me(req.user.id));
}

module.exports = { register, login, me };
