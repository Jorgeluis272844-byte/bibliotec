const Joi = require('joi');
const { name, email, password } = require('./authSchema');
const { ROLES } = require('../models/User');

const role = Joi.string().valid(...ROLES);

const createUserSchema = Joi.object({
    name: name.required(),
    email: email.required(),
    password: password.required(),
    role,
});

// En la edición la contraseña es opcional: solo se cambia si viene
const updateUserSchema = Joi.object({
    name,
    email,
    password,
    role,
}).min(1);

module.exports = { createUserSchema, updateUserSchema };
