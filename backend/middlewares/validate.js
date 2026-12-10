const httpError = require('../utils/httpError');

// Mensajes de Joi en español para que el frontend los muestre tal cual
const mensajes = {
    'any.required': '{{#label}} es obligatorio',
    'any.only': '{{#label}} debe ser uno de: {{#valids}}',
    'string.base': '{{#label}} debe ser texto',
    'string.empty': '{{#label}} no puede estar vacío',
    'string.min': '{{#label}} debe tener al menos {{#limit}} caracteres',
    'string.max': '{{#label}} debe tener máximo {{#limit}} caracteres',
    'string.email': '{{#label}} debe ser un correo válido',
    'number.base': '{{#label}} debe ser un número',
    'number.integer': '{{#label}} debe ser un número entero',
    'number.min': '{{#label}} debe ser mayor o igual a {{#limit}}',
    'number.max': '{{#label}} debe ser menor o igual a {{#limit}}',
    'date.base': '{{#label}} debe ser una fecha válida',
    'date.format': '{{#label}} debe ser una fecha válida',
    'object.min': 'Debes enviar al menos un campo para actualizar',
};

// Valida req[property] (body, params o query) con un esquema de Joi
function validate(schema, property = 'body') {
    return (req, res, next) => {
        const { error, value } = schema.validate(req[property], {
            abortEarly: false,
            stripUnknown: true,
            messages: mensajes,
            errors: { wrap: { label: false } },
        });

        if (error) {
            const detalle = error.details.map((d) => d.message).join(', ');
            return next(httpError(400, detalle));
        }

        // En Express 5 req.query es de solo lectura, por eso guardamos lo validado aparte
        if (property === 'body') {
            req.body = value;
        } else {
            req.validated = { ...req.validated, [property]: value };
        }

        next();
    };
}

module.exports = validate;
