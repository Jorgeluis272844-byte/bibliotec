const AuthService = require('../services/authService');

const service = new AuthService();

async function register(req, res) {
    const session = await service.register(req.body);
    res.status(201).json(session);
}

async function login(req, res) {
    res.json(await service.login(req.body));
}

module.exports = { register, login };
