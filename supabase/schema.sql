-- Run this in Supabase SQL Editor (Database > SQL Editor > New query).

create extension if not exists "uuid-ossp";

create table if not exists public.videos (
  id            uuid primary key default uuid_generate_v4(),
  user_id       uuid not null references auth.users(id) on delete cascade,
  title         text not null default '',
  channel       text not null default '',
  duration      text not null default '',
  youtube_url   text not null,
  thumbnail_url text,
  status        text not null default 'pending'
                check (status in ('pending', 'analyzing', 'ready', 'failed')),
  created_at    timestamptz not null default now()
);

create table if not exists public.moments (
  id                uuid primary key default uuid_generate_v4(),
  video_id          uuid not null references public.videos(id) on delete cascade,
  user_id           uuid not null references auth.users(id) on delete cascade,
  title             text not null,
  start             text not null,
  "end"             text not null,
  duration          text not null,
  viral_score       int not null check (viral_score between 0 and 100),
  reason            text not null,
  suggested_caption text not null,
  hashtags          text[] not null default '{}',
  platforms         text[] not null default '{}',
  transcript_excerpt text not null default '',
  created_at        timestamptz not null default now()
);

create table if not exists public.clips (
  id                uuid primary key default uuid_generate_v4(),
  video_id          uuid not null references public.videos(id) on delete cascade,
  moment_id         uuid not null references public.moments(id) on delete cascade,
  user_id           uuid not null references auth.users(id) on delete cascade,
  duration          text not null,
  format            text not null default 'MP4',
  quality           text not null default '720p compressed',
  subtitles_enabled boolean not null default true,
  status            text not null default 'queued'
                    check (status in ('queued','analyzing','ready','generated','failed')),
  expires_at        timestamptz,
  download_url      text,
  created_at        timestamptz not null default now()
);

alter table public.videos  enable row level security;
alter table public.moments enable row level security;
alter table public.clips   enable row level security;

drop policy if exists "users own videos"  on public.videos;
drop policy if exists "users own moments" on public.moments;
drop policy if exists "users own clips"   on public.clips;

create policy "users own videos" on public.videos
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "users own moments" on public.moments
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "users own clips" on public.clips
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- If you already ran an older schema, these migration snippets may be useful:
-- alter table public.videos add column if not exists status text not null default 'pending'
--   check (status in ('pending', 'analyzing', 'ready', 'failed'));
-- alter table public.videos alter column title set default '';
-- alter table public.videos alter column channel set default '';
-- alter table public.videos alter column duration set default '';
-- alter table public.moments add column if not exists hashtags text[] not null default '{}';
-- alter table public.moments add column if not exists transcript_excerpt text not null default '';
