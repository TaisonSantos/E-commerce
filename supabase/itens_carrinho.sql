create table if not exists public.itens_carrinho (
  usuario_id uuid not null references auth.users(id) on delete cascade,
  produto_id bigint not null,
  titulo text not null,
  preco numeric(10, 2) not null check (preco >= 0),
  imagem text,
  quantidade integer not null default 1 check (quantidade > 0),
  primary key (usuario_id, produto_id)
);

alter table public.itens_carrinho enable row level security;

revoke all on table public.itens_carrinho from anon, authenticated;
grant select, insert, update, delete
  on table public.itens_carrinho to authenticated;

drop policy if exists "Cada usuario le o proprio carrinho"
  on public.itens_carrinho;
create policy "Cada usuario le o proprio carrinho"
  on public.itens_carrinho for select
  to authenticated
  using ((select auth.uid()) = usuario_id);

drop policy if exists "Cada usuario adiciona ao proprio carrinho"
  on public.itens_carrinho;
create policy "Cada usuario adiciona ao proprio carrinho"
  on public.itens_carrinho for insert
  to authenticated
  with check ((select auth.uid()) = usuario_id);

drop policy if exists "Cada usuario atualiza o proprio carrinho"
  on public.itens_carrinho;
create policy "Cada usuario atualiza o proprio carrinho"
  on public.itens_carrinho for update
  to authenticated
  using ((select auth.uid()) = usuario_id)
  with check ((select auth.uid()) = usuario_id);

drop policy if exists "Cada usuario remove do proprio carrinho"
  on public.itens_carrinho;
create policy "Cada usuario remove do proprio carrinho"
  on public.itens_carrinho for delete
  to authenticated
  using ((select auth.uid()) = usuario_id);
