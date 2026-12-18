-- Masjid blog schema. Run this in the Supabase SQL editor, then run supabase/seed.sql.
-- Admin access is not a table. After you create a user in Authentication, set
-- raw_app_meta_data.role to "admin" for that user. Do not store the role in user_metadata.

create extension if not exists pg_trgm;

create table public.authors (
  id bigint generated always as identity primary key,
  name text not null,
  slug text not null unique,
  role text not null,
  bio text not null default '',
  avatar_url text,
  created_at timestamptz not null default now()
);

create table public.topics (
  id bigint generated always as identity primary key,
  author_id bigint not null references public.authors (id) on delete cascade,
  title text not null,
  slug text not null,
  description text not null default '',
  created_at timestamptz not null default now(),
  unique (author_id, slug)
);

create table public.blogs (
  id bigint generated always as identity primary key,
  topic_id bigint not null references public.topics (id) on delete cascade,
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null default '',
  cover_url text,
  category_label text not null default 'Article',
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table public.site_settings (
  id smallint primary key default 1,
  hero_eyebrow text not null default 'LATEST UPDATES',
  hero_title text not null default 'Knowledge. Faith. Community.',
  hero_subtitle text not null default 'Latest Islamic articles, announcements and community news.',
  hero_image_url text,
  updated_at timestamptz not null default now(),
  constraint site_settings_singleton check (id = 1)
);

create index blogs_topic_id_idx on public.blogs (topic_id);
create index blogs_published_at_idx on public.blogs (published_at desc);
create index authors_name_trgm_idx on public.authors using gin (name gin_trgm_ops);
create index topics_title_trgm_idx on public.topics using gin (title gin_trgm_ops);
create index blogs_title_trgm_idx on public.blogs using gin (title gin_trgm_ops);

alter table public.authors enable row level security;
alter table public.topics enable row level security;
alter table public.blogs enable row level security;
alter table public.site_settings enable row level security;

grant select on public.authors, public.topics, public.blogs, public.site_settings to anon, authenticated;
grant select, insert, update, delete on public.authors, public.topics, public.blogs, public.site_settings to service_role;
grant usage, select on all sequences in schema public to service_role;

create policy "Public read authors"
  on public.authors for select
  to anon, authenticated
  using (true);

create policy "Public read topics"
  on public.topics for select
  to anon, authenticated
  using (true);

create policy "Public read blogs"
  on public.blogs for select
  to anon, authenticated
  using (true);

create policy "Public read settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

insert into public.site_settings (id, hero_eyebrow, hero_title, hero_subtitle)
values (
  1,
  'LATEST UPDATES',
  'Knowledge. Faith. Community.',
  'Latest Islamic articles, announcements and community news.'
);

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "Public read media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'media');
