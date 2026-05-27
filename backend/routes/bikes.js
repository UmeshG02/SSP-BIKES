import express from 'express';
import { getBikes, getBikeById, createBike, updateBike, deleteBike } from '../controllers/bikeController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getBikes);
router.get('/:id', getBikeById);
router.post('/', protect, createBike);
router.put('/:id', protect, updateBike);
router.delete('/:id', protect, deleteBike);

export default router;
