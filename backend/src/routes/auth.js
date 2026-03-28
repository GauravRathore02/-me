import { Router } from 'express';
import { readDb } from '../utils/db.js';
import { createToken } from '../utils/auth.js';

const router = Router();

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  const db = readDb();
  const user = db.users.find((entry) => entry.username === username && entry.password === password);

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  return res.json({
    token: createToken(user.username),
    user: {
      username: user.username
    }
  });
});

export default router;
