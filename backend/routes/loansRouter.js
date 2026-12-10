const express = require('express');
const controller = require('../controllers/loansController');
const validate = require('../middlewares/validate');
const { requireAuth } = require('../middlewares/auth');
const { idParamSchema } = require('../schemas/commonSchema');
const { createLoanSchema, updateLoanSchema, listLoansSchema } = require('../schemas/loanSchema');

const router = express.Router();

// Todas las rutas de préstamos requieren sesión
router.use(requireAuth);

router.get('/', validate(listLoansSchema, 'query'), controller.getAll);
router.get('/:id', validate(idParamSchema, 'params'), controller.getById);
router.post('/', validate(createLoanSchema), controller.create);
router.patch('/:id', validate(idParamSchema, 'params'), validate(updateLoanSchema), controller.update);
router.patch('/:id/return', validate(idParamSchema, 'params'), controller.returnLoan);
router.delete('/:id', validate(idParamSchema, 'params'), controller.remove);

module.exports = router;
