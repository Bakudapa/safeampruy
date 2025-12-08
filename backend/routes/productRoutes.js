const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const productController = require('../controllers/productController');

// GET /api/products
router.get('/', productController.getAllProducts);

// GET /api/products/:id
router.get('/:id', productController.getProductById);

// POST /api/products
router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('price_full').optional().isInt({ min: 0 }).withMessage('price_full must be a non-negative integer'),
    body('price_mix').optional().isInt({ min: 0 }).withMessage('price_mix must be a non-negative integer'),
    body('image_url').notEmpty().withMessage('Image URL is required'),
    body('category').notEmpty().withMessage('Category is required')
  ],
  productController.createProduct
);

// PUT /api/products/:id
router.put('/:id', productController.updateProduct);

// DELETE /api/products/:id
router.delete('/:id', productController.deleteProduct);

module.exports = router;
