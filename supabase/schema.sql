-- 책갈피: 핵심 데이터 테이블 1개
-- Supabase 대시보드 > SQL Editor 에 붙여넣고 Run 하세요.

create table public.items (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title      text not null check (char_length(btrim(title)) between 1 and 100),
  author     text not null check (char_length(btrim(author)) between 1 and 60),
  status     text not null default 'reading' check (status in ('want', 'reading', 'done')),
  rating     smallint check (rating between 1 and 5),
  quote      text not null default '' check (char_length(quote) <= 300),
  content    text not null check (char_length(btrim(content)) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index items_user_id_idx on public.items (user_id);

-- 권한: 읽기는 누구나, 쓰기는 로그인한 본인의 기록만
alter table public.items enable row level security;

grant select on public.items to anon, authenticated;
grant insert, update, delete on public.items to authenticated;

create policy "누구나 조회" on public.items
  for select using (true);

create policy "본인 기록 등록" on public.items
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "본인 기록 수정" on public.items
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "본인 기록 삭제" on public.items
  for delete to authenticated using ((select auth.uid()) = user_id);
