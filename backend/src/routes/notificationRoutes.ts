import { Router } from 'express';
import * as notificationController from '../controllers/notificationController';
import { authRequired } from '../middleware/authRequired';

const router = Router();

router.post('/subscribe', authRequired, notificationController.subscribePush);
router.post('/test', authRequired, notificationController.testPush);

export default router;
