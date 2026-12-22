-- ============================================================================
-- BANCO DO SITE EBM · login + acesso ao app EBM Gastos
-- ----------------------------------------------------------------------------
-- Como usar: no Supabase, abra "SQL Editor", cole este arquivo inteiro e clique
-- em "Run". Pode rodar de novo sem problema (ele não apaga ninguém).
--
-- Depois, para virar ADMIN, rode (trocando pelo seu e-mail de login):
--   update public.perfis set admin = true where email = 'seu-email@exemplo.com';
-- ============================================================================

-- Dias de teste grátis para quem se cadastra
create or replace function public.dias_teste() returns int
language sql immutable as $$ select 14 $$;

-- ---------------------------------------------------------------------------
-- Perfis: 1 linha por pessoa cadastrada
-- plano: teste (dentro dos 14 dias) | pago (Pix confirmado, para sempre)
--        cortesia (acesso grátis dado por você) | bloqueado
-- ---------------------------------------------------------------------------
create table if not exists public.perfis (
  id             uuid primary key references auth.users on delete cascade,
  email          text not null,
  nome           text,
  criado_em      timestamptz not null default now(),
  teste_ate      timestamptz not null default now() + make_interval(days => public.dias_teste()),
  plano          text not null default 'teste' check (plano in ('teste', 'pago', 'cortesia', 'bloqueado')),
  pago_em        timestamptz,
  pix_avisado_em timestamptz,
  obs            text,
  admin          boolean not null default false
);
create index if not exists perfis_email_idx on public.perfis (lower(email));

-- E-mails que já ganharam cortesia antes de criar a conta
create table if not exists public.cortesias (
  email     text primary key,
  obs       text,
  criado_em timestamptz not null default now()
);

-- Histórico do admin: quem mudou o acesso de quem, e quando
create table if not exists public.registro_admin (
  id     bigint generated always as identity primary key,
  quando timestamptz not null default now(),
  admin  uuid,
  acao   text not null,
  alvo   text not null
);
alter table public.registro_admin enable row level security; -- sem regra de leitura: só dá pra ver no painel do Supabase
revoke all on public.registro_admin from anon, authenticated;

-- Segurança: cada pessoa só LÊ o próprio perfil e não altera nada direto.
-- Toda mudança passa pelas funções abaixo, que conferem quem está pedindo.
alter table public.perfis enable row level security;
alter table public.cortesias enable row level security;
revoke all on public.perfis, public.cortesias from anon, authenticated;
grant select on public.perfis to authenticated; -- e a regra abaixo limita ao próprio perfil
drop policy if exists "ler o proprio perfil" on public.perfis;
create policy "ler o proprio perfil" on public.perfis for select using (auth.uid() = id);

-- ---------------------------------------------------------------------------
-- Cadastro: cria o perfil sozinho quando alguém cria a conta
-- ---------------------------------------------------------------------------
create or replace function public.novo_usuario() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  tem_cortesia boolean;
begin
  select exists (select 1 from cortesias c where lower(c.email) = lower(new.email)) into tem_cortesia;
  insert into perfis (id, email, nome, plano, obs)
  values (
    new.id,
    new.email,
    nullif(trim(new.raw_user_meta_data ->> 'nome'), ''),
    case when tem_cortesia then 'cortesia' else 'teste' end,
    case when tem_cortesia then (select c.obs from cortesias c where lower(c.email) = lower(new.email)) end
  )
  on conflict (id) do nothing;
  if tem_cortesia then
    delete from cortesias c where lower(c.email) = lower(new.email);
  end if;
  return new;
end $$;

drop trigger if exists ao_criar_usuario on auth.users;
create trigger ao_criar_usuario after insert on auth.users
  for each row execute function public.novo_usuario();

-- ---------------------------------------------------------------------------
-- Funções que a própria pessoa usa
-- ---------------------------------------------------------------------------

-- Situação de quem está logado (o "tem acesso?" é calculado aqui, no servidor)
create or replace function public.meu_acesso()
returns table (
  email text, nome text, plano text, teste_ate timestamptz, pago_em timestamptz,
  pix_avisado_em timestamptz, admin boolean, acesso boolean, agora timestamptz
)
language sql stable security definer set search_path = public, pg_temp as $$
  select p.email, p.nome, p.plano, p.teste_ate, p.pago_em, p.pix_avisado_em, p.admin,
         (p.plano in ('pago', 'cortesia') or (p.plano = 'teste' and p.teste_ate > now())) as acesso,
         now() as agora
  from perfis p where p.id = auth.uid();
$$;

-- "Já paguei": marca que a pessoa avisou do Pix (aparece em destaque no admin)
create or replace function public.avisar_pix() returns void
language sql volatile security definer set search_path = public, pg_temp as $$
  update perfis set pix_avisado_em = now()
  where id = auth.uid() and (pix_avisado_em is null or pix_avisado_em < now() - interval '1 minute');
$$;

-- Trocar o próprio nome
create or replace function public.mudar_nome(novo text) returns void
language sql volatile security definer set search_path = public, pg_temp as $$
  update perfis set nome = nullif(trim(left(novo, 80)), '') where id = auth.uid();
$$;

-- ---------------------------------------------------------------------------
-- Funções do ADMIN (todas conferem se quem chama é admin)
-- ---------------------------------------------------------------------------
create or replace function public.eh_admin() returns boolean
language sql stable security definer set search_path = public, pg_temp as $$
  select coalesce((select admin from perfis where id = auth.uid()), false);
$$;

create or replace function public.admin_listar(busca text default '')
returns table (
  id uuid, email text, nome text, criado_em timestamptz, teste_ate timestamptz, plano text,
  pago_em timestamptz, pix_avisado_em timestamptz, obs text, admin boolean, acesso boolean
)
language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  if not eh_admin() then raise exception 'Só o admin pode fazer isso'; end if;
  return query
    select p.id, p.email, p.nome, p.criado_em, p.teste_ate, p.plano, p.pago_em, p.pix_avisado_em, p.obs, p.admin,
           (p.plano in ('pago', 'cortesia') or (p.plano = 'teste' and p.teste_ate > now()))
    from perfis p
    where coalesce(busca, '') = ''
       or p.email ilike '%' || busca || '%'
       or coalesce(p.nome, '') ilike '%' || busca || '%'
    order by (p.pix_avisado_em is not null and p.plano not in ('pago', 'cortesia')) desc, p.criado_em desc
    limit 500;
end $$;

-- Mudar o plano: 'pago' (confirmou o Pix), 'cortesia', 'teste' ou 'bloqueado'
create or replace function public.admin_definir_plano(usuario uuid, novo_plano text, nota text default null)
returns void
language plpgsql volatile security definer set search_path = public, pg_temp as $$
begin
  if not eh_admin() then raise exception 'Só o admin pode fazer isso'; end if;
  if novo_plano not in ('teste', 'pago', 'cortesia', 'bloqueado') then raise exception 'Plano inválido'; end if;
  update perfis set
    plano = novo_plano,
    pago_em = case when novo_plano = 'pago' then coalesce(pago_em, now()) else pago_em end,
    obs = coalesce(left(nota, 200), obs)
  where id = usuario;
  insert into registro_admin (admin, acao, alvo) values (auth.uid(), 'plano: ' || novo_plano, usuario::text);
end $$;

-- Dar mais dias de teste (volta o plano para 'teste')
create or replace function public.admin_estender_teste(usuario uuid, dias int)
returns void
language plpgsql volatile security definer set search_path = public, pg_temp as $$
begin
  if not eh_admin() then raise exception 'Só o admin pode fazer isso'; end if;
  update perfis set
    plano = 'teste',
    teste_ate = greatest(teste_ate, now()) + make_interval(days => greatest(1, least(dias, 365)))
  where id = usuario;
  insert into registro_admin (admin, acao, alvo) values (auth.uid(), 'mais dias de teste: ' || dias, usuario::text);
end $$;

-- Cortesia por e-mail: se a pessoa já tem conta, libera na hora;
-- se ainda não tem, fica guardado e libera quando ela se cadastrar.
create or replace function public.admin_cortesia_email(alvo text, nota text default null)
returns text
language plpgsql volatile security definer set search_path = public, pg_temp as $$
declare
  achou int;
begin
  if not eh_admin() then raise exception 'Só o admin pode fazer isso'; end if;
  alvo := left(lower(trim(alvo)), 254);
  nota := left(nota, 200);
  if alvo !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'E-mail inválido'; end if;
  insert into registro_admin (admin, acao, alvo) values (auth.uid(), 'cortesia', admin_cortesia_email.alvo);
  update perfis set plano = 'cortesia', obs = coalesce(nota, obs) where lower(email) = admin_cortesia_email.alvo;
  get diagnostics achou = row_count;
  if achou > 0 then return 'liberado'; end if;
  insert into cortesias (email, obs) values (alvo, nota)
    on conflict (email) do update set obs = excluded.obs;
  return 'aguardando-cadastro';
end $$;

create or replace function public.admin_cortesias_pendentes()
returns table (email text, obs text, criado_em timestamptz)
language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  if not eh_admin() then raise exception 'Só o admin pode fazer isso'; end if;
  return query select c.email, c.obs, c.criado_em from cortesias c order by c.criado_em desc;
end $$;

create or replace function public.admin_remover_cortesia(alvo text) returns void
language plpgsql volatile security definer set search_path = public, pg_temp as $$
begin
  if not eh_admin() then raise exception 'Só o admin pode fazer isso'; end if;
  delete from cortesias where lower(email) = lower(trim(alvo));
end $$;

-- Apagar a própria conta (o perfil vai junto)
create or replace function public.apagar_minha_conta() returns void
language sql volatile security definer set search_path = public, pg_temp as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.apagar_minha_conta() from public, anon;
grant execute on function public.apagar_minha_conta() to authenticated;

-- Quem pode chamar cada função
revoke all on function public.novo_usuario() from public, anon, authenticated;
revoke all on function public.meu_acesso(), public.avisar_pix(), public.mudar_nome(text),
  public.eh_admin(), public.admin_listar(text), public.admin_definir_plano(uuid, text, text),
  public.admin_estender_teste(uuid, int), public.admin_cortesia_email(text, text),
  public.admin_cortesias_pendentes(), public.admin_remover_cortesia(text) from public, anon;
grant execute on function public.meu_acesso(), public.avisar_pix(), public.mudar_nome(text),
  public.eh_admin(), public.admin_listar(text), public.admin_definir_plano(uuid, text, text),
  public.admin_estender_teste(uuid, int), public.admin_cortesia_email(text, text),
  public.admin_cortesias_pendentes(), public.admin_remover_cortesia(text) to authenticated;
