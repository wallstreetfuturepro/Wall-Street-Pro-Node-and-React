import { p2pListings } from '../data/p2pData.js';

export const listP2POffers = () => p2pListings;

export const createListing = (payload) => {
  const listing = {
    id: `p${p2pListings.length + 1}`,
    verified: false,
    completion: 0,
    trades: 0,
    ...payload
  };
  p2pListings.push(listing);
  return listing;
};

