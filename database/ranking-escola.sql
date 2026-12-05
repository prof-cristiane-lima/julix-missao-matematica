-- Execute no SQL Editor do projeto Supabase que já contém a tabela public.ranking.
-- As partidas antigas ficam com a escola nula e aparecem com um traço no ranking.
alter table public.ranking add column if not exists school text;

notify pgrst, 'reload schema';
