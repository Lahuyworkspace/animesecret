-- Create a table for user favorites
create table public.favorites (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  anime_id integer not null,
  title text not null,
  image_url text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id, anime_id)
);

-- Set up Row Level Security (RLS)
alter table public.favorites enable row level security;

create policy "Users can insert their own favorites."
  on favorites for insert
  with check ( auth.uid() = user_id );

create policy "Users can view their own favorites."
  on favorites for select
  using ( auth.uid() = user_id );

create policy "Users can delete their own favorites."
  on favorites for delete
  using ( auth.uid() = user_id );

-- Create a table for watch history
create table public.watch_history (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  anime_id integer not null,
  title text not null,
  image_url text not null,
  episode integer not null default 1,
  progress_seconds integer default 0,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id, anime_id)
);

alter table public.watch_history enable row level security;

create policy "Users can insert their own watch history."
  on watch_history for insert
  with check ( auth.uid() = user_id );

create policy "Users can update their own watch history."
  on watch_history for update
  using ( auth.uid() = user_id );

create policy "Users can view their own watch history."
  on watch_history for select
  using ( auth.uid() = user_id );
