/**
 * Minimal write-only Supabase client. The site only inserts rows and uploads
 * decks, so plain fetch avoids shipping supabase-js to every visitor.
 * Access rules live in supabase/migrations.
 */
const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').replace(/\/+$/, '');
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

/** Visitors cannot read rows back, so ask for no response body. */
export const insertRow = (table: 'inquiries' | 'website_events', row: Record<string, unknown>, keepalive = false) =>
  fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(row),
    keepalive,
  });

export const uploadPitchDeck = (path: string, file: File, contentType: string) =>
  fetch(`${SUPABASE_URL}/storage/v1/object/pitch-decks/${path}`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, 'Content-Type': contentType },
    // Re-wrapped because browsers often leave File.type blank for Keynote files.
    body: new Blob([file], { type: contentType }),
  });
