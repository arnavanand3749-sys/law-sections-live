import { supabaseAdmin } from '../config/supabase.js';
import { hashIP } from '../utils/helpers.js';

export const trackEvent = async ({ eventType, eventData, pagePath, sessionId, userId, ip, userAgent, referrer }) => {
  const { error } = await supabaseAdmin
    .from('analytics_events')
    .insert({
      event_type: eventType,
      event_data: eventData || {},
      page_path: pagePath,
      session_id: sessionId,
      user_id: userId || null,
      ip_hash: ip ? hashIP(ip) : null,
      user_agent: userAgent,
      referrer: referrer
    });

  if (error) throw error;
};

export const getAnalytics = async ({ startDate, endDate, groupBy }) => {
  const start = startDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const end = endDate || new Date().toISOString();

  // Total events by type
  const { data: eventCounts } = await supabaseAdmin
    .from('analytics_events')
    .select('event_type')
    .gte('created_at', start)
    .lte('created_at', end);

  const typeCounts = {};
  (eventCounts || []).forEach(e => {
    typeCounts[e.event_type] = (typeCounts[e.event_type] || 0) + 1;
  });

  // Unique sessions
  const { data: sessions } = await supabaseAdmin
    .from('analytics_events')
    .select('session_id')
    .gte('created_at', start)
    .lte('created_at', end)
    .not('session_id', 'is', null);

  const uniqueSessions = new Set((sessions || []).map(s => s.session_id)).size;

  // Top searches
  const { data: searches } = await supabaseAdmin
    .from('analytics_events')
    .select('event_data')
    .eq('event_type', 'search')
    .gte('created_at', start)
    .lte('created_at', end)
    .limit(500);

  const searchTerms = {};
  (searches || []).forEach(s => {
    const query = s.event_data?.query;
    if (query) {
      const normalized = query.toLowerCase().trim();
      searchTerms[normalized] = (searchTerms[normalized] || 0) + 1;
    }
  });

  const topSearches = Object.entries(searchTerms)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([term, count]) => ({ term, count }));

  // No-result searches
  const { data: noResults } = await supabaseAdmin
    .from('analytics_events')
    .select('event_data')
    .eq('event_type', 'search_no_results')
    .gte('created_at', start)
    .lte('created_at', end)
    .limit(200);

  const noResultTerms = {};
  (noResults || []).forEach(s => {
    const query = s.event_data?.query;
    if (query) {
      const normalized = query.toLowerCase().trim();
      noResultTerms[normalized] = (noResultTerms[normalized] || 0) + 1;
    }
  });

  const topNoResults = Object.entries(noResultTerms)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([term, count]) => ({ term, count }));

  // Daily page views for chart
  const { data: dailyViews } = await supabaseAdmin
    .from('analytics_events')
    .select('created_at')
    .eq('event_type', 'page_view')
    .gte('created_at', start)
    .lte('created_at', end)
    .order('created_at');

  const dailyCounts = {};
  (dailyViews || []).forEach(e => {
    const day = e.created_at.split('T')[0];
    dailyCounts[day] = (dailyCounts[day] || 0) + 1;
  });

  const pageViewsByDay = Object.entries(dailyCounts)
    .map(([date, views]) => ({ date, views }))
    .sort((a, b) => a.date.localeCompare(b.date));

  return {
    summary: {
      totalPageViews: typeCounts['page_view'] || 0,
      totalSearches: typeCounts['search'] || 0,
      lawyerProfileViews: typeCounts['lawyer_view'] || 0,
      consultationRequests: typeCounts['consultation_request'] || 0,
      uniqueVisitors: uniqueSessions,
      totalEvents: Object.values(typeCounts).reduce((a, b) => a + b, 0)
    },
    eventsByType: typeCounts,
    topSearches,
    topNoResults,
    pageViewsByDay
  };
};
