const httpError = require('../utils/httpError');

// Valida req[property] (body, params o query) con un esquema de Joi
function validate(schema, property = 'body') {
    return (req, res, next) => {
        const { error, value } = schema.validate(req[property], {
            abortEarly: false,
            stripUnknown: true,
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
