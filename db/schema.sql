-- ─────────────────────────────────────────────────────────────────────────────
-- PTB Visual Learning Platform — Supabase / PostgreSQL Schema
-- Class 9 Chemistry MVP, designed to scale to all subjects/classes.
--
-- Design principle: every topic on the website is rendered from data in
-- `topics`. Animations are NOT hardcoded per topic — each topic references
-- one row in `animation_templates` (the catalogue of reusable visual
-- templates) and stores its own `template_params` JSONB. Adding a new topic
-- is a single INSERT; no code changes are required as long as the chosen
-- template already exists.
--
-- The `animation_templates` rows are seeded by the application (see
-- src/components/animation/templates.js) so the database knows which
-- template ids the frontend can render. The frontend is the rendering
-- engine; the database is the catalogue.
-- ─────────────────────────────────────────────────────────────────────────────

-- ── EXTENSIONS ───────────────────────────────────────────────────────────────
create extension if not exists "pgcrypto";   -- gen_random_uuid()


-- ── USERS ────────────────────────────────────────────────────────────────────
create table if not exists public.users (
  id           uuid primary key references auth.users(id) on delete cascade,
  email        text not null unique,
  full_name    text,
  role         text not null default 'student' check (role in ('student','admin','editor')),
  avatar_url   text,
  class_level  integer check (class_level between 9 and 12),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);


-- ── SUBJECTS ─────────────────────────────────────────────────────────────────
create table if not exists public.subjects (
  id           text primary key,                         -- e.g. 'chemistry-9'
  name         text not null,                            -- 'Chemistry'
  name_ur      text,
  class_level  integer not null check (class_level between 9 and 12),
  icon         text,                                     -- emoji or icon ref
  color_hex    text default '#2E86AB',
  bg_hex       text,
  description  text,
  is_active    boolean not null default true,
  order_index  integer not null default 0,
  created_at   timestamptz not null default now()
);


-- ── CHAPTERS ─────────────────────────────────────────────────────────────────
create table if not exists public.chapters (
  id            text primary key,                        -- e.g. 'chem9-ch2'
  subject_id    text not null references public.subjects(id) on delete cascade,
  title         text not null,
  title_ur      text,
  description   text,
  order_index   integer not null default 0,
  is_active     boolean not null default true,
  created_at    timestamptz not null default now()
);
create index if not exists idx_chapters_subject on public.chapters(subject_id);


-- ── ANIMATION TEMPLATES (catalogue) ──────────────────────────────────────────
-- Each row describes one reusable animation template that the frontend
-- registry can render. `params_schema` documents which keys the template
-- accepts (used by the admin form to render the right inputs).
create table if not exists public.animation_templates (
  id             text primary key,                       -- e.g. 'gas-law'
  subject        text not null,                          -- 'chemistry' | 'physics' | ...
  label          text not null,
  description    text,
  params_schema  jsonb not null default '{}',            -- { law: {type:'enum', values:[...]}, ... }
  defaults       jsonb not null default '{}',            -- fallback params if topic provides none
  is_active      boolean not null default true,
  created_at     timestamptz not null default now()
);
create index if not exists idx_templates_subject on public.animation_templates(subject);


-- ── TOPICS ───────────────────────────────────────────────────────────────────
-- The heart of the system. Animations are *referenced* via template_id +
-- template_params. No hardcoded animation logic per topic anywhere.
create table if not exists public.topics (
  id               text primary key,                     -- e.g. 'c9-2-1'
  chapter_id       text not null references public.chapters(id) on delete cascade,
  title            text not null,
  title_ur         text,
  explanation      text not null,
  explanation_ur   text,
  formula_raw      text,
  formula_symbols  jsonb default '[]',                   -- [[symbol, definition], ...]
  example          text,
  key_points       jsonb default '[]',                   -- ['point 1', 'point 2', ...]

  -- Animation binding (nullable — not every topic has an animation)
  template_id      text references public.animation_templates(id) on delete set null,
  template_params  jsonb not null default '{}',

  is_premium       boolean not null default false,
  thumbnail_url    text,
  duration_secs    integer default 60,
  order_index      integer not null default 0,
  is_active        boolean not null default true,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index if not exists idx_topics_chapter   on public.topics(chapter_id);
create index if not exists idx_topics_template  on public.topics(template_id);


-- ── SUBSCRIPTIONS ────────────────────────────────────────────────────────────
create table if not exists public.subscriptions (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references public.users(id) on delete cascade,
  plan_type       text not null default 'free' check (plan_type in ('free','monthly','yearly')),
  status          text not null default 'active' check (status in ('active','expired','cancelled')),
  starts_at       timestamptz not null default now(),
  expires_at      timestamptz,
  payment_method  text,
  amount_pkr      integer,
  created_at      timestamptz not null default now()
);
create index if not exists idx_subs_user on public.subscriptions(user_id);


-- ── USER PROGRESS ────────────────────────────────────────────────────────────
create table if not exists public.user_progress (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.users(id) on delete cascade,
  topic_id       text not null references public.topics(id) on delete cascade,
  watched        boolean not null default false,
  read           boolean not null default false,
  watch_count    integer not null default 0,
  completed_at   timestamptz,
  created_at     timestamptz not null default now(),
  unique(user_id, topic_id)
);
create index if not exists idx_progress_user on public.user_progress(user_id);


-- ── ANALYTICS EVENTS ─────────────────────────────────────────────────────────
create table if not exists public.analytics_events (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references public.users(id) on delete set null,
  topic_id    text references public.topics(id) on delete set null,
  event_type  text not null,                            -- topic_opened, animation_started, ...
  metadata    jsonb not null default '{}',
  session_id  text,
  created_at  timestamptz not null default now()
);
create index if not exists idx_analytics_user on public.analytics_events(user_id);
create index if not exists idx_analytics_date on public.analytics_events(created_at desc);


-- ── ROW-LEVEL SECURITY ───────────────────────────────────────────────────────
-- Re-runnable: every policy is dropped before being recreated, so this whole
-- file can be applied repeatedly without `policy already exists` errors.

alter table public.users             enable row level security;
alter table public.user_progress     enable row level security;
alter table public.subscriptions     enable row level security;
alter table public.analytics_events  enable row level security;
alter table public.subjects          enable row level security;
alter table public.chapters          enable row level security;
alter table public.topics            enable row level security;
alter table public.animation_templates enable row level security;

-- Students may only read/write their own user row, progress, and subs.
drop policy if exists student_own_user      on public.users;
create policy student_own_user on public.users
  for all using (auth.uid() = id);

drop policy if exists student_own_progress  on public.user_progress;
create policy student_own_progress on public.user_progress
  for all using (auth.uid() = user_id);

drop policy if exists student_own_subs      on public.subscriptions;
create policy student_own_subs on public.subscriptions
  for select using (auth.uid() = user_id);

-- Content tables are world-readable while active. Writes go through admin
-- service role (bypasses RLS) or a future server-only edge function.
drop policy if exists subjects_public       on public.subjects;
create policy subjects_public on public.subjects
  for select using (is_active = true);

drop policy if exists chapters_public       on public.chapters;
create policy chapters_public on public.chapters
  for select using (is_active = true);

drop policy if exists templates_public      on public.animation_templates;
create policy templates_public on public.animation_templates
  for select using (is_active = true);

drop policy if exists topics_public         on public.topics;
create policy topics_public on public.topics
  for select using (is_active = true);


-- ── HELPER VIEW: full topic payload for the frontend ─────────────────────────
-- Lets the frontend fetch a topic + its template metadata in one round-trip.
create or replace view public.topic_full as
  select
    t.*,
    c.title       as chapter_title,
    c.subject_id  as subject_id,
    s.name        as subject_name,
    tpl.label     as template_label,
    tpl.subject   as template_subject,
    tpl.defaults  as template_defaults
  from public.topics t
  join public.chapters c        on c.id = t.chapter_id
  join public.subjects s        on s.id = c.subject_id
  left join public.animation_templates tpl on tpl.id = t.template_id;
