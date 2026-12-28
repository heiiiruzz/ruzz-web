insert into storage.buckets (id, name, public)
values ('media-library', 'media-library', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can upload media" on storage.objects;
create policy "Public can upload media"
on storage.objects
for insert
to anon
with check (
  bucket_id = 'media-library'
  and (storage.foldername(name))[1] = 'public'
);

drop policy if exists "Public can view media" on storage.objects;
create policy "Public can view media"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'media-library');
