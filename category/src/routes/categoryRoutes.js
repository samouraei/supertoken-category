const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/category.controller');
const { createCategory, updateCategory, createItem } = require('../middlewares/validators/category.validator');
const validate = require('../middlewares/validate');
const paginate = require('../middlewares/paginate');

router.get('/', paginate, ctrl.list);
router.post('/', createCategory, validate, ctrl.create);
router.get('/:id', ctrl.get);
router.patch('/:id', updateCategory, validate, ctrl.update);
router.delete('/:id', ctrl.remove);

router.post('/:id/items', createItem, validate, ctrl.createItem);
router.delete('/:id/items/:itemId', ctrl.removeItem);

module.exports = router;


