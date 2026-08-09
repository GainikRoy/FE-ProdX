'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const API_URL = (process.env.NEXT_PUBLIC_INQUIRY_API_URL ?? '').replace(/\/+$/, '');
const COMPANY_KEY = 'prodx_attributed_company';
const SESSION_KEY = 'prodx_tracking_session';

type EventType = 'page_view' | 'section_view' | 'form_page_view';

function getSessionId(): string {
  const existing = sessionStorage.getItem(SESSION_KEY);
  if (existing) return existing;
  const created = crypto.randomUUID();
  sessionStorage.setItem(SESSION_KEY, created);
  return created;
}

function sendEvent(companyId: string, sessionId: string, eventType: EventType, path: string, sectionId?: string) {
  if (!API_URL) return;
  void fetch(`${API_URL}/inbound/website-event`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    keepalive: true,
    body: JSON.stringify({
      company_id: companyId,
      session_id: sessionId,
      event_type: eventType,
      path,
      section_id: sectionId ?? null,
      referrer: document.referrer || null,
    }),
  }).catch(() => {
    // Tracking must never interrupt navigation or the inquiry flow.
  });
}

export default function WebsiteTracking() {
  const pathname = usePathname();

  useEffect(() => {
    const queryCompanyId = new URLSearchParams(window.location.search).get('cid')?.trim();
    if (queryCompanyId) sessionStorage.setItem(COMPANY_KEY, queryCompanyId);
    const companyId = queryCompanyId || sessionStorage.getItem(COMPANY_KEY);
    if (!companyId) return;

    const sessionId = getSessionId();
    const path = `${window.location.pathname}${window.location.search}`;
    sendEvent(companyId, sessionId, 'page_view', path);
    if (pathname === '/start-building') sendEvent(companyId, sessionId, 'form_page_view', path, 'start-building');

    const seen = new Set<string>();
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section, footer'));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        const index = sections.indexOf(element);
        const sectionId = element.id || element.className.split(/\s+/).find(Boolean) || `section-${index + 1}`;
        if (seen.has(sectionId)) continue;
        seen.add(sectionId);
        sendEvent(companyId, sessionId, 'section_view', path, sectionId.slice(0, 128));
      }
    }, { threshold: 0.35 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
