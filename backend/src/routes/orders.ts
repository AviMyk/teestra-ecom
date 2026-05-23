import express from 'express';
import { createOrder, getOrders, getOrder, updateOrderStatus } from '../controllers/orders';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

router.post('/', authMiddleware, createOrder);
router.get('/', authMiddleware, getOrders);
router.get('/:id', authMiddleware, getOrder);
router.put('/:id/status', authMiddleware, updateOrderStatus);

export default router;