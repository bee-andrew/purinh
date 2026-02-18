-- Pu Rinh - Row Level Security policies

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.articles enable row level security;
alter table public.videos enable row level security;

-- Helper function: check if user is admin
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'ADMIN'
  );
$$;

-- PROFILES policies
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles_select_admin" on public.profiles
  for select using (public.is_admin());

create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);

create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

-- CATEGORIES policies
create policy "categories_select_public" on public.categories
  for select using (true);

create policy "categories_insert_admin" on public.categories
  for insert with check (public.is_admin());

create policy "categories_update_admin" on public.categories
  for update using (public.is_admin());

create policy "categories_delete_admin" on public.categories
  for delete using (public.is_admin());

-- ARTICLES policies
create policy "articles_select_published" on public.articles
  for select using (published = true);

create policy "articles_select_admin" on public.articles
  for select using (public.is_admin());

create policy "articles_insert_admin" on public.articles
  for insert with check (public.is_admin());

create policy "articles_update_admin" on public.articles
  for update using (public.is_admin());

create policy "articles_delete_admin" on public.articles
  for delete using (public.is_admin());

-- VIDEOS policies
create policy "videos_select_public" on public.videos
  for select using (true);

create policy "videos_insert_admin" on public.videos
  for insert with check (public.is_admin());

create policy "videos_update_admin" on public.videos
  for update using (public.is_admin());

create policy "videos_delete_admin" on public.videos
  for delete using (public.is_admin());
