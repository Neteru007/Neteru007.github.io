begin;

create schema theurgy_badges;
revoke all on schema theurgy_badges from public;

create table theurgy_badges.demonology_foundations (
  badge_id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  badge_name text not null check (char_length(badge_name) between 1 and 60),
  score integer not null check (score between 8 and 10),
  issued_at timestamptz not null default now()
);

alter table theurgy_badges.demonology_foundations enable row level security;
revoke all on theurgy_badges.demonology_foundations from public, anon, authenticated;

create function theurgy_badges.submit_demonology_v1(answers integer[], display_name text)
returns table (badge_id uuid, badge_name text, score integer, issued_at timestamptz)
language plpgsql security definer set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  name_to_issue text := btrim(display_name);
  -- Order matches the v1 questions in the Angular assessment.
  correct_answers constant integer[] := array[1, 3, 0, 2, 1, 3, 0, 2, 0, 3];
  correct_count integer;
begin
  if caller is null then
    raise exception 'Sign in to submit' using errcode = '42501';
  end if;
  if answers is null or array_ndims(answers) is distinct from 1
    or cardinality(answers) <> 10 or array_lower(answers, 1) <> 1
    or exists (select 1 from unnest(answers) as a(choice) where choice is null or choice not between 0 and 3)
    or name_to_issue is null or char_length(name_to_issue) not between 1 and 60
    or name_to_issue ~ '[[:cntrl:]]'
  then
    raise exception 'Invalid assessment submission' using errcode = '22023';
  end if;

  select count(*) into correct_count
  from unnest(answers, correct_answers) as a(choice, expected)
  where choice = expected;

  if correct_count >= 8 then
    insert into theurgy_badges.demonology_foundations (user_id, badge_name, score)
    values (caller, name_to_issue, correct_count)
    on conflict (user_id) do nothing;
  end if;

  return query select b.badge_id, b.badge_name, b.score, b.issued_at
  from theurgy_badges.demonology_foundations b where b.user_id = caller;

  if not found then
    return query select null::uuid, null::text, correct_count, null::timestamptz;
  end if;
end;
$$;

create function theurgy_badges.my_demonology_badge()
returns table (badge_id uuid, badge_name text, score integer, issued_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select b.badge_id, b.badge_name, b.score, b.issued_at
  from theurgy_badges.demonology_foundations b where b.user_id = (select auth.uid());
$$;

create function theurgy_badges.verify_demonology_badge(id uuid)
returns table (badge_id uuid, badge_name text, score integer, issued_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select b.badge_id, b.badge_name, b.score, b.issued_at
  from theurgy_badges.demonology_foundations b where b.badge_id = id;
$$;

create function public.submit_demonology_v1(answers integer[], display_name text)
returns table (badge_id uuid, badge_name text, score integer, issued_at timestamptz)
language sql security invoker set search_path = ''
as $$
  select * from theurgy_badges.submit_demonology_v1(answers, display_name);
$$;

create function public.my_demonology_badge()
returns table (badge_id uuid, badge_name text, score integer, issued_at timestamptz)
language sql stable security invoker set search_path = ''
as $$
  select * from theurgy_badges.my_demonology_badge();
$$;

create function public.verify_demonology_badge(id uuid)
returns table (badge_id uuid, badge_name text, score integer, issued_at timestamptz)
language sql stable security invoker set search_path = ''
as $$
  select * from theurgy_badges.verify_demonology_badge(id);
$$;

revoke execute on all functions in schema theurgy_badges from public, anon, authenticated;
revoke execute on function public.submit_demonology_v1(integer[], text),
  public.my_demonology_badge(), public.verify_demonology_badge(uuid) from public, anon, authenticated;

grant usage on schema theurgy_badges to anon, authenticated;
grant execute on function theurgy_badges.submit_demonology_v1(integer[], text),
  theurgy_badges.my_demonology_badge(), public.submit_demonology_v1(integer[], text),
  public.my_demonology_badge() to authenticated;
grant execute on function theurgy_badges.verify_demonology_badge(uuid),
  public.verify_demonology_badge(uuid) to anon, authenticated;

commit;
