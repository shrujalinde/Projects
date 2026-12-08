-- ORDERMIND initial schema. Apply to a new Supabase project.
-- Review and test policies with separate users before real customer data is stored.

create extension if not exists pgcrypto;

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (id)
);

create table if not exists public.organization_members (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','admin','manager','viewer')),
  created_at timestamptz not null default now(),
  unique (organization_id, user_id),
  unique (id, organization_id)
);

create or replace function public.is_org_member(target_org_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.organization_members m
    where m.organization_id = target_org_id and m.user_id = auth.uid()
  );
$$;


create or replace function public.has_org_role(target_org_id uuid, allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.organization_members m
    where m.organization_id = target_org_id
      and m.user_id = auth.uid()
      and m.role = any(allowed_roles)
  );
$$;

create or replace function public.add_org_creator_as_owner()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.created_by is not null then
    insert into public.organization_members (organization_id, user_id, role)
    values (new.id, new.created_by, 'owner')
    on conflict (organization_id, user_id) do nothing;
  end if;
  return new;
end;
$$;

drop trigger if exists organizations_add_creator on public.organizations;
create trigger organizations_add_creator
after insert on public.organizations
for each row execute function public.add_org_creator_as_owner();

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  email text,
  phone text,
  created_at timestamptz not null default now(),
  unique (id, organization_id)
);

create table if not exists public.suppliers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  contact_name text,
  email text,
  phone text,
  typical_lead_time_days integer check (typical_lead_time_days is null or typical_lead_time_days >= 0),
  created_at timestamptz not null default now(),
  unique (id, organization_id)
);

create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  material_code text not null,
  name text not null,
  unit text not null,
  created_at timestamptz not null default now(),
  unique (id, organization_id),
  unique (organization_id, material_code)
);

create table if not exists public.supplier_batches (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  supplier_id uuid not null,
  material_id uuid not null,
  batch_code text not null,
  total_quantity numeric(14,3) not null check (total_quantity >= 0),
  available_quantity numeric(14,3) not null check (available_quantity >= 0 and available_quantity <= total_quantity),
  expected_available_date date,
  quality_status text not null default 'pending' check (quality_status in ('pending','approved','rejected','on_hold')),
  created_at timestamptz not null default now(),
  unique (id, organization_id),
  unique (organization_id, batch_code),
  foreign key (supplier_id, organization_id) references public.suppliers(id, organization_id),
  foreign key (material_id, organization_id) references public.materials(id, organization_id)
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  customer_id uuid not null,
  order_number text not null,
  product_name text not null,
  quantity integer not null check (quantity > 0),
  unit_selling_price numeric(14,2) not null check (unit_selling_price >= 0),
  currency char(3) not null default 'INR',
  promised_delivery_date date not null,
  status text not null default 'draft' check (status in ('draft','confirmed','in_production','at_risk','completed','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, organization_id),
  unique (organization_id, order_number),
  foreign key (customer_id, organization_id) references public.customers(id, organization_id)
);

create table if not exists public.order_material_requirements (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  order_id uuid not null,
  material_id uuid not null,
  required_quantity numeric(14,3) not null check (required_quantity > 0),
  created_at timestamptz not null default now(),
  unique (id, organization_id),
  foreign key (order_id, organization_id) references public.orders(id, organization_id) on delete cascade,
  foreign key (material_id, organization_id) references public.materials(id, organization_id)
);

create table if not exists public.batch_allocations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  supplier_batch_id uuid not null,
  order_material_requirement_id uuid not null,
  allocated_quantity numeric(14,3) not null check (allocated_quantity > 0),
  created_at timestamptz not null default now(),
  unique (id, organization_id),
  foreign key (supplier_batch_id, organization_id) references public.supplier_batches(id, organization_id),
  foreign key (order_material_requirement_id, organization_id) references public.order_material_requirements(id, organization_id)
);

create table if not exists public.quality_checks (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  supplier_batch_id uuid not null,
  result text not null check (result in ('pending','passed','failed')),
  notes text,
  checked_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (supplier_batch_id, organization_id) references public.supplier_batches(id, organization_id)
);

create table if not exists public.disruptions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  supplier_batch_id uuid,
  disruption_type text not null check (disruption_type in ('supplier_delay','shortage','quality_rejection','cost_increase','other')),
  reason text not null,
  delay_days integer not null default 0 check (delay_days >= 0),
  status text not null default 'open' check (status in ('open','investigating','resolved','cancelled')),
  occurred_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (id, organization_id),
  foreign key (supplier_batch_id, organization_id) references public.supplier_batches(id, organization_id)
);

create table if not exists public.recovery_scenarios (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  disruption_id uuid not null,
  name text not null,
  assumptions jsonb not null default '[]'::jsonb,
  result_summary jsonb not null default '{}'::jsonb,
  status text not null default 'draft' check (status in ('draft','compared','selected','rejected')),
  created_at timestamptz not null default now(),
  foreign key (disruption_id, organization_id) references public.disruptions(id, organization_id) on delete cascade
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  storage_path text not null,
  file_name text not null,
  document_type text not null default 'other' check (document_type in ('purchase_order','supplier_invoice','supplier_email','quality_report','other')),
  extraction_status text not null default 'pending' check (extraction_status in ('pending','extracted','confirmed','rejected','failed')),
  extracted_data jsonb,
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (organization_id, storage_path)
);

-- RLS: authenticated users can access only records in organisations where they are members.
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;

create policy "members can read their organizations" on public.organizations
for select to authenticated using (public.is_org_member(id));
create policy "authenticated users can create organizations as owner" on public.organizations
for insert to authenticated with check (created_by = auth.uid());

create policy "members can read organization membership" on public.organization_members
for select to authenticated using (public.is_org_member(organization_id));

-- Tenant data: all members can read; managers/admins/owners can write;
-- only admins/owners can delete. Role rules are enforced in the database.
do $$
declare t text;
begin
  foreach t in array array[
    'customers','suppliers','materials','supplier_batches','orders',
    'order_material_requirements','batch_allocations','quality_checks',
    'disruptions','recovery_scenarios','documents'
  ] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy %I on public.%I for select to authenticated using (public.is_org_member(organization_id))', t || '_member_select', t);
    execute format('create policy %I on public.%I for insert to authenticated with check (public.has_org_role(organization_id, array[''owner'',''admin'',''manager'']))', t || '_manager_insert', t);
    execute format('create policy %I on public.%I for update to authenticated using (public.has_org_role(organization_id, array[''owner'',''admin'',''manager''])) with check (public.has_org_role(organization_id, array[''owner'',''admin'',''manager'']))', t || '_manager_update', t);
    execute format('create policy %I on public.%I for delete to authenticated using (public.has_org_role(organization_id, array[''owner'',''admin'']))', t || '_admin_delete', t);
  end loop;
end $$;

create index if not exists idx_orders_org_delivery on public.orders (organization_id, promised_delivery_date);
create index if not exists idx_batches_org_available on public.supplier_batches (organization_id, expected_available_date);
create index if not exists idx_allocations_batch on public.batch_allocations (organization_id, supplier_batch_id);
create index if not exists idx_requirements_order on public.order_material_requirements (organization_id, order_id);
create index if not exists idx_disruptions_org_status on public.disruptions (organization_id, status);
