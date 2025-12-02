import { Router } from 'express';
import * as orderController from '../controllers/orderController';
import { authRequired } from '../middleware/authRequired';

const router = Router();

router.post('/checkout', authRequired, orderController.checkout);

export default router;
