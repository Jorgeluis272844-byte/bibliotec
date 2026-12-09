const AuthService = require('../services/authService');

const service = new AuthService();

async function register(req, res) {
    const session = await service.register(req.body);
    res.status(201).json(session);
}

module.exports = { register };
