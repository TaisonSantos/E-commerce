# E-commerce

Loja virtual responsiva desenvolvida com React e Vite. O projeto reúne catálogo de produtos, ofertas promocionais, autenticação, carrinho e consulta de endereço por CEP.

## Funcionalidades

- Catálogo carregado da Fake Store API, com busca por nome e filtro por categoria.
- Página de detalhes para cada produto.
- Carrossel com três produtos escolhidos aleatoriamente e desconto de 20%. As ofertas avançam a cada cinco segundos e podem ser pausadas, navegadas pelas setas/indicadores ou percorridas por gesto no celular. A seleção fica estável durante a sessão do navegador.
- Adição de produtos ao carrinho, ajuste de quantidade e remoção ao reduzir a quantidade abaixo de um.
- Carrinho local para visitantes e sincronização por conta autenticada no Supabase.
- Resumo de subtotal, frete e total. As opções de frete são valores e prazos demonstrativos configurados no projeto.
- Consulta de endereço pelo CEP usando ViaCEP.
- Cadastro, login, sessão e logout usando Supabase Auth; o carrinho é uma rota protegida.
- Layout responsivo para celular e desktop.

> A finalização de compra e o pagamento ainda não estão conectados a um serviço de pedidos ou pagamentos.

## APIs e serviços

| Serviço | Uso no projeto |
| --- | --- |
| [Fake Store API](https://fakestoreapi.com/products) | Lista de produtos, categorias, preços, descrições e imagens de demonstração. |
| [ViaCEP](https://viacep.com.br/) | Consulta de endereço brasileiro a partir do CEP. |
| Supabase Auth | Cadastro, login, restauração de sessão e logout. |
| Supabase Database (PostgreSQL) | Persistência do carrinho de cada usuário na tabela `itens_carrinho`, protegida por políticas RLS. |

Os itens do carrinho são salvos no `localStorage`, com uma chave separada por visitante ou usuário. Quando há uma conta autenticada, o carrinho também é carregado e sincronizado com o Supabase por usuário.

## Tecnologias

- React 19 e Vite
- JavaScript
- Tailwind CSS 4
- React Router DOM
- Supabase JavaScript Client
- React Toastify

## Configuração

### Pré-requisitos

- Node.js e npm
- Projeto Supabase configurado

### Instalação

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/TaisonSantos/E-commerce.git
cd E-commerce
npm install
```

Crie o arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

No Windows PowerShell, use `Copy-Item .env.example .env`. Preencha no `.env`:

```env
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=SUA_CHAVE_PUBLICAVEL
```

O cliente também aceita `VITE_SUPABASE_ANON_KEY` como alternativa à variável `VITE_SUPABASE_PUBLISHABLE_KEY`. Não coloque chaves secretas ou `service_role` em variáveis `VITE_*`.

No painel do Supabase, execute o script [`supabase/itens_carrinho.sql`](supabase/itens_carrinho.sql) para criar a tabela do carrinho e suas políticas de acesso por usuário.

### Executar localmente

```bash
npm run dev
```

Para gerar a versão de produção localmente:

```bash
npm run build
npm run preview
```

Para verificar o código com ESLint:

```bash
npm run lint
```

## Rotas principais

| Rota | Conteúdo |
| --- | --- |
| `/` | Catálogo, filtros e ofertas em carrossel. |
| `/produto/:id` | Detalhes do produto selecionado. |
| `/login` | Login da conta. |
| `/cadastro` | Cadastro de usuário. |
| `/carrinho` | Carrinho protegido para usuário autenticado. |

## Estrutura do projeto

```text
src/
  app/                 Rotas e contexto global da aplicação
  features/
    autenticacao/      Cadastro, login e proteção de rotas
    carrinho/          Carrinho, sincronização e persistência
    frete/             Consulta ViaCEP e opções de frete
    produtos/           Catálogo, filtros, ofertas e detalhes
  services/             Cliente Supabase
  shared/components/    Componentes compartilhados
supabase/               Script SQL e políticas RLS do carrinho
```
