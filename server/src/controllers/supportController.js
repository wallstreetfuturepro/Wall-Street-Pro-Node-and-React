import { listTickets, createTicket, listNotifications } from '../services/supportService.js';
import { sendSuccess, sendCreated, sendBadRequest } from '../utils/httpResponses.js';

export const supportTicketsController = (_req, res) => sendSuccess(res, listTickets());

export const createSupportTicket = (req, res) => {
  const { subject, priority } = req.body;
  if (!subject) {
    return sendBadRequest(res, 'subject is required');
  }
  const ticket = createTicket({ subject, priority });
  return sendCreated(res, ticket);
};

export const systemNotificationsController = (_req, res) => sendSuccess(res, listNotifications());

