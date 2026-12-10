const BooksService = require('../services/booksService');

const service = new BooksService();

async function getAll(req, res) {
    const query = req.validated?.query || req.query;
    res.json(await service.find(query));
}

async function getById(req, res) {
    res.json(await service.findOne(req.params.id));
}

async function getLoans(req, res) {
    res.json(await service.findLoans(req.params.id));
}

async function create(req, res) {
    const book = await service.create(req.body);
    res.status(201).json(book);
}

async function update(req, res) {
    res.json(await service.update(req.params.id, req.body));
}

async function remove(req, res) {
    const book = await service.delete(req.params.id);
    res.json({ message: 'Libro eliminado', book });
}

module.exports = { getAll, getById, getLoans, create, update, remove };
