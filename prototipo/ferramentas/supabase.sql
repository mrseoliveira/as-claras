-- Às Claras: tabela de eventos para o Supabase.
-- Correr uma vez no SQL Editor do projeto (região UE, ex.: Frankfurt).
-- Com a chave pública só se pode INSERIR. Ler, alterar e apagar só no painel do Supabase
-- ou com a chave de serviço, que nunca vai para o código do jogo.

create table if not exists public.eventos (
  id          bigint generated always as identity primary key,
  recebido_em timestamptz not null default now(),
  sessao      uuid        not null,                 -- aleatória, nova em cada visita
  codigo      text        check (char_length(codigo) <= 40),   -- código anónimo escolhido pela pessoa (opcional)
  versao      text        check (char_length(versao) <= 60),
  cenario     text        check (char_length(cenario) <= 20),
  partida     int,                                  -- n.º da partida nesta sessão
  ordem       int         not null,                 -- ordem do evento dentro da sessão
  tipo        text        not null check (char_length(tipo) <= 30),
  momento     timestamptz not null,                 -- hora do navegador
  dados       jsonb       not null default '{}'::jsonb check (pg_column_size(dados) < 16000)
);

create index if not exists eventos_sessao_ordem on public.eventos (sessao, ordem);
create index if not exists eventos_tipo on public.eventos (tipo);

alter table public.eventos enable row level security;

-- Só inserir, para quem usa a chave pública.
drop policy if exists "inserir anonimo" on public.eventos;
create policy "inserir anonimo" on public.eventos
  for insert to anon
  with check (true);

-- Nos projetos novos as tabelas podem não vir com permissões para anon.
grant insert on public.eventos to anon;

-- Sem políticas de select, update ou delete: com a chave pública ninguém lê nem apaga.
revoke select, update, delete on public.eventos from anon, authenticated;

-- Para analisar (no SQL Editor): uma linha por resposta, com o que foi (postura), o que a pessoa achou (achou) e a latência.
-- As colunas mudaram a 15 dez 2026 (versão com rondas): apagar a vista antiga antes de a criar outra vez.
-- achou vem do evento «autoavaliacao» da mesma partida, e fica vazio se a pessoa saiu antes de verificar.
drop view if exists public.escolhas;
create view public.escolhas with (security_invoker = true) as
select o.sessao, o.codigo, o.versao, o.cenario, o.partida, o.ordem, o.momento,
       (o.dados->>'ronda')::int as ronda,
       o.dados->>'no'       as no,
       o.dados->>'atitude'  as atitude_outro,
       o.dados->>'texto'    as texto,
       o.dados->>'postura'  as postura,
       a.dados->'respostas'->((o.dados->>'ronda')::int)->>'achou' as achou,
       (o.dados->>'ms')::int as ms
from public.eventos o
left join public.eventos a
  on a.tipo = 'autoavaliacao' and a.sessao = o.sessao and a.partida = o.partida
where o.tipo = 'opcao';
revoke all on public.escolhas from anon, authenticated;
