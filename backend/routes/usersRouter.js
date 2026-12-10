const express = require('express');
const controller = require('../controllers/usersController');
const validate = require('../middlewares/validate');
const { requireAuth, requireRole } = require('../middlewares/auth');
const { idParamSchema } = require('../schemas/commonSchema');
const { createUserSchema, updateUserSchema } = require('../schemas/userSchema');

const router = express.Router();

// GET / se deja a cualquier usuario con sesión para poder elegir usuario al registrar un préstamo
router.get('/', requireAuth, controller.getAll);

// RF-06: el resto de la gestión de usuarios es solo para administradores
router.get('/:id', requireAuth, requireRole('admin'), validate(idParamSchema, 'params'), controller.getById);
router.post('/', requireAuth, requireRole('admin'), validate(createUserSchema), controller.create);
router.patch('/:id', requireAuth, requireRole('admin'), validate(idParamSchema, 'params'), validate(updateUserSchema), controller.update);
router.delete('/:id', requireAuth, requireRole('admin'), validate(idParamSchema, 'params'), controller.remove);

module.exports = router;
