import express from 'express';
import { createCheckoutSession, handleWebhook } from '../controllers/checkout';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

router.post('/session', authMiddleware, createCheckoutSession);
router.post('/webhook', express.raw({type: 'application/json'}), handleWebhook);

export default router;