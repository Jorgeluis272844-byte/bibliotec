const express = require('express');
const controller = require('../controllers/categoriesController');
const validate = require('../middlewares/validate');
const { requireAuth } = require('../middlewares/auth');
const { idParamSchema } = require('../schemas/commonSchema');
const { createCategorySchema, updateCategorySchema } = require('../schemas/categorySchema');

const router = express.Router();

// Consultar es público; crear, editar y eliminar requiere sesión
router.get('/', controller.getAll);
router.get('/:id', validate(idParamSchema, 'params'), controller.getById);
router.post('/', requireAuth, validate(createCategorySchema), controller.create);
router.patch('/:id', requireAuth, validate(idParamSchema, 'params'), validate(updateCategorySchema), controller.update);
router.delete('/:id', requireAuth, validate(idParamSchema, 'params'), controller.remove);

module.exports = router;
