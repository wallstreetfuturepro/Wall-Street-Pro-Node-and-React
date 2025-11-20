import { listFeatureFlags, listAuditLog } from '../services/systemService.js';
import { sendSuccess } from '../utils/httpResponses.js';

export const featureFlagController = (_req, res) => sendSuccess(res, listFeatureFlags());

export const auditLogController = (_req, res) => sendSuccess(res, listAuditLog());

