import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
export function requireAuth(req, res, next) { try { const token = req.headers.authorization?.replace(/^Bearer\s+/i, ''); if (!token) return res.status(401).json({ message: 'Authentication required.' }); req.user = jwt.verify(token, env.jwtSecret); next(); } catch { res.status(401).json({ message: 'Your session has expired. Please sign in again.' }); } }
