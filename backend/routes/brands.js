import express from 'express';
import { getBrands, createBrand, deleteBrand } from '../controllers/brandController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getBrands);
router.post('/', protect, createBrand);
router.delete('/:id', protect, deleteBrand);

export default router;
