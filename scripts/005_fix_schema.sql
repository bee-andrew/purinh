-- Fix schema to match application code

-- profiles: add full_name, updated_at; update role values
alter table public.profiles add column if not exists full_name text;
alter table public.profiles add column if not exists updated_at timestamptz default now();

-- Drop the check constraint on role, update to lowercase, re-add constraint
alter table public.profiles drop constraint if exists profiles_role_check;
update public.profiles set role = lower(role) where role in ('ADMIN', 'EDITOR');
alter table public.profiles add constraint profiles_role_check check (role in ('admin', 'editor', 'viewer'));
-- Set default role to 'viewer'
alter table public.profiles alter column role set default 'viewer';

-- articles: add status column, migrate from published boolean
alter table public.articles add column if not exists status text default 'draft' check (status in ('draft', 'published'));
update public.articles set status = 'published' where published = true;
update public.articles set status = 'draft' where published = false or published is null;

-- videos: add missing columns
alter table public.videos add column if not exists slug text;
alter table public.videos add column if not exists thumbnail_url text;
alter table public.videos add column if not exists category_id uuid references public.categories(id) on delete set null;
alter table public.videos add column if not exists author_id uuid references public.profiles(id) on delete set null;
alter table public.videos add column if not exists status text default 'draft' check (status in ('draft', 'published'));
alter table public.videos add column if not exists updated_at timestamptz default now();

-- Set unique constraint on videos slug (after populating)
update public.videos set slug = youtube_id where slug is null;
alter table public.videos alter column slug set not null;
create unique index if not exists videos_slug_unique on public.videos(slug);

-- categories: add description column
alter table public.categories add column if not exists description text;

-- Update RLS policies for articles to use status instead of published
drop policy if exists "articles_select_published" on public.articles;
create policy "articles_select_published" on public.articles
  for select using (status = 'published');

-- Update is_admin function to use lowercase role
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Update the profile creation trigger to use new columns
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
    'viewer'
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
