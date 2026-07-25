import { Router } from 'express'; import { emailSignIn, googleSignIn, profile, register } from '../controllers/auth-controller.js'; import { requireAuth } from '../middleware/auth.js';
export const authRouter = Router(); authRouter.post('/register', register); authRouter.post('/login', emailSignIn); authRouter.post('/google', googleSignIn); authRouter.get('/profile', requireAuth, profile);
