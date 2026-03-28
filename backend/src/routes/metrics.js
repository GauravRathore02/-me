import { Router } from 'express';
import { readDb } from '../utils/db.js';
import { requireAuth } from '../utils/auth.js';

const router = Router();

router.get('/', requireAuth, (_req, res) => {
  const db = readDb();
  return res.json(db.metrics);
});

export default router;
