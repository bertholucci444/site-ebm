# Prompt para o Claude Code: site da EBM Marketing

Cole tudo abaixo da linha no Claude Code, com a pasta `site-ebm` aberta (a pasta deste kit).

---

Quero que você construa do zero o site da **EBM Marketing**, a minha marca de marketing e design para pequenos negócios. O site precisa ser **muito bonito, moderno e chamar atenção logo de cara**, com uma **cena 3D interativa** como destaque. Ao mesmo tempo, ele tem que carregar rápido no celular, porque a maioria dos meus clientes vai abrir pelo link da bio do Instagram.

## Leia antes de começar

Nesta pasta já estão:
- `CONTEUDO.md`: todos os textos do site (serviços, preços, pacotes, como funciona, FAQ, contatos). Use esses textos e não invente outros.
- `MARCA.md`: cores, fontes, logo e estilo visual. Siga à risca.
- `assets/logo/`: logos em PNG e o símbolo em SVG (`ebm-simbolo.svg`, que é o "E" vetorizado com a órbita e a estrela), além do `favicon.svg`.
- `assets/portfolio/`: trabalhos reais que eu já fiz, em .webp, para a seção de portfólio.
- `assets/fonts/ArchivoBlack-Regular.ttf`: a fonte dos títulos, para gerar o "E" em 3D.

## Stack

- Vite + React + TypeScript
- Tailwind CSS
- Three.js com @react-three/fiber, @react-three/drei e @react-three/postprocessing (bloom)
- GSAP com ScrollTrigger para as animações de rolagem, e Lenis para a rolagem suave
- Todo o conteúdo (serviços, preços, pacotes, portfólio, FAQ) num único arquivo `src/data/site.ts`, para eu conseguir mudar preço e texto sem mexer no layout

## A cena 3D (o mais importante)

O conceito da marca é **"Órbita"**: a loja do cliente em órbita, no centro das atenções. A cena do topo precisa contar isso:

1. **O "E" da logo em 3D**, extrudado (use o `TextGeometry` com a Archivo Black convertida para typeface, ou extrude o path do `ebm-simbolo.svg` com o `SVGLoader`), itálico e com material **cromado**: `MeshPhysicalMaterial` metálico, roughness baixa e um environment map de estúdio escuro, para refletir luz roxa e branca.
2. **Um anel roxo neon (#A63CFF)** em volta do E, inclinado como na logo, girando devagar. Ele deve passar por trás e pela frente da letra. Use um tubo fino com material emissivo e bloom.
3. **A estrela de 4 pontas** branca brilhando no topo direito do anel, com um pulso suave.
4. **Partículas e poeira estelar** roxas e brancas ao fundo, mais 2 ou 3 anéis de órbita finos e transparentes, para dar profundidade.
5. **Interação:**
   - O E e o anel inclinam levemente seguindo o mouse (ou o giroscópio no celular, se for permitido).
   - Ao rolar a página, a câmera se afasta e o E gira, numa transição para a seção de serviços.
6. **Performance:**
   - Carregue a cena com lazy load e mostre um fallback estático (`ebm-logo-transparente.png` com glow em CSS) enquanto ela carrega ou se o aparelho for fraco.
   - Limite o DPR a 1.5 no celular.
   - Respeite o `prefers-reduced-motion` (nesse caso, a cena fica parada).

Ao lado ou abaixo da cena, no hero:
- Rótulo pequeno: "EBM MARKETING · SÃO JOÃO DA BOA VISTA"
- Título enorme: **"SUA LOJA EM ÓRBITA."**, com "ÓRBITA" em roxo com glow
- Subtítulo e botões, conforme o `CONTEUDO.md`

## Seções (nesta ordem)

1. **Hero 3D**, como descrito acima.
2. **Faixa infinita** (marquee) com os serviços passando: POSTS ✦ STORIES ✦ LOGO ✦ BANNERS ✦ CARDÁPIOS ✦ CONVITES ✦ SLIDES ✦ PLACAS NFC…
3. **Serviços:**
   - Cards em vidro escuro (glassmorphism discreto, borda de 1px que acende em roxo no hover, leve inclinação 3D no hover), separados em 3 abas ou grupos: "Instagram", "Sua marca e sua loja" e "Convites e outros".
   - Cada card mostra um ícone de linha roxa, o nome, o que o cliente recebe e o preço.
   - Todos os cards têm um botão "Pedir no WhatsApp" que abre o WhatsApp com a mensagem já preenchida com o nome do serviço.
4. **Pacotes do mês:** 3 cards grandes (Pacote 8 posts, 8 posts + 8 stories, Kit loja nova). O do meio fica destacado em roxo com o selo "MAIS ESCOLHIDO" e mostra o "avulso sairia R$ X" riscado, com a economia em destaque.
5. **Portfólio:**
   - Uma grade estilo masonry com as imagens de `assets/portfolio`, que revelam com animação ao rolar e abrem em lightbox.
   - Filtros: Posts e carrosséis, Marca e impressos, Propostas de perfil, YouTube.
6. **Como funciona:** 4 passos numa linha de órbita que se desenha conforme a rolagem (você chama no WhatsApp → manda as fotos e a ideia → recebe a arte em até 2 dias úteis → ajusta até 2 vezes sem custo).
7. **Sobre:**
   - Texto curto sobre o Eduardo e a EBM, tirado do `CONTEUDO.md`.
   - Deixe um espaço para uma foto minha, com um placeholder elegante: um círculo com borda de órbita e o texto "foto do Eduardo".
8. **Perguntas frequentes:** acordeão, com as perguntas do `CONTEUDO.md`.
9. **CTA final:** fundo roxo vibrante, título gigante "BORA COLOCAR SUA LOJA EM ÓRBITA?" e um botão grande do WhatsApp.
10. **Rodapé:** logo assinatura, Instagram, WhatsApp, e-mail, cidade e "© 2026 EBM Marketing".

Fixo na tela: um **botão flutuante do WhatsApp** no canto inferior direito, que aparece depois do hero.

## Estilo visual

- Fundo preto #08080A, com luzes roxas difusas (gradientes radiais) que se movem devagar, e uma textura de grão sutil por cima de tudo.
- Títulos em Archivo Black, itálico, CAIXA ALTA e entrelinha apertada, com a palavra-chave em roxo #A63CFF.
- Textos em Manrope (Google Fonts).
- Linhas de órbita (elipses finas roxas) atravessando o fundo entre as seções.
- Microinterações:
  - cursor customizado: um pontinho com um anel de órbita que cresce sobre links e botões, só no desktop
  - botões magnéticos
  - títulos que surgem palavra por palavra
  - contadores e cards que entram com stagger
- Nada poluído: muito respiro, contraste alto e no máximo 2 efeitos chamativos por tela.

## Obrigatório

- **Mobile first.** Tem que ficar perfeito em 375px. No celular, a cena 3D fica mais simples (menos partículas, sem pós-processamento pesado).
- Tudo em **português do Brasil**.
- Links do WhatsApp no formato `https://wa.me/5519998733599?text=...` (texto codificado com encodeURIComponent).
- SEO: title, description, Open Graph (use `ebm-banner-1584x396.png` como og:image), favicon, `lang="pt-BR"` e dados estruturados LocalBusiness (São João da Boa Vista, SP).
- Acessibilidade: contraste AA, foco visível, alt em todas as imagens e navegação por teclado no menu, nas abas, no FAQ e no lightbox.
- Meta de Lighthouse no celular: Performance acima de 85 e os demais acima de 95. Otimize as imagens (lazy load, tamanhos responsivos).
- Não invente depoimentos, números de clientes nem estatísticas. Onde fizer sentido ter depoimento, deixe um bloco comentado no código para eu preencher depois.
- Não use imagens de banco nem personagens ou marcas de terceiros. Use só os meus assets e formas geradas em código.

## Como trabalhar

1. Primeiro me mostre o plano (estrutura de pastas e componentes) em poucas linhas e já comece.
2. Monte a cena 3D primeiro e rode `npm run dev` para eu ver. Depois faça as seções, uma por vez.
3. No fim:
   - rode o build sem erros
   - me explique como publicar de graça na Vercel ou na Netlify, passo a passo, para leigo
   - me diga como trocar preço e texto no `src/data/site.ts`
