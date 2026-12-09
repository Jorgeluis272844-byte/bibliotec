const Joi = require('joi');

const name = Joi.string().trim().min(3).max(80);
const email = Joi.string().trim().email({ tlds: { allow: false } });
const password = Joi.string().min(6).max(64);

const registerSchema = Joi.object({
    name: name.required(),
    email: email.required(),
    password: password.required(),
});

const loginSchema = Joi.object({
    email: email.required(),
    password: Joi.string().required(),
});

module.exports = { registerSchema, loginSchema, name, email, password };
