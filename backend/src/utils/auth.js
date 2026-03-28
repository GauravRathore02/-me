import crypto from 'node:crypto';

const SECRET = 'lifeos-local-secret';

export function createToken(username) {
  const payload = `${username}:${Date.now()}`;
  const signature = crypto.createHmac('sha256', SECRET).update(payload).digest('hex');
  return Buffer.from(`${payload}.${signature}`).toString('base64url');
}

export function verifyToken(token) {
  try {
    const decoded = Buffer.from(token, 'base64url').toString('utf-8');
    const [payload, signature] = decoded.split('.');
    if (!payload || !signature) return null;

    const expected = crypto.createHmac('sha256', SECRET).update(payload).digest('hex');
    if (expected !== signature) return null;

    const [username] = payload.split(':');
    return { username };
  } catch {
    return null;
  }
}

export function requireAuth(req, res, next) {
  const authHeader = req.header('Authorization');
  const token = authHeader?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ error: 'Missing token' });
  }

  const user = verifyToken(token);
  if (!user) {
    return res.status(401).json({ error: 'Invalid token' });
  }

  req.user = user;
  return next();
}
