-- Create a PRIVATE Storage bucket named `order-documents` in Supabase first.
-- Store objects at: <organization-uuid>/<random-file-name>.
-- Members may read; managers, admins and owners may write; admins/owners may delete.

create policy "organisation managers can upload order documents"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'order-documents'
  and public.has_org_role(((storage.foldername(name))[1])::uuid, array['owner','admin','manager'])
);

create policy "organisation members can read order documents"
on storage.objects for select to authenticated
using (
  bucket_id = 'order-documents'
  and public.is_org_member(((storage.foldername(name))[1])::uuid)
);

create policy "organisation managers can update order documents"
on storage.objects for update to authenticated
using (
  bucket_id = 'order-documents'
  and public.has_org_role(((storage.foldername(name))[1])::uuid, array['owner','admin','manager'])
)
with check (
  bucket_id = 'order-documents'
  and public.has_org_role(((storage.foldername(name))[1])::uuid, array['owner','admin','manager'])
);

create policy "organisation admins can delete order documents"
on storage.objects for delete to authenticated
using (
  bucket_id = 'order-documents'
  and public.has_org_role(((storage.foldername(name))[1])::uuid, array['owner','admin'])
);
