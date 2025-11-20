import { Router } from 'express';
import {
  listMarkets,
  showMarket,
  marketOrderBook,
  marketTrades,
  marketInsights,
  marketNews
} from '../controllers/marketController.js';

const router = Router();

router.get('/', listMarkets);
router.get('/insights', marketInsights);
router.get('/news', marketNews);
router.get('/:symbol/orderbook', marketOrderBook);
router.get('/:symbol/trades', marketTrades);
router.get('/:symbol', showMarket);

export default router;

