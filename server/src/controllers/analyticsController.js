import { asyncHandler } from '../utils/helpers.js';
import * as analyticsService from '../services/analyticsService.js';

export const trackEvent = asyncHandler(async (req, res) => {
  const { eventType, eventData, pagePath, sessionId } = req.body;

  if (!eventType) {
    return res.status(400).json({ success: false, error: 'eventType is required' });
  }

  await analyticsService.trackEvent({
    eventType,
    eventData,
    pagePath,
    sessionId,
    userId: req.user?.id || null,
    ip: req.ip || req.connection?.remoteAddress,
    userAgent: req.headers['user-agent'],
    referrer: req.headers.referer || req.headers.referrer
  });

  res.status(201).json({ success: true });
});

export const getAnalytics = asyncHandler(async (req, res) => {
  const { startDate, endDate, groupBy } = req.query;

  const analytics = await analyticsService.getAnalytics({
    startDate,
    endDate,
    groupBy
  });

  res.status(200).json({ success: true, data: analytics });
});
