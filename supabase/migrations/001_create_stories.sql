create table if not exists public.stories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null,
  state text not null,
  dream text not null check (
    dream in (
      'Civil Servant',
      'Engineer',
      'Doctor',
      'Scientist',
      'Teacher',
      'Artist',
      'Entrepreneur'
    )
  ),
  story text not null check (char_length(story) between 20 and 250),
  anonymous boolean not null default false,
  created_at timestamp with time zone not null default now()
);

create index if not exists stories_created_at_idx
  on public.stories (created_at desc);

create unique index if not exists stories_unique_identity_idx
  on public.stories (name, city, state, story);

alter table public.stories enable row level security;

create policy "Stories are publicly readable"
  on public.stories
  for select
  using (true);

create policy "Anyone can submit a story"
  on public.stories
  for insert
  with check (true);
