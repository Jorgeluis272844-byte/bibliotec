const CategoriesService = require('../services/categoriesService');

const service = new CategoriesService();

async function getAll(req, res) {
    res.json(await service.find());
}

async function getById(req, res) {
    res.json(await service.findOne(req.params.id));
}

async function create(req, res) {
    const category = await service.create(req.body);
    res.status(201).json(category);
}

async function update(req, res) {
    res.json(await service.update(req.params.id, req.body));
}

async function remove(req, res) {
    const category = await service.delete(req.params.id);
    res.json({ message: 'Categoría eliminada', category });
}

module.exports = { getAll, getById, create, update, remove };
