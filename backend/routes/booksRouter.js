const express = require('express');
const controller = require('../controllers/booksController');
const validate = require('../middlewares/validate');
const { requireAuth } = require('../middlewares/auth');
const { idParamSchema } = require('../schemas/commonSchema');
const { createBookSchema, updateBookSchema, listBooksSchema } = require('../schemas/bookSchema');

const router = express.Router();

// El catálogo es público; crear, editar y eliminar requiere sesión
router.get('/', validate(listBooksSchema, 'query'), controller.getAll);
router.get('/:id', validate(idParamSchema, 'params'), controller.getById);
router.post('/', requireAuth, validate(createBookSchema), controller.create);
router.patch('/:id', requireAuth, validate(idParamSchema, 'params'), validate(updateBookSchema), controller.update);
router.delete('/:id', requireAuth, validate(idParamSchema, 'params'), controller.remove);

module.exports = router;
