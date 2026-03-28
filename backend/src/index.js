import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import metricsRoutes from './routes/metrics.js';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/metrics', metricsRoutes);

app.listen(PORT, () => {
  console.log(`LifeOS backend running on http://localhost:${PORT}`);
});
