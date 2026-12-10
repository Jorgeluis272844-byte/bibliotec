const express = require('express');
const controller = require('../controllers/booksController');
const validate = require('../middlewares/validate');
const { requireAuth } = require('../middlewares/auth');
const { idParamSchema } = require('../schemas/commonSchema');
const { createBookSchema, updateBookSchema, listBooksSchema } = require('../schemas/bookSchema');

const router = express.Router();

// El catálogo es público; el historial y las modificaciones requieren sesión
router.get('/', validate(listBooksSchema, 'query'), controller.getAll);
router.get('/:id', validate(idParamSchema, 'params'), controller.getById);
router.get('/:id/loans', requireAuth, validate(idParamSchema, 'params'), controller.getLoans);
router.post('/', requireAuth, validate(createBookSchema), controller.create);
router.patch('/:id', requireAuth, validate(idParamSchema, 'params'), validate(updateBookSchema), controller.update);
router.delete('/:id', requireAuth, validate(idParamSchema, 'params'), controller.remove);

module.exports = router;
