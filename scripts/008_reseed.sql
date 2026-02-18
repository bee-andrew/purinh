-- Update existing seed data to use new schema columns

-- Update articles to have status = 'published'
update public.articles set status = 'published', published_at = coalesce(published_at, now()) where published = true;

-- Update videos to have status = 'published' and proper slugs
update public.videos set status = 'published', published_at = coalesce(published_at, now());
