import { Router } from 'express';
import { listOffers, storeOffer } from '../controllers/p2pController.js';

const router = Router();

router.get('/', listOffers);
router.post('/', storeOffer);

export default router;

