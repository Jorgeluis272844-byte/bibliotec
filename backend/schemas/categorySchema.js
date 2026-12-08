const Joi = require('joi');

const name = Joi.string().trim().min(3).max(60);
const description = Joi.string().trim().max(300).allow('');

const createCategorySchema = Joi.object({
    name: name.required(),
    description,
});

const updateCategorySchema = Joi.object({
    name,
    description,
}).min(1);

module.exports = { createCategorySchema, updateCategorySchema };
