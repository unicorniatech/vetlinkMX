create extension if not exists pgcrypto;

create type public.profile_role as enum ('pet_owner', 'clinic', 'veterinarian', 'admin');
create type public.verification_status as enum ('owner_declared', 'clinic_verified');
create type public.connection_status as enum ('pending', 'accepted', 'revoked');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.profile_role,
  full_name text,
  phone text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table public.pet_owner_profiles (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null unique references public.profiles(id) on delete cascade,
  full_name text,
  phone text,
  email text,
  address text,
  city text,
  state text,
  emergency_contact_name text,
  emergency_contact_phone text,
  preferred_clinic_id uuid,
  avatar_url text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.clinics (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  description text,
  phone text,
  email text,
  address text,
  city text,
  state text,
  logo_url text,
  opening_hours text,
  emergency_available boolean not null default false,
  public_directory_enabled boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.pet_owner_profiles
  add constraint pet_owner_profiles_preferred_clinic_fk foreign key (preferred_clinic_id) references public.clinics(id);

create table public.clinic_services (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id) on delete cascade,
  name text not null,
  description text,
  price_min numeric,
  price_max numeric,
  duration_minutes integer,
  active boolean not null default true
);

create table public.clinic_feedback (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now()
);

create table public.veterinarians (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  clinic_id uuid not null references public.clinics(id) on delete cascade,
  full_name text not null,
  license_number text,
  specialties text[],
  bio text,
  active boolean not null default true
);

create table public.pets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  species text not null,
  breed text,
  sex text,
  birthdate date,
  weight numeric,
  color text,
  microchip_id text,
  sterilized boolean not null default false,
  allergies text[],
  chronic_conditions text[],
  current_medications text[],
  diet text,
  behavior_notes text,
  emergency_notes text,
  primary_clinic_id uuid references public.clinics(id),
  created_at timestamptz not null default now()
);

create table public.pet_photos (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid not null references public.pets(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  image_url text not null,
  notes text,
  ai_report_id uuid,
  created_at timestamptz not null default now()
);

create table public.medical_records (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid not null references public.pets(id) on delete cascade,
  clinic_id uuid references public.clinics(id),
  veterinarian_id uuid references public.veterinarians(id),
  created_by uuid not null references public.profiles(id),
  record_type text not null,
  title text not null,
  description text,
  verification_status public.verification_status not null default 'owner_declared',
  record_date date not null default current_date,
  created_at timestamptz not null default now()
);

create table public.vaccines (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid not null references public.pets(id) on delete cascade,
  clinic_id uuid references public.clinics(id),
  vaccine_name text not null,
  species text not null,
  application_date date not null default current_date,
  next_due_date date,
  lot_number text,
  manufacturer text,
  route text,
  application_site text,
  notes text,
  verification_status public.verification_status not null default 'owner_declared',
  created_at timestamptz not null default now()
);

create table public.ai_reports (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid not null references public.pets(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  clinic_id uuid references public.clinics(id),
  image_url text,
  symptoms text[],
  report_json jsonb not null,
  urgency_level text not null,
  disclaimer text not null,
  reviewed_at timestamptz,
  reviewed_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

alter table public.pet_photos
  add constraint pet_photos_ai_report_fk foreign key (ai_report_id) references public.ai_reports(id) on delete set null;

create table public.petpass_shares (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid not null references public.pets(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  target_clinic_id uuid references public.clinics(id),
  share_token text not null unique,
  expires_at timestamptz not null,
  accepted_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.clinic_connections (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  clinic_id uuid not null references public.clinics(id) on delete cascade,
  pet_id uuid references public.pets(id) on delete cascade,
  status public.connection_status not null default 'pending',
  created_at timestamptz not null default now(),
  unique (owner_id, clinic_id, pet_id)
);

create table public.medical_files (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid not null references public.pets(id) on delete cascade,
  clinic_id uuid references public.clinics(id),
  uploaded_by uuid not null references public.profiles(id),
  bucket text not null,
  file_path text not null,
  file_type text,
  file_category text not null check (file_category in ('pet_photo', 'diagnostic_image', 'radiograph', 'lab_result', 'treatment_progress', 'prescription', 'other')),
  title text,
  notes text,
  verification_status text not null default 'owner_declared' check (verification_status in ('owner_declared', 'clinic_verified')),
  ai_report_id uuid references public.ai_reports(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.conversation_threads (
  id uuid primary key default gen_random_uuid(),
  pet_id uuid references public.pets(id) on delete set null,
  clinic_id uuid not null references public.clinics(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  veterinarian_id uuid references public.veterinarians(id) on delete set null,
  subject text,
  status text not null default 'open',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.conversation_threads(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  attachment_url text,
  attachment_type text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create or replace function public.is_clinic_member(clinic uuid)
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.clinics c where c.id = clinic and c.owner_id = auth.uid()
  ) or exists (
    select 1 from public.veterinarians v where v.clinic_id = clinic and v.profile_id = auth.uid() and v.active
  );
$$;

create or replace function public.can_access_pet(pet uuid)
returns boolean
language sql
security definer
stable
as $$
  select exists (select 1 from public.pets p where p.id = pet and p.owner_id = auth.uid())
  or exists (
    select 1
    from public.clinic_connections cc
    join public.clinics c on c.id = cc.clinic_id
    left join public.veterinarians v on v.clinic_id = cc.clinic_id
    where cc.pet_id = pet
      and cc.status = 'accepted'
      and (c.owner_id = auth.uid() or v.profile_id = auth.uid())
  );
$$;

alter table public.profiles enable row level security;
alter table public.clinics enable row level security;
alter table public.clinic_services enable row level security;
alter table public.clinic_feedback enable row level security;
alter table public.veterinarians enable row level security;
alter table public.pets enable row level security;
alter table public.pet_photos enable row level security;
alter table public.medical_records enable row level security;
alter table public.vaccines enable row level security;
alter table public.ai_reports enable row level security;
alter table public.petpass_shares enable row level security;
alter table public.clinic_connections enable row level security;
alter table public.pet_owner_profiles enable row level security;
alter table public.medical_files enable row level security;
alter table public.conversation_threads enable row level security;
alter table public.messages enable row level security;

create policy "profiles self read" on public.profiles for select using (id = auth.uid());
create policy "profiles self upsert" on public.profiles for insert with check (id = auth.uid());
create policy "profiles self update" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());

create policy "public clinic directory" on public.clinics for select using (public_directory_enabled = true or owner_id = auth.uid() or public.is_clinic_member(id));
create policy "clinic owners insert" on public.clinics for insert with check (owner_id = auth.uid());
create policy "clinic owners update" on public.clinics for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());

create policy "services visible with clinic" on public.clinic_services for select using (exists (select 1 from public.clinics c where c.id = clinic_id and c.public_directory_enabled));
create policy "clinic manages services" on public.clinic_services for all using (public.is_clinic_member(clinic_id)) with check (public.is_clinic_member(clinic_id));

create policy "feedback visible to clinic" on public.clinic_feedback for select using (owner_id = auth.uid() or public.is_clinic_member(clinic_id));
create policy "owners create feedback" on public.clinic_feedback for insert with check (owner_id = auth.uid());

create policy "vets visible to clinic" on public.veterinarians for select using (public.is_clinic_member(clinic_id));
create policy "clinic manages vets" on public.veterinarians for all using (public.is_clinic_member(clinic_id)) with check (public.is_clinic_member(clinic_id));

create policy "owners read own pets or accepted clinic" on public.pets for select using (owner_id = auth.uid() or public.can_access_pet(id));
create policy "owners insert pets" on public.pets for insert with check (owner_id = auth.uid());
create policy "owners update pets" on public.pets for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "owners delete pets" on public.pets for delete using (owner_id = auth.uid());

create policy "photos accessible by pet access" on public.pet_photos for select using (public.can_access_pet(pet_id));
create policy "owners manage photos" on public.pet_photos for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());

create policy "records accessible by pet access" on public.medical_records for select using (public.can_access_pet(pet_id));
create policy "owners manage owner declared records" on public.medical_records for all using (created_by = auth.uid() and verification_status = 'owner_declared') with check (created_by = auth.uid());
create policy "clinics manage clinic records" on public.medical_records for all using (clinic_id is not null and public.is_clinic_member(clinic_id)) with check (clinic_id is not null and public.is_clinic_member(clinic_id));

create policy "vaccines accessible by pet access" on public.vaccines for select using (public.can_access_pet(pet_id));
create policy "owners manage owner vaccines" on public.vaccines for all using (exists (select 1 from public.pets p where p.id = pet_id and p.owner_id = auth.uid()) and verification_status = 'owner_declared') with check (exists (select 1 from public.pets p where p.id = pet_id and p.owner_id = auth.uid()));
create policy "clinics manage clinic vaccines" on public.vaccines for all using (clinic_id is not null and public.is_clinic_member(clinic_id)) with check (clinic_id is not null and public.is_clinic_member(clinic_id));

create policy "ai reports accessible by pet access" on public.ai_reports for select using (owner_id = auth.uid() or public.can_access_pet(pet_id));
create policy "owners create ai reports" on public.ai_reports for insert with check (owner_id = auth.uid());
create policy "clinics review ai reports" on public.ai_reports for update using (clinic_id is not null and public.is_clinic_member(clinic_id));

create policy "owners manage petpass" on public.petpass_shares for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "clinics read targeted petpass" on public.petpass_shares for select using (target_clinic_id is null or public.is_clinic_member(target_clinic_id));

create policy "connections readable by participants" on public.clinic_connections for select using (owner_id = auth.uid() or public.is_clinic_member(clinic_id));
create policy "owners request connections" on public.clinic_connections for insert with check (owner_id = auth.uid());
create policy "clinics update connections" on public.clinic_connections for update using (public.is_clinic_member(clinic_id));

create policy "owners manage own owner profile" on public.pet_owner_profiles for all using (profile_id = auth.uid()) with check (profile_id = auth.uid());
create policy "connected clinics read owner profile" on public.pet_owner_profiles for select using (
  exists (
    select 1 from public.clinic_connections cc
    where cc.owner_id = pet_owner_profiles.profile_id
      and cc.status = 'accepted'
      and public.is_clinic_member(cc.clinic_id)
  )
);

create policy "medical files accessible by pet access" on public.medical_files for select using (public.can_access_pet(pet_id));
create policy "owners upload medical files" on public.medical_files for insert with check (uploaded_by = auth.uid() and exists (select 1 from public.pets p where p.id = pet_id and p.owner_id = auth.uid()));
create policy "owners update own owner-declared files" on public.medical_files for update using (uploaded_by = auth.uid() and verification_status = 'owner_declared');
create policy "clinics manage connected medical files" on public.medical_files for all using (clinic_id is not null and public.is_clinic_member(clinic_id)) with check (clinic_id is not null and public.is_clinic_member(clinic_id));

create policy "threads visible to participants" on public.conversation_threads for select using (owner_id = auth.uid() or public.is_clinic_member(clinic_id));
create policy "owners create connected threads" on public.conversation_threads for insert with check (
  owner_id = auth.uid()
  and exists (
    select 1 from public.clinic_connections cc
    where cc.owner_id = auth.uid()
      and cc.clinic_id = conversation_threads.clinic_id
      and cc.status = 'accepted'
      and (conversation_threads.pet_id is null or cc.pet_id is null or cc.pet_id = conversation_threads.pet_id)
  )
);
create policy "clinics create connected threads" on public.conversation_threads for insert with check (
  public.is_clinic_member(clinic_id)
  and exists (
    select 1 from public.clinic_connections cc
    where cc.owner_id = conversation_threads.owner_id
      and cc.clinic_id = conversation_threads.clinic_id
      and cc.status = 'accepted'
  )
);
create policy "participants update threads" on public.conversation_threads for update using (owner_id = auth.uid() or public.is_clinic_member(clinic_id));

create policy "messages visible to thread participants" on public.messages for select using (
  exists (
    select 1 from public.conversation_threads t
    where t.id = messages.thread_id
      and (t.owner_id = auth.uid() or public.is_clinic_member(t.clinic_id))
  )
);
create policy "messages inserted by thread participants" on public.messages for insert with check (
  sender_id = auth.uid()
  and exists (
    select 1 from public.conversation_threads t
    where t.id = messages.thread_id
      and (t.owner_id = auth.uid() or public.is_clinic_member(t.clinic_id))
  )
);
create policy "participants mark messages read" on public.messages for update using (
  exists (
    select 1 from public.conversation_threads t
    where t.id = messages.thread_id
      and (t.owner_id = auth.uid() or public.is_clinic_member(t.clinic_id))
  )
);

-- Storage buckets expected:
-- insert into storage.buckets (id, name, public) values
-- ('pet-photos', 'pet-photos', true),
-- ('clinic-logos', 'clinic-logos', true),
-- ('medical-files', 'medical-files', false),
-- ('diagnostic-images', 'diagnostic-images', false),
-- ('radiographs', 'radiographs', false),
-- ('lab-results', 'lab-results', false),
-- ('treatment-progress', 'treatment-progress', false),
-- ('owner-avatars', 'owner-avatars', true),
-- ('chat-attachments', 'chat-attachments', false);
