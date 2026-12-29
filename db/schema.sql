-- =====================================================================
-- 라운드 (ROUND) — Supabase schema
-- 인공지능기반창업 로테이션 소개팅 서비스 백엔드
--
-- 구성
--   1. round_sessions            행사 세션 / 라운드 / 타이머 / 결과 공개 상태 (Realtime)
--   2. round_applications        참가 신청 (연락처는 공개 뷰에서 제외)
--   3. round_notes               라운드별 개인 메모 (작성자 전용)
--   4. round_selections          최종 선택 (쌍방 매칭은 서버 RPC로만 계산)
--   5. round_safety_reports      현장 불편 신고 (익명 insert만 허용, 호스트가 대시보드에서 열람)
--   6. RPC 함수들                 SECURITY DEFINER — 최소 권한만 노출
--
-- ※ 이 파일에는 비밀키(service_role / secret key)가 없습니다.
--   앱에는 publishable(anon) 키만 사용합니다.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- 1. round_sessions
-- ---------------------------------------------------------------------
create table if not exists public.round_sessions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  event_id text,
  title text,
  current_round int not null default 1 check (current_round between 1 and 12),
  timer_duration_sec int not null default 720 check (timer_duration_sec between 30 and 3600),
  timer_remaining_sec int not null default 720 check (timer_remaining_sec between 0 and 3600),
  timer_running boolean not null default false,
  timer_started_at timestamptz,
  matching_published boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.round_sessions enable row level security;

drop policy if exists round_sessions_public_read on public.round_sessions;
create policy round_sessions_public_read
  on public.round_sessions for select
  to anon, authenticated
  using (true);

grant select on public.round_sessions to anon, authenticated;

-- Realtime publication (이미 들어가 있으면 건너뜀)
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'round_sessions'
  ) then
    alter publication supabase_realtime add table public.round_sessions;
  end if;
end $$;

-- ---------------------------------------------------------------------
-- 2. round_applications
--    연락처(contact)·안심채널(safe_channel)·회피 회사(avoid_companies)는
--    공개 뷰(round_applications_public)에 포함하지 않는다.
-- ---------------------------------------------------------------------
create table if not exists public.round_applications (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  client_key text not null,
  code text,
  name text not null,
  gender text check (gender in ('M', 'F')),
  birth_year int,
  job text,
  area text,
  mbti text,
  height text,
  interests text[] not null default '{}',
  intro text,
  first_question text,
  rsvp text not null default '미응답' check (rsvp in ('미응답', '확정', '불참')),
  auth_identity boolean not null default false,
  auth_job_method text not null default 'none',
  auth_job_verified boolean not null default false,
  single_confirmed boolean not null default false,
  avoid_enabled boolean not null default false,
  avoid_companies text[] not null default '{}',
  contact text,
  safe_channel text,
  status text not null default '대기' check (status in ('대기', '승인', '취소')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (session_id, client_key)
);

alter table public.round_applications enable row level security;
revoke all on public.round_applications from anon, authenticated;

-- 공개 카드 뷰 — 원본 연락처/안심채널/회피 정보 제외
create or replace view public.round_applications_public as
select
  id, session_id, client_key, code, name, gender, birth_year, job, area, mbti, height,
  interests, intro, first_question, rsvp, auth_identity, auth_job_verified, status,
  created_at, updated_at
from public.round_applications;

revoke all on public.round_applications_public from anon, authenticated;
grant select on public.round_applications_public to anon, authenticated;

-- ---------------------------------------------------------------------
-- 3. round_notes — 작성자(author_key)만 읽고 쓰는 비공개 메모
-- ---------------------------------------------------------------------
create table if not exists public.round_notes (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  author_key text not null,
  target_key text not null,
  rating int not null default 0 check (rating between 0 and 5),
  tags text[] not null default '{}',
  clue text not null default '',
  memo text not null default '',
  updated_at timestamptz not null default now(),
  unique (session_id, author_key, target_key)
);

alter table public.round_notes enable row level security;
revoke all on public.round_notes from anon, authenticated;

-- ---------------------------------------------------------------------
-- 4. round_selections — 최종 선택 (테이블 직접 접근 불가, RPC 전용)
-- ---------------------------------------------------------------------
create table if not exists public.round_selections (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  picker_key text not null,
  picker_code text,
  picker_name text,
  target_key text not null,
  target_code text,
  target_name text,
  rank int not null check (rank between 1 and 2),
  exchange_mode text not null default 'safe' check (exchange_mode in ('safe', 'direct')),
  message text not null default '',
  picker_contact text,
  picker_safe_channel text,
  submitted_at timestamptz not null default now(),
  check (picker_key <> target_key),
  unique (session_id, picker_key, rank),
  unique (session_id, picker_key, target_key)
);

alter table public.round_selections enable row level security;
revoke all on public.round_selections from anon, authenticated;

-- ---------------------------------------------------------------------
-- 5. round_safety_reports — 익명 insert 허용, anon 열람 불가
-- ---------------------------------------------------------------------
create table if not exists public.round_safety_reports (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  reporter_key text,
  target_code text,
  target_name text,
  reason text not null,
  detail text,
  created_at timestamptz not null default now()
);

alter table public.round_safety_reports enable row level security;
revoke all on public.round_safety_reports from anon, authenticated;
grant insert on public.round_safety_reports to anon, authenticated;

drop policy if exists round_safety_reports_anon_insert on public.round_safety_reports;
create policy round_safety_reports_anon_insert
  on public.round_safety_reports for insert
  to anon, authenticated
  with check (true);

-- =====================================================================
-- RPC 함수 (SECURITY DEFINER, search_path 고정)
-- =====================================================================

-- 호스트: 라운드 / 타이머 / 결과 공개 상태 저장
create or replace function public.host_update_session(
  p_slug text,
  p_current_round int default null,
  p_timer_duration_sec int default null,
  p_timer_remaining_sec int default null,
  p_timer_running boolean default null,
  p_matching_published boolean default null
) returns public.round_sessions
language plpgsql
security definer
set search_path = public
as $$
declare
  r public.round_sessions;
  v_running boolean;
begin
  select coalesce(p_timer_running, timer_running) into v_running
  from public.round_sessions where slug = p_slug;
  if not found then raise exception 'session not found: %', p_slug; end if;

  update public.round_sessions s
  set
    current_round = case when p_current_round is null then s.current_round
                         else least(12, greatest(1, p_current_round)) end,
    timer_duration_sec = case when p_timer_duration_sec is null then s.timer_duration_sec
                              else least(3600, greatest(30, p_timer_duration_sec)) end,
    timer_remaining_sec = case when p_timer_remaining_sec is null then s.timer_remaining_sec
                               else least(3600, greatest(0, p_timer_remaining_sec)) end,
    timer_running = coalesce(p_timer_running, s.timer_running),
    timer_started_at = case when v_running then now() else null end,
    matching_published = coalesce(p_matching_published, s.matching_published),
    updated_at = now()
  where s.slug = p_slug
  returning * into r;

  return r;
end; $$;

-- 참가 신청 저장(업서트). 이미 있으면 공개 프로필만 갱신하고 rsvp/status는 유지.
create or replace function public.submit_round_application(
  p_session_id text,
  p_client_key text,
  p_payload jsonb
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.round_applications;
begin
  if coalesce(trim(p_client_key), '') = '' then raise exception 'client_key is required'; end if;
  if coalesce(trim(coalesce(p_payload->>'name', '')), '') = '' then raise exception 'name is required'; end if;

  insert into public.round_applications (
    session_id, client_key, code, name, gender, birth_year, job, area, mbti, height,
    interests, intro, first_question, rsvp,
    auth_identity, auth_job_method, auth_job_verified, single_confirmed,
    avoid_enabled, avoid_companies, contact, safe_channel, status
  ) values (
    p_session_id, p_client_key,
    p_payload->>'code',
    p_payload->>'name',
    nullif(p_payload->>'gender', ''),
    nullif(p_payload->>'birth_year', '')::int,
    p_payload->>'job',
    p_payload->>'area',
    p_payload->>'mbti',
    p_payload->>'height',
    array(select jsonb_array_elements_text(coalesce(p_payload->'interests', '[]'::jsonb))),
    p_payload->>'intro',
    p_payload->>'first_question',
    coalesce(nullif(p_payload->>'rsvp', ''), '미응답'),
    coalesce((p_payload->>'auth_identity')::boolean, false),
    coalesce(nullif(p_payload->>'auth_job_method', ''), 'none'),
    coalesce((p_payload->>'auth_job_verified')::boolean, false),
    coalesce((p_payload->>'single_confirmed')::boolean, false),
    coalesce((p_payload->>'avoid_enabled')::boolean, false),
    array(select jsonb_array_elements_text(coalesce(p_payload->'avoid_companies', '[]'::jsonb))),
    p_payload->>'contact',
    p_payload->>'safe_channel',
    coalesce(nullif(p_payload->>'status', ''), '대기')
  )
  on conflict (session_id, client_key) do update
  set
    code = excluded.code,
    name = excluded.name,
    gender = excluded.gender,
    birth_year = excluded.birth_year,
    job = excluded.job,
    area = excluded.area,
    mbti = excluded.mbti,
    height = excluded.height,
    interests = excluded.interests,
    intro = excluded.intro,
    first_question = excluded.first_question,
    auth_identity = excluded.auth_identity,
    auth_job_method = excluded.auth_job_method,
    auth_job_verified = excluded.auth_job_verified,
    single_confirmed = excluded.single_confirmed,
    avoid_enabled = excluded.avoid_enabled,
    avoid_companies = excluded.avoid_companies,
    contact = coalesce(excluded.contact, public.round_applications.contact),
    safe_channel = coalesce(excluded.safe_channel, public.round_applications.safe_channel),
    updated_at = now()
  returning * into v_row;

  return jsonb_build_object(
    'ok', true, 'id', v_row.id, 'client_key', v_row.client_key,
    'code', v_row.code, 'status', v_row.status, 'rsvp', v_row.rsvp
  );
end; $$;

-- 참석 확정 / 불참 의사 전달
create or replace function public.update_round_rsvp(
  p_session_id text,
  p_client_key text,
  p_rsvp text
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.round_applications;
begin
  if p_rsvp not in ('확정', '불참', '미응답') then
    raise exception 'invalid rsvp: %', p_rsvp;
  end if;
  update public.round_applications
     set rsvp = p_rsvp, updated_at = now()
   where session_id = p_session_id and client_key = p_client_key
   returning * into v_row;
  if v_row.id is null then
    return jsonb_build_object('ok', false, 'reason', 'application not found');
  end if;
  return jsonb_build_object('ok', true, 'rsvp', v_row.rsvp);
end; $$;

-- 호스트: 신청 상태 변경 (승인 / 취소 / 대기)
create or replace function public.host_set_application_status(
  p_session_id text,
  p_client_key text,
  p_status text
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.round_applications;
begin
  if p_status not in ('대기', '승인', '취소') then
    raise exception 'invalid status: %', p_status;
  end if;
  update public.round_applications
     set status = p_status, updated_at = now()
   where session_id = p_session_id and client_key = p_client_key
   returning * into v_row;
  if v_row.id is null then
    return jsonb_build_object('ok', false, 'reason', 'application not found');
  end if;
  return jsonb_build_object('ok', true, 'status', v_row.status);
end; $$;

-- 라운드 메모 저장 (작성자별 비공개)
create or replace function public.save_round_note(
  p_session_id text,
  p_author_key text,
  p_target_key text,
  p_rating int default 0,
  p_tags text[] default '{}',
  p_clue text default '',
  p_memo text default ''
) returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.round_notes (session_id, author_key, target_key, rating, tags, clue, memo, updated_at)
  values (
    p_session_id, p_author_key, p_target_key,
    least(5, greatest(0, coalesce(p_rating, 0))),
    coalesce(p_tags, '{}'),
    coalesce(p_clue, ''),
    coalesce(p_memo, ''),
    now()
  )
  on conflict (session_id, author_key, target_key) do update
  set rating = excluded.rating,
      tags = excluded.tags,
      clue = excluded.clue,
      memo = excluded.memo,
      updated_at = now();
end; $$;

-- 내 메모만 불러오기
create or replace function public.get_my_round_notes(
  p_session_id text,
  p_author_key text
) returns table (
  target_key text,
  rating int,
  tags text[],
  clue text,
  memo text,
  updated_at timestamptz
)
language sql
security definer
set search_path = public
as $$
  select n.target_key, n.rating, n.tags, n.clue, n.memo, n.updated_at
  from public.round_notes n
  where n.session_id = p_session_id
    and n.author_key = p_author_key
  order by n.target_key;
$$;

-- 최종 선택 제출 (1~2명). 같은 참가자의 기존 선택은 원자적으로 교체.
create or replace function public.submit_round_selections(
  p_session_id text,
  p_picker_key text,
  p_picks jsonb,
  p_exchange_mode text default 'safe',
  p_message text default '',
  p_contact text default null,
  p_safe_channel text default null,
  p_picker_code text default null,
  p_picker_name text default null
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_item jsonb;
  v_rank int := 0;
  v_target text;
  v_seen text[] := '{}';
  v_mode text;
begin
  if jsonb_typeof(p_picks) is distinct from 'array' then
    raise exception 'picks must be a JSON array';
  end if;
  if jsonb_array_length(p_picks) < 1 or jsonb_array_length(p_picks) > 2 then
    raise exception 'must select between 1 and 2 people';
  end if;

  v_mode := case when p_exchange_mode = 'direct' then 'direct' else 'safe' end;

  delete from public.round_selections
   where session_id = p_session_id and picker_key = p_picker_key;

  for v_item in select * from jsonb_array_elements(p_picks) loop
    v_rank := v_rank + 1;
    v_target := coalesce(v_item->>'target_key', v_item #>> '{}');
    if v_target is null or v_target = '' then
      raise exception 'target_key is required';
    end if;
    if v_target = p_picker_key then
      raise exception 'cannot select yourself';
    end if;
    if v_target = any(v_seen) then
      raise exception 'duplicate target: %', v_target;
    end if;
    v_seen := array_append(v_seen, v_target);

    insert into public.round_selections (
      session_id, picker_key, picker_code, picker_name,
      target_key, target_code, target_name,
      rank, exchange_mode, message, picker_contact, picker_safe_channel, submitted_at
    ) values (
      p_session_id, p_picker_key, p_picker_code, p_picker_name,
      v_target, v_item->>'target_code', v_item->>'target_name',
      v_rank, v_mode, coalesce(p_message, ''), p_contact, p_safe_channel, now()
    );
  end loop;

  return jsonb_build_object('ok', true, 'submitted', jsonb_array_length(p_picks));
end; $$;

-- 쌍방 매칭 결과 — 결과 공개 상태이고 서로를 선택한 경우에만 반환
create or replace function public.get_my_mutual_matches(
  p_session_id text,
  p_user_key text
) returns table (
  target_key text,
  target_code text,
  target_name text,
  my_rank int,
  their_rank int,
  exchange_mode text,
  share_via text,
  contact text,
  safe_channel text,
  their_message text
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_published boolean;
begin
  select s.matching_published into v_published
    from public.round_sessions s
   where s.slug = p_session_id;

  if v_published is not true then
    return;
  end if;

  return query
  select
    mine.target_key,
    coalesce(mine.target_code, theirs.picker_code),
    coalesce(mine.target_name, theirs.picker_name),
    mine.rank,
    theirs.rank,
    mine.exchange_mode,
    case when mine.exchange_mode = 'direct' then 'direct' else 'safe' end,
    case when mine.exchange_mode = 'direct' then theirs.picker_contact else null end,
    case when mine.exchange_mode = 'direct' then null else theirs.picker_safe_channel end,
    theirs.message
  from public.round_selections mine
  join public.round_selections theirs
    on theirs.session_id = mine.session_id
   and theirs.picker_key = mine.target_key
   and theirs.target_key = mine.picker_key
  where mine.session_id = p_session_id
    and mine.picker_key = p_user_key
  order by mine.rank;
end; $$;

-- 세션 요약 집계 (개별 선택 내용은 노출하지 않음)
create or replace function public.get_session_summary(
  p_session_id text
) returns table (
  slug text,
  title text,
  current_round int,
  timer_duration_sec int,
  timer_remaining_sec int,
  timer_running boolean,
  timer_started_at timestamptz,
  matching_published boolean,
  updated_at timestamptz,
  total_participants int,
  voted_count int,
  mutual_couple_count int,
  safety_report_count int
)
language plpgsql
security definer
set search_path = public
as $$
begin
  return query
  select
    s.slug,
    s.title,
    s.current_round,
    s.timer_duration_sec,
    s.timer_remaining_sec,
    s.timer_running,
    s.timer_started_at,
    s.matching_published,
    s.updated_at,
    (
      select count(distinct k)::int
      from (
        select x.picker_key as k from public.round_selections x where x.session_id = s.slug
        union
        select y.target_key from public.round_selections y where y.session_id = s.slug
      ) keys
    ),
    (select count(distinct z.picker_key)::int from public.round_selections z where z.session_id = s.slug),
    (
      select (count(*) / 2)::int
      from public.round_selections a
      join public.round_selections b
        on b.session_id = a.session_id
       and b.picker_key = a.target_key
       and b.target_key = a.picker_key
      where a.session_id = s.slug
    ),
    (select count(*)::int from public.round_safety_reports r where r.session_id = s.slug)
  from public.round_sessions s
  where s.slug = p_session_id;
end; $$;

-- ---------------------------------------------------------------------
-- 실행 권한 (anon = 브라우저 publishable 키 클라이언트)
-- ---------------------------------------------------------------------
grant execute on function public.host_update_session(text, int, int, int, boolean, boolean) to anon, authenticated;
grant execute on function public.submit_round_application(text, text, jsonb) to anon, authenticated;
grant execute on function public.update_round_rsvp(text, text, text) to anon, authenticated;
grant execute on function public.host_set_application_status(text, text, text) to anon, authenticated;
grant execute on function public.save_round_note(text, text, text, int, text[], text, text) to anon, authenticated;
grant execute on function public.get_my_round_notes(text, text) to anon, authenticated;
grant execute on function public.submit_round_selections(text, text, jsonb, text, text, text, text, text, text) to anon, authenticated;
grant execute on function public.get_my_mutual_matches(text, text) to anon, authenticated;
grant execute on function public.get_session_summary(text) to anon, authenticated;

-- =====================================================================
-- 시드 데이터 — 기본 세션(seongsu-sat) + 데모 상대방 선택
-- =====================================================================
insert into public.round_sessions (
  slug, event_id, title, current_round, timer_duration_sec, timer_remaining_sec, timer_running, matching_published
) values (
  'seongsu-sat', 'seongsu-sat', '성수 저녁 6:6 로테이션', 1, 720, 720, false, true
)
on conflict (slug) do nothing;

-- 데모 참가자(F-01, F-02, F-05)가 현재 사용자(남3 민준)를 선택해 둔 상태
insert into public.round_selections (
  session_id, picker_key, picker_code, picker_name,
  target_key, target_code, target_name,
  rank, exchange_mode, message, picker_contact, picker_safe_channel
) values
  ('seongsu-sat', 'F-01', '#1', '서연', 'M-03', '남3', '민준', 1, 'safe',
   '전시 이야기 너무 즐거웠어요! 주말에 성수 카페 같이 가요.', '010-2910-4412', 'open.kakao.com/o/round-safe-f01'),
  ('seongsu-sat', 'F-02', '#2', '지우', 'M-03', '남3', '민준', 2, 'safe',
   '차분하게 잘 들어주셔서 편안했어요. 다음에도 이야기 나눠요!', '010-8832-1904', 'open.kakao.com/o/round-safe-f02'),
  ('seongsu-sat', 'F-05', '#5', '민서', 'M-03', '남3', '민준', 1, 'safe',
   '대화하는 내내 웃어서 시간 가는 줄 몰랐어요.', '010-7259-5501', 'open.kakao.com/o/round-safe-f05')
on conflict (session_id, picker_key, target_key) do nothing;
