const express = require('express');

const authRouter = require('./authRouter');
const categoriesRouter = require('./categoriesRouter');
const booksRouter = require('./booksRouter');

function routerApi(app) {
    const router = express.Router();
    app.use('/api/v1', router);

    router.use('/auth', authRouter);
    router.use('/categories', categoriesRouter);
    router.use('/books', booksRouter);
}

module.exports = routerApi;
