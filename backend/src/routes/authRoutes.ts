import { Router } from 'express';
import * as authController from '../controllers/authController';
import { authRequired } from '../middleware/authRequired';

const router = Router();

router.post('/signup', authController.signup);
router.post('/login', authController.login);
router.get('/me', authRequired, authController.getMe);

export default router;
