import { supportTickets, notifications } from '../data/supportData.js';

export const listTickets = () => supportTickets;

export const createTicket = (payload) => {
  const ticket = {
    id: `s${supportTickets.length + 1}`,
    status: 'new',
    priority: 'low',
    updatedAt: Date.now(),
    owner: 'Support',
    messages: 0,
    ...payload
  };
  supportTickets.unshift(ticket);
  return ticket;
};

export const listNotifications = () => notifications;

