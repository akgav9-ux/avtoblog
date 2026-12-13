-- АвтоБлог: схема редакционного блога и защищённой админ-панели.
-- Выполнить целиком в Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  category text not null default 'Статьи',
  cover_image_url text,
  content_md text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  vk_post_id bigint,
  vk_published_at timestamptz,
  vk_publish_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_publication_idx
  on public.articles (status, published_at desc);

alter table public.admin_users enable row level security;
alter table public.articles enable row level security;

drop policy if exists "Admins can read their own admin record" on public.admin_users;
create policy "Admins can read their own admin record"
  on public.admin_users for select to authenticated
  using (user_id = auth.uid());

drop policy if exists "Anyone can read published articles" on public.articles;
create policy "Anyone can read published articles"
  on public.articles for select to anon, authenticated
  using (status = 'published');

drop policy if exists "Admins can read all articles" on public.articles;
create policy "Admins can read all articles"
  on public.articles for select to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins can create articles" on public.articles;
create policy "Admins can create articles"
  on public.articles for insert to authenticated
  with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins can update articles" on public.articles;
create policy "Admins can update articles"
  on public.articles for update to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

drop policy if exists "Admins can delete articles" on public.articles;
create policy "Admins can delete articles"
  on public.articles for delete to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

grant select on public.articles to anon;
grant select, insert, update, delete on public.articles to authenticated;
grant select on public.admin_users to authenticated;

-- Публичное хранилище изображений для обложек статей.
insert into storage.buckets (id, name, public)
values ('article-images', 'article-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view article images" on storage.objects;
create policy "Public can view article images"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'article-images');

drop policy if exists "Admins can upload article images" on storage.objects;
create policy "Admins can upload article images"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'article-images'
    and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
  );

drop policy if exists "Admins can update article images" on storage.objects;
create policy "Admins can update article images"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'article-images'
    and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
  )
  with check (
    bucket_id = 'article-images'
    and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
  );

drop policy if exists "Admins can delete article images" on storage.objects;
create policy "Admins can delete article images"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'article-images'
    and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
  );
