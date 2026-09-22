import express from 'express';
import rateLimit from 'express-rate-limit';
import * as analyticsController from '../controllers/analyticsController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

const analyticsLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP, please try again after 15 minutes'
});

router.post('/event', analyticsLimiter, optionalAuth, analyticsController.trackEvent);

export default router;
