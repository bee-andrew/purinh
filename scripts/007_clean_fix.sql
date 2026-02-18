-- Add missing columns to videos
alter table public.videos add column if not exists slug text;
alter table public.videos add column if not exists thumbnail_url text;
alter table public.videos add column if not exists category_id uuid references public.categories(id) on delete set null;
alter table public.videos add column if not exists author_id uuid references public.profiles(id) on delete set null;
alter table public.videos add column if not exists status text default 'draft';
alter table public.videos add column if not exists updated_at timestamptz default now();

-- Populate slugs from youtube_id for any rows where slug is null
update public.videos set slug = youtube_id || '-' || substring(id::text, 1, 8) where slug is null;

-- Make slug not null
alter table public.videos alter column slug set not null;

-- Create unique index
create unique index if not exists videos_slug_unique on public.videos(slug);

-- Add description to categories
alter table public.categories add column if not exists description text;

-- Add status to articles (if not exists already)
alter table public.articles add column if not exists status text default 'draft';
update public.articles set status = 'published' where published = true and (status is null or status = 'draft');
update public.articles set status = 'draft' where (published = false or published is null) and status is null;

-- Add full_name and updated_at to profiles
alter table public.profiles add column if not exists full_name text;
alter table public.profiles add column if not exists updated_at timestamptz default now();

-- Fix RLS for articles (use status column)
drop policy if exists "articles_select_published" on public.articles;
create policy "articles_select_published" on public.articles
  for select using (status = 'published');

-- Update is_admin to use lowercase
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and (role = 'admin' or role = 'ADMIN')
  );
$$;

-- Update profile trigger
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', null),
    new.email,
    'admin'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();
