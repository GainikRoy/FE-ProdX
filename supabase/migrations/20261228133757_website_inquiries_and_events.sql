-- Website enquiries, activity events, and pitch deck uploads.
-- The site is static and writes with the public (publishable) key, so visitors
-- may only INSERT. Nobody can read, change, or delete rows with that key.

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  inquiry_type text not null check (inquiry_type in ('mvp', 'marketing')),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) <= 254 and email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  whatsapp text check (whatsapp ~ '^\+?[0-9\s()-]{7,20}$'),
  startup_name text check (char_length(startup_name) <= 150),
  stage text check (stage in ('idea', 'mvp', 'launched', 'scaling')),
  brand_link text check (char_length(brand_link) <= 150),
  main_goal text check (char_length(main_goal) <= 100),
  description text not null check (char_length(description) between 10 and 2000),
  service_interest text check (char_length(service_interest) <= 100),
  pitch_deck_path text check (pitch_deck_path ~ '^[0-9a-f-]{36}\.(pdf|ppt|pptx|key)$'),
  source text not null check (char_length(source) <= 100),
  lead_id text check (char_length(lead_id) <= 128),
  tracking_session_id uuid
);

create table public.website_events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  company_id text not null check (char_length(company_id) between 1 and 128),
  session_id uuid not null,
  event_type text not null check (event_type in ('page_view', 'section_view', 'form_page_view')),
  path text not null check (char_length(path) <= 2048),
  section_id text check (char_length(section_id) <= 128),
  referrer text check (char_length(referrer) <= 2048)
);

create index inquiries_created_at_idx on public.inquiries (created_at desc);
create index website_events_company_idx on public.website_events (company_id, created_at desc);
create index website_events_session_idx on public.website_events (session_id);

alter table public.inquiries enable row level security;
alter table public.website_events enable row level security;

-- Column-level grants keep id and created_at under the database's control.
revoke all on public.inquiries, public.website_events from anon, authenticated;
grant insert (
  inquiry_type, name, email, whatsapp, startup_name, stage, brand_link, main_goal,
  description, service_interest, pitch_deck_path, source, lead_id, tracking_session_id
) on public.inquiries to anon;
grant insert (company_id, session_id, event_type, path, section_id, referrer)
  on public.website_events to anon;
grant all on public.inquiries, public.website_events to service_role;

create policy "Visitors can submit enquiries"
  on public.inquiries for insert to anon with check (true);
create policy "Visitors can record activity"
  on public.website_events for insert to anon with check (true);

-- Private bucket: decks are opened from the dashboard or with a signed URL.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'pitch-decks', 'pitch-decks', false, 20971520,
  array[
    'application/pdf',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/x-iwork-keynote-sffkeynote'
  ]
);

create policy "Visitors can upload pitch decks"
  on storage.objects for insert to anon
  with check (
    bucket_id = 'pitch-decks'
    and name ~ '^[0-9a-f-]{36}\.(pdf|ppt|pptx|key)$'
  );
