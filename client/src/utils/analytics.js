import api from '../services/api';

// Generate or retrieve session ID
const getSessionId = () => {
  let id = sessionStorage.getItem('ls_session_id');
  if (!id) {
    id = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).substr(2);
    sessionStorage.setItem('ls_session_id', id);
  }
  return id;
};

export const trackEvent = (eventType, eventData = {}, pagePath) => {
  // Fire and forget - don't block UI
  api.post('/analytics/event', {
    eventType,
    eventData,
    pagePath: pagePath || window.location.pathname,
    sessionId: getSessionId()
  }).catch(() => {}); // Silently fail
};

export const trackPageView = (path) => trackEvent('page_view', {}, path);
export const trackSearch = (query, resultCount) => {
  if (resultCount === 0) {
    trackEvent('search_no_results', { query });
  } else {
    trackEvent('search', { query, resultCount });
  }
};
export const trackLawyerView = (lawyerId) => trackEvent('lawyer_view', { lawyerId });
export const trackConsultationRequest = (lawyerId) => trackEvent('consultation_request', { lawyerId });
