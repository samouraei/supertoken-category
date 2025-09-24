const { body } = require('express-validator');

const createCategory = [
  body('name').isString().trim().notEmpty().withMessage('name is required'),
  body('slug').optional().isString(),
];

const updateCategory = [
  body('name').optional().isString().trim().notEmpty(),
  body('slug').optional().isString(),
  body('description').optional().isString(),
  body('icon').optional().isString(),
];

const createItem = [
  body('name').isString().trim().notEmpty(),
  body('slug').optional().isString(),
  body('description').optional().isString(),
  body('basePrice').optional().isNumeric(),
];

module.exports = {
  createCategory,
  updateCategory,
  createItem,
};
