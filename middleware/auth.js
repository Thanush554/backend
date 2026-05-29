import 'dotenv/config';

export default function auth(req, res, next) {
  // Simple API key auth for demonstration
  const apiKey = process.env.API_KEY || 'secret';
  const authHeader = req.headers['authorization'] || req.headers['x-api-key'];
  if (!authHeader) return res.status(401).json({ error: 'Unauthorized' });

  // Accept either "Bearer <key>" or raw key in x-api-key
  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;
  if (token !== apiKey) return res.status(403).json({ error: 'Forbidden' });
  next();
}
