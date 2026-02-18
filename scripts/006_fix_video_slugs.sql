-- Fix duplicate video slugs by appending row number
-- First, update any videos with duplicate slugs
with numbered as (
  select id, youtube_id, slug,
    row_number() over (partition by slug order by created_at) as rn
  from public.videos
  where slug is not null
)
update public.videos
set slug = numbered.slug || '-' || numbered.rn
from numbered
where public.videos.id = numbered.id and numbered.rn > 1;

-- Now make the slug NOT NULL (it was already set in previous migration)
-- And create the unique index
create unique index if not exists videos_slug_unique on public.videos(slug);
