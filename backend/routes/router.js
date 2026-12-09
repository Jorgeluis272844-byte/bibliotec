const express = require('express');

const authRouter = require('./authRouter');
const categoriesRouter = require('./categoriesRouter');
const booksRouter = require('./booksRouter');
const usersRouter = require('./usersRouter');

function routerApi(app) {
    const router = express.Router();
    app.use('/api/v1', router);

    router.use('/auth', authRouter);
    router.use('/categories', categoriesRouter);
    router.use('/books', booksRouter);
    router.use('/users', usersRouter);
}

module.exports = routerApi;
