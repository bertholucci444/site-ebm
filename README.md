# Site EBM Studio

Site da EBM com a cena 3D "Órbita" no topo. Feito com Vite + React + TypeScript + Tailwind + Three.js.

## Rodar no seu computador

1. Instale o **Node.js** (versão 20 ou mais nova): https://nodejs.org (botão "LTS").
2. Abra o terminal nesta pasta e rode, uma vez só:
   ```
   npm install
   ```
3. Para ver o site enquanto mexe:
   ```
   npm run dev
   ```
   Abra o endereço que aparecer (geralmente http://localhost:5173). Toda vez que você salvar um arquivo, o site atualiza sozinho.
4. Para gerar a versão final (pasta `dist/`):
   ```
   npm run build
   ```

## Trocar preço e texto

Tudo fica em **`src/data/site.ts`**. Você não precisa mexer em mais nada.

- **Mostrar ou esconder os valores:** hoje o site não mostra nenhum preço (`mostrarPrecos = false`, no começo do arquivo). Troque para `true` e voltam os preços dos serviços, o "avulso sairia" e a economia dos pacotes.

- **Preço:** procure o serviço e troque o número. Exemplo: `price: 20` → `price: 25`.
- **"Sob consulta":** use `price: null`. Para mostrar o valor do cartão de visita ou da placa NFC, troque `null` pelo número.
- **Palavra roxa nos títulos:** coloque a palavra entre `**`. Exemplo: `'PACOTES QUE **SAEM MAIS BARATO**'`.
- **Pacotes:** em `pacotes`, `price` é o preço do pacote e `avulso` é quanto sairia separado. A economia é calculada sozinha.
- **Novo serviço:** copie uma linha `{ nome: ..., descricao: ..., price: ..., icon: ... }` e cole logo abaixo. Os ícones disponíveis estão listados em `src/components/Icon.tsx`.
- **WhatsApp, Instagram e e-mail:** ficam em `contato`, no começo do arquivo.

Salve o arquivo e confira no `npm run dev`.

## Colocar sua foto na seção "Sobre"

1. Salve a foto quadrada (de 800×800 px, por exemplo) como `public/img/eduardo.webp` (ou `.jpg`).
2. Em `src/data/site.ts`, na parte `sobre`, troque `foto: null` por `foto: 'img/eduardo.webp'`.

## Adicionar ou trocar trabalhos do portfólio

1. Coloque a imagem em `assets/portfolio/` (em .webp, .png ou .jpg).
2. Rode `python3 scripts/optimize-images.py --portfolio`. Ele gera as versões leves em `public/img/portfolio/` (precisa ter Python com o pacote Pillow: `pip install pillow`).
3. Adicione uma linha em `portfolio` no `src/data/site.ts`, com o nome do arquivo (sem extensão), o título, o filtro e a largura e altura originais.

## Depoimentos

Há um bloco comentado pronto em `src/components/Portfolio.tsx`, logo abaixo da grade. Quando um cliente mandar um depoimento, é só descomentar e preencher.

## Publicar de graça

### Opção A: Netlify (a mais fácil, sem GitHub)

1. No terminal, rode `npm run build`. Vai aparecer uma pasta `dist`.
2. Entre em https://app.netlify.com/drop e crie uma conta grátis (pode entrar com o Google).
3. **Arraste a pasta `dist`** para a área indicada na página.
4. Em alguns segundos o site fica no ar, num endereço como `nome-aleatorio.netlify.app`.
5. Para mudar o nome: **Site configuration → Change site name** (por exemplo, `ebmstudio.netlify.app`).
6. Para atualizar depois: rode `npm run build` de novo e, no painel do site, vá em **Deploys** e arraste a nova pasta `dist`.

### Opção B: Vercel (atualiza sozinho a cada mudança)

1. Crie uma conta grátis em https://github.com e crie um repositório novo (pode ser privado).
2. Envie esta pasta para o repositório. O jeito mais simples é o GitHub Desktop: **File → Add local repository**, depois **Publish repository**.
3. Entre em https://vercel.com, clique em **Sign up** e depois em **Continue with GitHub**.
4. Clique em **Add New… → Project**, escolha o repositório e clique em **Import**.
5. A Vercel detecta o Vite sozinha: o comando de build é `npm run build` e a pasta de saída é `dist`. Clique em **Deploy**.
6. Pronto: o site fica em `nome.vercel.app`. Cada vez que você mandar uma mudança pro GitHub, o site atualiza sozinho.

### Depois de publicar

- Abra o `index.html` e troque `SEU-SITE` pelo endereço real nas linhas comentadas de `canonical`. Nas imagens `og:image` e `twitter:image`, coloque o endereço completo, por exemplo `https://ebmstudio.netlify.app/og-image.png`. Assim a prévia do link aparece certinha no WhatsApp e no Instagram.
- Coloque o link do site na bio do Instagram.
- Domínio próprio (`.com.br`): compre no https://registro.br e conecte em **Domain management** (Netlify) ou **Settings → Domains** (Vercel).

## Onde mexer em cada coisa

| O que | Arquivo |
|---|---|
| As 4 portas do começo (marketing, estudantes, empresa, app) e a página `/estudantes/` | `src/data/areas.ts` |
| Serviços, pacotes, preços, dúvidas, menu | `src/data/site.ts` |
| EBM Connect (seção e página `/connect/`) | `src/data/connect.ts` |
| Perfis de exemplo por ramo | `src/data/nichos.ts` |
| Artes dos perfis de exemplo | textos em `scripts/nichos/dados.cjs`, depois `node scripts/nichos/gerar.cjs` |
| Provador da página inicial, vitrine do artigo e falas dos slides | `src/data/provador.ts` |
| Slides, folder, mapa mental e páginas ABNT do artigo | textos em `scripts/artigo/`, depois `node scripts/artigo/gerar.cjs PASTA_DAS_FONTES` |
| Peças que giram em volta do E | `scripts/artigo/orbita.cjs` (imagem) e `src/three/satelites.ts` (movimento) |
| Nome nas logos e prévia do link | `node scripts/marca.cjs`, depois `python3 scripts/optimize-images.py` |
| Artes de fundo dos cards | `scripts/artigo/cards.cjs` (estudante) e `cards-loja.cjs` (loja, convites e home), depois `node scripts/artigo/cards.cjs` |
| Guia de cores e fontes (`/guia/`) | `src/data/guia.ts` |
| Página de privacidade | `src/paginas/privacidade.tsx` |

**Resolveu nichar?** Apague a linha da frente que não quer mais em `src/data/areas.ts` e a seção dela em `src/App.tsx`.

**Comprou o domínio?** Troque `site-ebm.vercel.app` pelo endereço novo em: `index.html`, `guia/`, `estudantes/`, `connect/`, `privacidade/`, `public/robots.txt` e `public/sitemap.xml`.

## Segurança

- `vercel.json` manda o navegador só rodar código do próprio site, bloqueia o site dentro de outra página e desliga câmera, microfone e localização.
- Se usar um serviço novo de fora (chat, analytics, fonte), ele precisa ser liberado ali, senão não carrega.
- Trocou o app de finanças? Use sempre `python3 scripts/instalar-app.py PASTA`: ele atualiza a autorização do código. O build para com um aviso se faltar.
- No Supabase: deixe a **confirmação de e-mail ligada**, senha mínima de **8** caracteres e verificação em duas etapas na sua conta. O histórico do que o admin fez fica na tabela `registro_admin`.

## App de finanças (EBM Gastos), login e Pix

O app fica dentro do site, em `/app/`. Para usar, a pessoa precisa de conta:
**14 dias grátis**, depois **R$ 30 no Pix, uma vez só** (acesso pra sempre).
Você também pode dar **acesso grátis** pra conhecidos pelo painel do admin.

Páginas novas: `/entrar/` (login e cadastro), `/conta/` (situação, Pix e "já paguei"),
`/admin/` (só você: confirmar Pix, dar cortesia, dar mais dias de teste, pausar acesso).

Enquanto o banco não estiver ligado, o site mostra "Quero testar: chamar no WhatsApp"
no lugar do botão de teste e esconde o "Entrar". Nada quebra.

### Ligar o banco de dados (Supabase, grátis no começo)
1. Crie uma conta em **supabase.com** → **New project** (região: South America / São Paulo). Guarde a senha do banco.
2. No projeto, abra **SQL Editor** → **New query**, cole o arquivo `supabase/banco.sql` inteiro e clique em **Run**.
3. Em **Authentication → URL Configuration**:
   - **Site URL**: o endereço do site (ex.: `https://site-ebm.vercel.app` ou o seu domínio).
   - **Redirect URLs**: adicione `https://SEU-SITE/conta/` e `https://SEU-SITE/entrar/`.
4. Em **Project Settings → API** copie a **Project URL** e a chave **anon public**.
5. Na Vercel: projeto **site-ebm** → **Settings → Environment Variables**, crie:
   - `VITE_SUPABASE_URL` = a Project URL
   - `VITE_SUPABASE_ANON_KEY` = a chave anon public

   Depois clique em **Deployments → ⋯ → Redeploy**. (A chave "anon" é pública por natureza; a segurança está nas regras do `banco.sql`.)
6. Crie sua conta no site (`/entrar/`) e vire admin: no **SQL Editor** rode
   `update public.perfis set admin = true where email = 'SEU-EMAIL';`
7. Abra `/admin/` e pronto.

Login com Google (opcional): ligue o Google em **Authentication → Providers** no Supabase
e crie a variável `VITE_LOGIN_GOOGLE=1` na Vercel.

### Chave Pix
Em `src/data/site.ts`, no bloco `pix`, coloque sua chave em `chave: ''`.
Com a chave preenchida, a página da conta mostra QR Code e "Pix copia e cola" de R$ 30.
Sem ela, a pessoa pede a chave no WhatsApp.

### Como funciona o pagamento
1. A pessoa paga o Pix e toca em **"Já paguei: mandar comprovante"** (abre o WhatsApp com o e-mail dela).
2. No `/admin/`, quem avisou aparece em destaque, em verde. Confira o extrato e toque em **Confirmar Pix**.
3. Pronto: o acesso fica liberado pra sempre.

### Atualizar o app
Quando tiver uma versão nova do EBM Gastos (a pasta do build, com `index.html`, `sw.js`...):
`python3 scripts/instalar-app.py CAMINHO/DA/PASTA` → ele copia pra `public/app/` e recoloca a trava de acesso.

### Testar sem banco (no seu computador)
`VITE_CONTA_TESTE=1 npm run dev`: login de mentira que salva tudo no navegador.
Quem se cadastra com e-mail começando por `admin` vira admin. Isso nunca vai para o site publicado.

## Detalhes técnicos

Vite, React, TypeScript e Tailwind. O 3D do topo é Three.js puro (`src/three/cena.ts`), carregado depois da página. Animações com CSS e recursos do navegador, sem biblioteca. Depois do build, `scripts/montar-html.mjs` coloca a página principal já pronta no HTML, e o plugin `app-offline` (`vite.config.ts`) faz o app de finanças abrir sem internet.

## Regravar os vídeos de demonstração

1. Abra o sistema ou o app num endereço local, sem a trava, com dados fictícios.
2. `SISTEMA=http://localhost:4303/ ESTADO=dados.json node scripts/video/gravar.cjs gastos PASTA` (ou `connect`; com `LARGO=1` grava a versão de computador).
3. `node scripts/video/explica.cjs gastos PASTA` cria as telas que explicam o produto antes de mostrar (textos em `explica`, no roteiro).
4. `python3 scripts/video/montar.py PASTA saida.mp4 capa.webp 4` (4 = segundo usado como capa; a música entra sozinha, feita por `musica.py`).
5. Copie pra `public/video/` e aumente o `?v=` em `src/components/VideoDemo.tsx`.

O passo a passo de cada filme fica em `scripts/video/roteiro-*.cjs`.

### Reels do site e narração

- Reels "Tenho uma loja" (1080×1920): grave com `gravar.cjs loja PASTA`, rode `cenas-loja.cjs PASTA` (abertura e fecho animados) e monte com `montar.py`.
- Narração: `python3 scripts/video/narrar.py scripts/video/falas/loja.json VIDEO.mp4 SAIDA.mp4`. As falas e os tempos ficam em `scripts/video/falas/`, a voz em `scripts/video/voz.json`. A chave do ElevenLabs fica nos segredos de rede do ambiente (host `api.elevenlabs.io`, cabeçalho `xi-api-key`, sem prefixo), nunca no código.
- O agente `narrador` faz essa parte sozinho.

## Atualizar o app de finanças

O código do app fica no repositório `ebm-gastos`. Rode `npm run build` lá e depois, aqui: `python3 scripts/instalar-app.py CAMINHO/ebm-gastos/dist`.

## Fotos dos aplicativos

`node scripts/telas.cjs` refaz as fotos de "Veja por dentro" (o topo do arquivo explica as variáveis). As legendas ficam em `src/data/telas.ts`; ao trocar uma foto, aumente o `?v=` em `src/components/Telas.tsx`.
