-- Only the replay verifier may read identifiers or write scores.
create table public.tinycade_bam_scores (
  id bigint generated always as identity primary key,
  player text not null check (player ~ '^[a-f0-9]{64}$'),
  receipt text not null unique check (receipt ~ '^[a-f0-9]{32}$'),
  nickname text not null check (char_length(nickname) between 1 and 16),
  points integer not null check (points >= 0),
  stage smallint not null check (stage between 1 and 100),
  played_at timestamptz not null default now()
);
alter table public.tinycade_bam_scores enable row level security;
revoke all on public.tinycade_bam_scores from public,anon,authenticated,service_role;
grant select,insert on public.tinycade_bam_scores to service_role;
create index tinycade_bam_order on public.tinycade_bam_scores(points desc,stage desc,id);
create index tinycade_bam_best on public.tinycade_bam_scores(player,points desc,stage desc,id);

create function public.tinycade_bam_board(p_player text,p_run jsonb default null)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  saved public.tinycade_bam_scores;
  board jsonb;
begin
  if p_run is not null then
    perform pg_advisory_xact_lock(hashtextextended(p_player, 0));
    select * into saved from public.tinycade_bam_scores where receipt=p_run->>'token';
    if found then
      if saved.player <> p_player or saved.nickname <> p_run->>'name'
         or saved.points <> (p_run->>'score')::int or saved.stage <> (p_run->>'round')::int then
        raise exception 'Invalid receipt';
      end if;
    else
      if exists(select from public.tinycade_bam_scores where player=p_player
                and played_at > now()-interval '5 seconds') then
        raise exception 'Wait before posting';
      end if;
      insert into public.tinycade_bam_scores(player,receipt,nickname,points,stage)
      values(p_player,p_run->>'token',p_run->>'name',(p_run->>'score')::int,(p_run->>'round')::int)
      returning * into saved;
    end if;
  end if;
  -- Use one snapshot for the public top ten, the best run and the just-saved rank.
  with leaders as (
    select id,nickname,points,stage,played_at,row_number() over(order by points desc,stage desc,id) as rank
    from public.tinycade_bam_scores order by points desc,stage desc,id limit 10
  ), best as (
    select * from public.tinycade_bam_scores where player=p_player
    order by points desc,stage desc,id limit 1
  ), personal as (
    select b.nickname as name,b.points as score,b.stage as round,b.played_at as "createdAt",
      (select count(*)+1 from public.tinycade_bam_scores s
       where (s.points,s.stage,-s.id) > (b.points,b.stage,-b.id)) as rank from best b
  )
  select jsonb_build_object(
    'entries',coalesce((select jsonb_agg(jsonb_build_object('name',nickname,'score',points,
      'round',stage,'createdAt',played_at,'rank',rank) order by rank) from leaders),'[]'::jsonb),
    'personalBest',(select to_jsonb(p) from personal p),
    'rank',case when saved.id is not null then
      (select count(*)+1 from public.tinycade_bam_scores s
       where (s.points,s.stage,-s.id) > (saved.points,saved.stage,-saved.id)) end
  ) into board;
  return board;
end $$;
revoke all on function public.tinycade_bam_board(text,jsonb) from public,anon,authenticated;
grant execute on function public.tinycade_bam_board(text,jsonb) to service_role;
