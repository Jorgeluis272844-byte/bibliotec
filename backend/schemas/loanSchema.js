const Joi = require('joi');
const { objectId, paginationFields } = require('./commonSchema');

const createLoanSchema = Joi.object({
    book: objectId.required(),
    user: objectId.required(),
    dueDate: Joi.date().iso().greater('now').required().messages({
        'date.greater': 'La fecha límite debe ser posterior a hoy',
    }),
});

// Solo se puede editar la fecha límite; libro y usuario no cambian
const updateLoanSchema = Joi.object({
    dueDate: Joi.date().iso().greater('now').required().messages({
        'date.greater': 'La fecha límite debe ser posterior a hoy',
    }),
});

const listLoansSchema = Joi.object({
    status: Joi.string().valid('activo', 'devuelto', 'vencido', ''),
    user: objectId.allow(''),
    book: objectId.allow(''),
    ...paginationFields,
});

module.exports = { createLoanSchema, updateLoanSchema, listLoansSchema };
