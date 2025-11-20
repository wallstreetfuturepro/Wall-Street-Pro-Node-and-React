import { listP2POffers, createListing } from '../services/p2pService.js';
import { sendSuccess, sendCreated, sendBadRequest } from '../utils/httpResponses.js';

export const listOffers = (_req, res) => sendSuccess(res, listP2POffers());

export const storeOffer = (req, res) => {
  const { asset, currency, price, limitMin, limitMax, paymentMethods } = req.body;
  if (!asset || !currency || !price) {
    return sendBadRequest(res, 'asset, currency and price are required');
  }
  const listing = createListing({
    asset,
    currency,
    price,
    limitMin,
    limitMax,
    paymentMethods
  });
  return sendCreated(res, listing);
};

