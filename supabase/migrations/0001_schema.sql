-- ═══════════════════════════════════════════════════════════════════════════
--  NOUR – نور · schéma PostgreSQL / Supabase
--  À exécuter une fois dans Supabase : SQL Editor → coller → Run.
--  Principes :
--    • contenus religieux : lisibles par tous UNIQUEMENT s'ils sont « publiés » ;
--      écriture réservée aux administrateurs ; publication impossible sans vérifications
--    • données personnelles : chaque utilisateur ne voit et ne modifie que les siennes (RLS)
-- ═══════════════════════════════════════════════════════════════════════════

-- ───────────────────────── Profils & rôles ─────────────────────────
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  display_name text        not null default '',
  role         text        not null default 'user' check (role in ('user', 'admin')),
  settings     jsonb       not null default '{}'::jsonb,   -- préférences (rappels, thème, objectif…)
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- création automatique du profil à l'inscription
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- un utilisateur ne peut jamais s'attribuer le rôle admin
create or replace function public.protect_role()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.role is distinct from old.role and auth.uid() is not null and not public.is_admin() then
    raise exception 'Modification du rôle interdite';
  end if;
  return new;
end;
$$;
drop trigger if exists protect_role_trg on public.profiles;
create trigger protect_role_trg before update on public.profiles
  for each row execute function public.protect_role();

-- ───────────────────────── Contenus religieux ─────────────────────────
create table if not exists public.hadiths (
  id            text primary key check (id ~ '^[a-z0-9-]+$'),
  title         text   not null,
  themes        text[] not null default '{}',
  narrator      text   not null,
  intro         text   not null,
  arabic        text   not null,
  extract_ar    text   not null,
  translit      text   not null,
  french        text   not null,
  grade         text   not null check (grade in ('Sahih', 'Hassan', 'Da''if')),
  grade_note    text   not null default '',
  explanation   text   not null,            -- commentaire pédagogique (≠ parole du Prophète ﷺ)
  lesson        text   not null,
  example       text   not null,
  reflection    text   not null,
  quiz          jsonb  not null,            -- kit de questions (voir src/lib/types.ts : QuizBundle)
  status        text   not null default 'draft' check (status in ('draft', 'pending', 'published')),
  publish_date  date,                       -- date de publication programmée (facultative)
  checks        jsonb  not null default '{}'::jsonb,  -- {arabic, translation, reference, grade} cochés par le relecteur
  reviewed_by   uuid references auth.users(id),
  reviewed_at   timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table if not exists public.hadith_references (
  id         bigint generated always as identity primary key,
  hadith_id  text not null references public.hadiths(id) on delete cascade,
  position   int  not null default 0,
  collection text not null check (collection in (
    'Sahih Al-Bukhari', 'Sahih Muslim', 'Sunan Abu Dawud', 'Jami'' At-Tirmidhi', 'Sunan An-Nasa''i', 'Sunan Ibn Majah')),
  number     text not null check (length(trim(number)) > 0),
  note       text,
  unique (hadith_id, position)
);

-- questions rédigées à la main (remplacent la question générée à la même position)
create table if not exists public.questions (
  id        bigint generated always as identity primary key,
  hadith_id text not null references public.hadiths(id) on delete cascade,
  position  int  not null check (position between 1 and 15),
  kind      text not null,
  payload   jsonb not null,
  unique (hadith_id, position)
);

-- versets, invocations, bonnes actions, enseignements
create table if not exists public.daily_items (
  id         text primary key,
  kind       text not null check (kind in ('verse', 'dua', 'action', 'teaching')),
  title      text not null,
  arabic     text,
  french     text not null,
  source     text,
  note       text,
  status     text not null default 'draft' check (status in ('draft', 'pending', 'published')),
  created_at timestamptz not null default now()
);

-- Règle de sécurité religieuse : on ne peut pas publier sans relecture complète.
create or replace function public.enforce_publication()
returns trigger language plpgsql as $$
begin
  if new.status = 'published' then
    if coalesce((new.checks ->> 'arabic')::boolean, false) is not true
       or coalesce((new.checks ->> 'translation')::boolean, false) is not true
       or coalesce((new.checks ->> 'reference')::boolean, false) is not true
       or coalesce((new.checks ->> 'grade')::boolean, false) is not true then
      raise exception 'Publication refusée : les 4 vérifications (arabe, traduction, référence, degré) doivent être cochées.';
    end if;
    if new.reviewed_by is null then
      raise exception 'Publication refusée : relecteur manquant.';
    end if;
  end if;
  return new;
end;
$$;
drop trigger if exists enforce_publication_trg on public.hadiths;
create trigger enforce_publication_trg before insert or update on public.hadiths
  for each row execute function public.enforce_publication();

-- ───────────────────────── Données personnelles ─────────────────────────
-- Progression par hadith (niveau de maîtrise, prochaine révision…)
create table if not exists public.user_hadiths (
  user_id       uuid not null references auth.users(id) on delete cascade,
  hadith_id     text not null,                    -- pas de FK : l'historique survit à un retrait de contenu
  discovered_at date not null,
  learned       boolean not null default false,   -- « Je l'ai appris »
  stage         int  not null default 0,          -- étape de la répétition espacée
  mastery       text not null default 'learn' check (mastery in ('learn', 'progress', 'memorized')),
  next_review   date not null,
  last_review   date,
  attempts      jsonb not null default '[]'::jsonb,  -- passages du quiz quotidien [{date, correct, total}]
  updated_at    timestamptz not null default now(),
  primary key (user_id, hadith_id)
);
create index if not exists user_hadiths_due_idx on public.user_hadiths (user_id, next_review);

create table if not exists public.review_logs (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  hadith_id   text not null,
  reviewed_on date not null,
  reviewed_at timestamptz not null,
  mode        text not null check (mode in ('read', 'cloze', 'quiz', 'recite', 'quick')),
  quality     text not null check (quality in ('again', 'hard', 'good', 'easy')),
  score       real,
  unique (user_id, hadith_id, reviewed_at)
);

create table if not exists public.quiz_results (
  id        uuid primary key,                       -- généré côté client (idempotence)
  user_id   uuid not null references auth.users(id) on delete cascade,
  taken_on  date not null,
  taken_at  timestamptz not null,
  kind      text not null check (kind in ('daily', 'game', 'review')),
  game      text,
  hadith_id text,
  correct   int not null check (correct >= 0),
  total     int not null check (total > 0),
  skills    jsonb
);
create index if not exists quiz_results_user_idx on public.quiz_results (user_id, taken_on);

create table if not exists public.quiz_answers (
  id          bigint generated always as identity primary key,
  result_id   uuid not null references public.quiz_results(id) on delete cascade,
  user_id     uuid not null references auth.users(id) on delete cascade,
  question_id text not null,
  skill       text not null,
  correct     boolean not null
);
create index if not exists quiz_answers_result_idx on public.quiz_answers (result_id);

create table if not exists public.favorites (
  user_id    uuid not null references auth.users(id) on delete cascade,
  item_type  text not null check (item_type in ('hadith', 'verse', 'dua', 'teaching')),
  item_id    text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, item_type, item_id)
);

-- Activité quotidienne : sert au compteur de jours consécutifs
create table if not exists public.daily_activity (
  user_id uuid not null references auth.users(id) on delete cascade,
  day     date not null,
  count   int  not null default 0,
  primary key (user_id, day)
);

-- Abonnements Web Push (l'ENVOI nécessite un serveur : voir README)
create table if not exists public.push_subscriptions (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users(id) on delete cascade,
  endpoint      text not null unique,
  p256dh        text,
  auth          text,
  reminder_time text not null default '08:00',
  timezone      text,
  created_at    timestamptz not null default now()
);

-- Journal des notifications (rempli par le serveur d'envoi)
create table if not exists public.notifications (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users(id) on delete cascade,
  kind          text not null check (kind in ('daily', 'review', 'encouragement')),
  title         text not null,
  body          text not null,
  scheduled_for timestamptz,
  sent_at       timestamptz,
  read_at       timestamptz
);

-- Statistiques agrégées (vue : respecte la RLS de l'appelant)
create or replace view public.user_stats with (security_invoker = true) as
select
  p.id as user_id,
  (select count(*) from public.user_hadiths h where h.user_id = p.id)                         as discovered,
  (select count(*) from public.user_hadiths h where h.user_id = p.id and h.mastery = 'memorized') as memorized,
  (select count(*) from public.user_hadiths h where h.user_id = p.id and h.next_review <= current_date) as due,
  (select coalesce(sum(total), 0)   from public.quiz_results r where r.user_id = p.id)         as questions,
  (select coalesce(sum(correct), 0) from public.quiz_results r where r.user_id = p.id)         as correct
from public.profiles p;

-- ═══════════════════════ Row Level Security ═══════════════════════
alter table public.profiles           enable row level security;
alter table public.hadiths            enable row level security;
alter table public.hadith_references  enable row level security;
alter table public.questions          enable row level security;
alter table public.daily_items        enable row level security;
alter table public.user_hadiths       enable row level security;
alter table public.review_logs        enable row level security;
alter table public.quiz_results       enable row level security;
alter table public.quiz_answers       enable row level security;
alter table public.favorites          enable row level security;
alter table public.daily_activity     enable row level security;
alter table public.push_subscriptions enable row level security;
alter table public.notifications      enable row level security;

-- profils : le sien uniquement (l'admin lit tout)
drop policy if exists profiles_select on public.profiles;
drop policy if exists profiles_insert on public.profiles;
drop policy if exists profiles_update on public.profiles;
create policy profiles_select on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy profiles_insert on public.profiles for insert with check (id = auth.uid());
create policy profiles_update on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());

-- contenus : publiés pour tous, tout pour les admins
drop policy if exists hadiths_read on public.hadiths;
drop policy if exists hadiths_admin on public.hadiths;
create policy hadiths_read on public.hadiths for select
  using ((status = 'published' and (publish_date is null or publish_date <= current_date)) or public.is_admin());
create policy hadiths_admin on public.hadiths for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists refs_read on public.hadith_references;
drop policy if exists refs_admin on public.hadith_references;
create policy refs_read on public.hadith_references for select
  using (exists (select 1 from public.hadiths h where h.id = hadith_id));   -- hérite de la visibilité du hadith
create policy refs_admin on public.hadith_references for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists questions_read on public.questions;
drop policy if exists questions_admin on public.questions;
create policy questions_read on public.questions for select
  using (exists (select 1 from public.hadiths h where h.id = hadith_id));
create policy questions_admin on public.questions for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists daily_read on public.daily_items;
drop policy if exists daily_admin on public.daily_items;
create policy daily_read on public.daily_items for select using (status = 'published' or public.is_admin());
create policy daily_admin on public.daily_items for all using (public.is_admin()) with check (public.is_admin());

-- données personnelles : propriétaire uniquement
do $$
declare t text;
begin
  foreach t in array array['user_hadiths', 'review_logs', 'quiz_results', 'quiz_answers', 'favorites', 'daily_activity', 'push_subscriptions']
  loop
    execute format('drop policy if exists %I on public.%I', t || '_owner', t);
    execute format('create policy %I on public.%I for all using (user_id = auth.uid()) with check (user_id = auth.uid())', t || '_owner', t);
  end loop;
end $$;

-- notifications : lecture et marquage « lu » par le propriétaire ; création par le serveur (service role)
drop policy if exists notifications_select on public.notifications;
drop policy if exists notifications_update on public.notifications;
create policy notifications_select on public.notifications for select using (user_id = auth.uid());
create policy notifications_update on public.notifications for update using (user_id = auth.uid()) with check (user_id = auth.uid());

-- privilèges : rien pour les visiteurs anonymes sur les données personnelles
revoke all on public.profiles, public.user_hadiths, public.review_logs, public.quiz_results, public.quiz_answers,
  public.favorites, public.daily_activity, public.push_subscriptions, public.notifications, public.user_stats from anon;
grant select on public.hadiths, public.hadith_references, public.questions, public.daily_items to anon, authenticated;
grant select, insert, update, delete on public.hadiths, public.hadith_references, public.questions, public.daily_items to authenticated;

grant select, insert, update, delete on public.profiles, public.user_hadiths, public.review_logs, public.quiz_results,
  public.quiz_answers, public.favorites, public.daily_activity, public.push_subscriptions to authenticated;
grant select, update on public.notifications to authenticated;
grant select on public.user_stats to authenticated;
grant usage, select on all sequences in schema public to authenticated;
