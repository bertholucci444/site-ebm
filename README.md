# Site EBM Marketing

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
2. Rode `python3 scripts/optimize-images.py`. Ele gera as versões leves em `public/img/portfolio/` (precisa ter Python com o pacote Pillow: `pip install pillow`).
3. Adicione uma linha em `portfolio` no `src/data/site.ts`, com o nome do arquivo (sem extensão), o título, o filtro e a largura e altura originais.

## Depoimentos

Há um bloco comentado pronto em `src/components/Portfolio.tsx`, logo abaixo da grade. Quando um cliente mandar um depoimento, é só descomentar e preencher.

## Publicar de graça

### Opção A: Netlify (a mais fácil, sem GitHub)

1. No terminal, rode `npm run build`. Vai aparecer uma pasta `dist`.
2. Entre em https://app.netlify.com/drop e crie uma conta grátis (pode entrar com o Google).
3. **Arraste a pasta `dist`** para a área indicada na página.
4. Em alguns segundos o site fica no ar, num endereço como `nome-aleatorio.netlify.app`.
5. Para mudar o nome: **Site configuration → Change site name** (por exemplo, `ebmmarketing.netlify.app`).
6. Para atualizar depois: rode `npm run build` de novo e, no painel do site, vá em **Deploys** e arraste a nova pasta `dist`.

### Opção B: Vercel (atualiza sozinho a cada mudança)

1. Crie uma conta grátis em https://github.com e crie um repositório novo (pode ser privado).
2. Envie esta pasta para o repositório. O jeito mais simples é o GitHub Desktop: **File → Add local repository**, depois **Publish repository**.
3. Entre em https://vercel.com, clique em **Sign up** e depois em **Continue with GitHub**.
4. Clique em **Add New… → Project**, escolha o repositório e clique em **Import**.
5. A Vercel detecta o Vite sozinha: o comando de build é `npm run build` e a pasta de saída é `dist`. Clique em **Deploy**.
6. Pronto: o site fica em `nome.vercel.app`. Cada vez que você mandar uma mudança pro GitHub, o site atualiza sozinho.

### Depois de publicar

- Abra o `index.html` e troque `SEU-SITE` pelo endereço real nas linhas comentadas de `canonical`. Nas imagens `og:image` e `twitter:image`, coloque o endereço completo, por exemplo `https://ebmmarketing.netlify.app/og-image.png`. Assim a prévia do link aparece certinha no WhatsApp e no Instagram.
- Coloque o link do site na bio do Instagram.
- Domínio próprio (`.com.br`): compre no https://registro.br e conecte em **Domain management** (Netlify) ou **Settings → Domains** (Vercel).

## Detalhes técnicos

- A cena 3D (`src/three/`) só é baixada depois que a página carrega. Até lá, aparece a logo estática com brilho.
- **Celular:** a cena carrega no primeiro toque ou rolagem (ou depois de alguns segundos), com menos partículas, sem bloom e com DPR limitado a 1.5.
- **Aparelho fraco**, sem placa de vídeo ou no modo economia de dados: fica a imagem estática. Se a cena travar, ela simplifica sozinha.
- **`prefers-reduced-motion`:** a cena fica parada e as animações são desligadas.
- Para testar o 3D num aparelho onde ele foi desligado, abra o site com `?3d=1` no fim do endereço.
