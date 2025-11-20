import { Router } from 'express';
import {
  supportTicketsController,
  createSupportTicket,
  systemNotificationsController
} from '../controllers/supportController.js';

const router = Router();

router.get('/tickets', supportTicketsController);
router.post('/tickets', createSupportTicket);
router.get('/notifications', systemNotificationsController);

export default router;

