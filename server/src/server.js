import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import marketRoutes from './routes/marketRoutes.js';
import p2pRoutes from './routes/p2pRoutes.js';
import supportRoutes from './routes/supportRoutes.js';
import systemRoutes from './routes/systemRoutes.js';
import { sendServerError } from './utils/httpResponses.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;
const allowedOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(
  cors({
    origin: allowedOrigin,
    credentials: true
  })
);
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (_req, res) =>
  res.json({
    status: 'ok',
    timestamp: Date.now()
  })
);
app.use('/api/markets', marketRoutes);
app.use('/api/p2p', p2pRoutes);
app.use('/api/support', supportRoutes);
app.use('/api/system', systemRoutes);

app.use((err, _req, res, _next) => {
  console.error('API error', err);
  return sendServerError(res);
});

app.listen(port, () => {
  console.log(`API ready at http://localhost:${port}`);
});

