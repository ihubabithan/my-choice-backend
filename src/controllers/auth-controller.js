import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import { env } from '../config/env.js';
import { User } from '../models/user.js';
const google = new OAuth2Client(env.googleClientId);
export async function googleSignIn(req, res) { const { idToken } = req.body; if (!idToken) return res.status(400).json({ message: 'Google ID token is required.' }); const ticket = await google.verifyIdToken({ idToken, audience: env.googleClientId }); const p = ticket.getPayload(); if (!p?.sub || !p.email) return res.status(401).json({ message: 'Could not verify Google identity.' }); const user = await User.findOneAndUpdate({ googleId: p.sub }, { name: p.name ?? p.email.split('@')[0], email: p.email, profileImage: p.picture }, { new: true, upsert: true, setDefaultsOnInsert: true }); const token = jwt.sign({ sub: user.id, email: user.email }, env.jwtSecret, { expiresIn: '30d' }); res.json({ token, user }); }
export async function profile(req, res) { res.json(await User.findById(req.user.sub)); }
