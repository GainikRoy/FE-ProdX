'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { insertRow, isSupabaseConfigured } from '../lib/supabase';
import { getOrCreateTrackingSessionId, TRACKING_COMPANY_KEY } from '../lib/trackingSession';

type EventType = 'page_view' | 'section_view' | 'form_page_view';

function sendEvent(companyId: string, sessionId: string, eventType: EventType, path: string, sectionId?: string) {
  if (!isSupabaseConfigured) return;
  void insertRow('website_events', {
    company_id: companyId,
    session_id: sessionId,
    event_type: eventType,
    path: path.slice(0, 2048),
    section_id: sectionId ?? null,
    referrer: document.referrer.slice(0, 2048) || null,
  }, true).catch(() => {
    // Tracking must never interrupt navigation or the inquiry flow.
  });
}

export default function WebsiteTracking() {
  const pathname = usePathname();

  useEffect(() => {
    const queryCompanyId = new URLSearchParams(window.location.search).get('cid')?.trim().slice(0, 128);
    if (queryCompanyId) sessionStorage.setItem(TRACKING_COMPANY_KEY, queryCompanyId);
    const companyId = queryCompanyId || sessionStorage.getItem(TRACKING_COMPANY_KEY);
    if (!companyId) return;

    const sessionId = getOrCreateTrackingSessionId();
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
