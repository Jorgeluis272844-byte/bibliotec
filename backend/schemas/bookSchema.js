const Joi = require('joi');
const { objectId, paginationFields } = require('./commonSchema');

const currentYear = new Date().getFullYear();

const title = Joi.string().trim().min(2).max(150);
const author = Joi.string().trim().min(3).max(100);
const isbn = Joi.string().trim().pattern(/^[0-9-]{10,17}$/).messages({
    'string.pattern.base': 'El ISBN solo puede tener números y guiones (10 a 17 caracteres)',
});
const publishedYear = Joi.number().integer().min(1000).max(currentYear);
const description = Joi.string().trim().max(1000).allow('');
const totalCopies = Joi.number().integer().min(1).max(500);

// availableCopies no se recibe: lo calcula el sistema
const createBookSchema = Joi.object({
    title: title.required(),
    author: author.required(),
    isbn: isbn.required(),
    publishedYear,
    description,
    category: objectId.required(),
    totalCopies: totalCopies.required(),
});

const updateBookSchema = Joi.object({
    title,
    author,
    isbn,
    publishedYear,
    description,
    category: objectId,
    totalCopies,
}).min(1);

// Filtros del listado: búsqueda, categoría, disponibilidad y paginación
const listBooksSchema = Joi.object({
    search: Joi.string().trim().max(100).allow(''),
    category: objectId.allow(''),
    available: Joi.string().valid('true', 'false', ''),
    ...paginationFields,
});

module.exports = { createBookSchema, updateBookSchema, listBooksSchema };
