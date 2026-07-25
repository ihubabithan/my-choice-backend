import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';

import { assertEnv, env } from './config/env.js';
import { errorHandler, notFound } from './middleware/errors.js';
import { requireAuth } from './middleware/auth.js';
import { authRouter } from './routes/auth-routes.js';
import { dressRouter } from './routes/dress-routes.js';
import { plannerRouter } from './routes/planner-routes.js';
import { uploadRouter } from './routes/upload-routes.js';
import { PlannedOutfit } from './models/planned-outfit.js';
import { User } from './models/user.js';

assertEnv();

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('tiny'));

app.get('/health', (_, res) => {
  const isDatabaseConnected = mongoose.connection.readyState === 1;
  res.status(isDatabaseConnected ? 200 : 503).json({
    ok: isDatabaseConnected,
    database: isDatabaseConnected ? 'connected' : 'disconnected',
  });
});
app.use('/api/auth', authRouter);
app.use('/api/dresses', requireAuth, dressRouter);
app.use('/api/planner', requireAuth, plannerRouter);
app.use('/api/uploads', requireAuth, uploadRouter);
app.use(notFound);
app.use(errorHandler);

try {
  await mongoose.connect(env.mongoUri);
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
  await Promise.all([PlannedOutfit.syncIndexes(), User.syncIndexes()]);
  console.log('MongoDB indexes synced');
  app.listen(env.port, () => console.log(`My Choice API on :${env.port}`));
} catch (error) {
  console.error('MongoDB connection failed', error);
  process.exit(1);
}
