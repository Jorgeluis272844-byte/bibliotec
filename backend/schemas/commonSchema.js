const Joi = require('joi');

// Un ObjectId de MongoDB son 24 caracteres hexadecimales
const objectId = Joi.string().hex().length(24).messages({
    'string.hex': '{{#label}} debe ser un id válido',
    'string.length': '{{#label}} debe ser un id válido',
});

const idParamSchema = Joi.object({ id: objectId.required() });

const paginationFields = {
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(50).default(10),
};

module.exports = { objectId, idParamSchema, paginationFields };
