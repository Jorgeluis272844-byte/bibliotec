const express = require('express');
const controller = require('../controllers/categoriesController');
const validate = require('../middlewares/validate');
const { idParamSchema } = require('../schemas/commonSchema');
const { createCategorySchema, updateCategorySchema } = require('../schemas/categorySchema');

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', validate(idParamSchema, 'params'), controller.getById);
router.post('/', validate(createCategorySchema), controller.create);
router.patch('/:id', validate(idParamSchema, 'params'), validate(updateCategorySchema), controller.update);
router.delete('/:id', validate(idParamSchema, 'params'), controller.remove);

module.exports = router;
