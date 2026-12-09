-- =====================================================================
-- Júlia Adventure - Missão Matemática | Ranking online (Supabase)
--
-- COMO USAR: no painel do Supabase abra "SQL Editor" > "New query",
-- cole TODO este arquivo e clique em "Run". Pode rodar mais de uma vez
-- sem problema (o script é idempotente).
-- =====================================================================

-- 1) Tabela do ranking --------------------------------------------------
create table if not exists public.ranking (
  id              bigint generated always as identity primary key,
  player_name     text        not null,
  school          text,
  score           integer     not null default 0,
  correct_answers integer     not null default 0,
  wrong_answers   integer     not null default 0,
  hints_used      integer     not null default 0,
  completed       boolean     not null default false,
  created_at      timestamptz not null default now()
);

-- Caso a tabela já existisse sem a coluna da escola.
alter table public.ranking add column if not exists school text;

-- 2) Regras de validação (barram dados absurdos enviados por fora do jogo)
alter table public.ranking drop constraint if exists ranking_dados_validos;
alter table public.ranking add constraint ranking_dados_validos check (
  char_length(btrim(player_name)) between 1 and 18
  and (school is null or char_length(school) <= 60)
  and score between 0 and 4000
  and correct_answers between 0 and 24
  and wrong_answers   between 0 and 24
  and hints_used      between 0 and 24
) not valid;  -- "not valid": não reprova linhas antigas, mas vale para todo envio novo

-- 3) Índice para o ranking carregar rápido ----------------------------
create index if not exists ranking_score_idx
  on public.ranking (score desc, created_at asc);

-- 4) Segurança (RLS): qualquer pessoa pode VER e ENVIAR resultados,
--    mas ninguém pode alterar nem apagar pela chave publicável.
alter table public.ranking enable row level security;

drop policy if exists "ranking_leitura_publica" on public.ranking;
create policy "ranking_leitura_publica"
  on public.ranking for select
  to anon, authenticated
  using (true);

drop policy if exists "ranking_envio_publico" on public.ranking;
create policy "ranking_envio_publico"
  on public.ranking for insert
  to anon, authenticated
  with check (true);

-- 5) Permissões da API --------------------------------------------------
revoke all on public.ranking from anon, authenticated;
grant select on public.ranking to anon, authenticated;
grant insert (player_name, school, score, correct_answers, wrong_answers, hints_used, completed)
  on public.ranking to anon, authenticated;

-- 6) Atualiza o cache da API do Supabase
notify pgrst, 'reload schema';

-- Para zerar o ranking depois da feira (rode no SQL Editor, não pelo jogo):
--   truncate table public.ranking restart identity;
