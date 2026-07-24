import { Router } from 'express'; import { googleSignIn, profile } from '../controllers/auth-controller.js'; import { requireAuth } from '../middleware/auth.js';
export const authRouter = Router(); authRouter.post('/google', googleSignIn); authRouter.get('/profile', requireAuth, profile);
