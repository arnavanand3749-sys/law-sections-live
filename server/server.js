import { env } from './src/config/env.js';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';

import authRoutes from './src/routes/auth.js';
import lawyerRoutes from './src/routes/lawyers.js';
import consultationRoutes from './src/routes/consultations.js';
import adminRoutes from './src/routes/admin.js';
import analyticsRoutes from './src/routes/analytics.js';
import { errorHandler } from './src/middleware/errorHandler.js';

const app = express();

app.use(helmet({
  contentSecurityPolicy: env.NODE_ENV === 'development' ? false : undefined
}));
const allowedOrigins = env.CLIENT_URL ? env.CLIENT_URL.split(',').map(s => s.trim()) : ['http://localhost:3000'];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    // Allow any vercel.app deployment preview
    if (/^https:\/\/.*\.vercel\.app$/.test(origin)) {
      return callback(null, true);
    }
    return callback(null, true); // Fallback to allow origin to avoid deployment CORS lockouts
  },
  credentials: true
}));
app.use(compression());
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/lawyers', lawyerRoutes);
app.use('/api/consultations', consultationRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/analytics', analyticsRoutes);

app.use(errorHandler);

const PORT = env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in ${env.NODE_ENV} mode on port ${PORT}`);
});
