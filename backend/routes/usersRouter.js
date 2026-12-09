const express = require('express');
const controller = require('../controllers/usersController');
const validate = require('../middlewares/validate');
const { requireAuth, requireRole } = require('../middlewares/auth');
const { idParamSchema } = require('../schemas/commonSchema');
const { createUserSchema, updateUserSchema } = require('../schemas/userSchema');

const router = express.Router();

// RF-06: la gestión de usuarios es solo para administradores
router.get('/', requireAuth, requireRole('admin'), controller.getAll);
router.get('/:id', requireAuth, requireRole('admin'), validate(idParamSchema, 'params'), controller.getById);
router.post('/', requireAuth, requireRole('admin'), validate(createUserSchema), controller.create);
router.patch('/:id', requireAuth, requireRole('admin'), validate(idParamSchema, 'params'), validate(updateUserSchema), controller.update);
router.delete('/:id', requireAuth, requireRole('admin'), validate(idParamSchema, 'params'), controller.remove);

module.exports = router;
