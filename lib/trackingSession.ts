export const TRACKING_COMPANY_KEY = 'prodx_attributed_company';
export const TRACKING_SESSION_KEY = 'prodx_tracking_session';

export function getOrCreateTrackingSessionId(): string {
  const existing = sessionStorage.getItem(TRACKING_SESSION_KEY);
  if (existing) return existing;
  const created = crypto.randomUUID();
  sessionStorage.setItem(TRACKING_SESSION_KEY, created);
  return created;
}

export function getTrackingAttribution(): { leadId: string; sessionId: string } | null {
  const leadId = sessionStorage.getItem(TRACKING_COMPANY_KEY)?.trim();
  const sessionId = sessionStorage.getItem(TRACKING_SESSION_KEY)?.trim();
  return leadId && sessionId ? { leadId, sessionId } : null;
}
