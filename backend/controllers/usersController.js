const UsersService = require('../services/usersService');

const service = new UsersService();

async function getAll(req, res) {
    res.json(await service.find());
}

async function getById(req, res) {
    res.json(await service.findOne(req.params.id));
}

async function create(req, res) {
    const user = await service.create(req.body);
    res.status(201).json(user);
}

async function update(req, res) {
    res.json(await service.update(req.params.id, req.body));
}

async function remove(req, res) {
    const user = await service.delete(req.params.id, req.user.id);
    res.json({ message: 'Usuario eliminado', user });
}

module.exports = { getAll, getById, create, update, remove };
