import { Router } from 'express';
import { featureFlagController, auditLogController } from '../controllers/systemController.js';

const router = Router();

router.get('/features', featureFlagController);
router.get('/audit-log', auditLogController);

export default router;

