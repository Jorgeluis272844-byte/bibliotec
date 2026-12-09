const LoansService = require('../services/loansService');

const service = new LoansService();

async function getAll(req, res) {
    const query = req.validated?.query || req.query;
    res.json(await service.find(query));
}

async function getById(req, res) {
    res.json(await service.findOne(req.params.id));
}

async function create(req, res) {
    const loan = await service.create(req.body);
    res.status(201).json(loan);
}

async function returnLoan(req, res) {
    res.json(await service.returnLoan(req.params.id));
}

module.exports = { getAll, getById, create, returnLoan };
