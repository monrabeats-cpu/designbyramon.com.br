# designbyramon.com.br

Site de portfólio e funil de conversão de **Ramon Oliveira**, designer de marca em Angra dos Reis (RJ).

O site existe para **pré-vender valor antes da conversa**: substitui a proposta em PDF por uma experiência que mostra processo, cases e investimento, e leva o visitante ao WhatsApp já qualificado.

- **Produção:** https://designbyramon.com.br
- **Serviço prioritário:** Identidade Visual Completa (R$ 5.000)
- **Público:** negócios que querem parar de competir por preço

---

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19 + TypeScript (strict) |
| Estilo | CSS global em `src/app/globals.css` |
| Tipografia | GFS Didot (Google Fonts) + Helvetica Neue (sistema) |
| Formulário | Formspree → redirect para WhatsApp |
| Lint | ESLint 9 (flat config) + `eslint-config-next` |
| Hospedagem | Vercel (build estático) |

> Não usamos Tailwind: o CSS original foi preservado integralmente em `globals.css`.

---

## Rodando localmente

Requisitos: Node.js 20+ (testado em 22) e npm.

```bash
npm ci
```

```bash
npm run dev
```

Abre em http://localhost:3000.

Build de produção (gera 11 páginas estáticas):

```bash
npm run build
```

```bash
npm run start
```

Lint (deve passar sem erros antes de cada commit):

```bash
npm run lint
```

---

## Páginas

| Rota | Arquivo | Conteúdo |
|---|---|---|
| `/` | `src/components/HomePage.tsx` | Homepage completa (loader, hero, stats, diagnóstico, método, portfólio, calculadora, CTA, modal de contato) |
| `/sobre` | `src/app/sobre/page.tsx` | Trajetória, filosofia e diferenciais |
| `/identidade-visual` | `src/app/identidade-visual/page.tsx` | Landing page de conversão do pacote de R$ 5.000 |
| `/cases` | `src/app/cases/page.tsx` | Hub com os 4 cases |
| `/cases/[slug]` | `src/app/cases/[slug]/page.tsx` | Template de case: narrativa + galeria |
| `/contato` | `src/app/contato/page.tsx` | WhatsApp e Instagram |

### Cases publicados

| Slug | Cliente | Segmento |
|---|---|---|
| `thais-favilla` | Dra. Thais Favilla | Psiquiatria · Saúde mental |
| `g10-academia` | G10 Academia | Fitness |
| `toof-challenge-day` | TOOF Challenge Day | Evento · Cultura urbana |
| `green-coast-tour` | Green Coast Tour | Turismo · Transfer premium |

---

## Estrutura

```
src/
  app/
    layout.tsx                 # Metadata global, Open Graph, Twitter Card, JSON-LD
    page.tsx                   # Wrapper → <HomePage />
    globals.css                # Todo o CSS: variáveis, componentes, animações, responsivo
    sobre/page.tsx
    identidade-visual/page.tsx
    contato/page.tsx
    cases/
      page.tsx                 # Hub de cases
      [slug]/page.tsx          # Dados dos cases (objeto CASES) + template
  components/
    HomePage.tsx               # 'use client' — toda a interatividade da home
    LogoSVG.tsx                # Logotipo em SVG (R azul)
  lib/
    seo.ts                     # pageMetadata(): título, canonical e Open Graph por página
public/
  img/                         # Imagens do site (~8 MB) + og-image.jpg
  robots.txt
  sitemap.xml
eslint.config.mjs              # Configuração do ESLint
CONTENT.md                     # Tom de voz, narrativas dos cases, preços, conteúdo pendente
ROADMAP.md                     # Status, próximos passos e decisões técnicas
vercel.json                    # Headers de segurança
```

---

## Identidade visual do site

Tokens em `:root` no `globals.css`:

| Token | Valor | Uso |
|---|---|---|
| `--black` | `#050505` | Fundo |
| `--off` | `#F5F0EA` | Texto principal |
| `--blue` | `#0C447C` | Cor de marca (R do logo) |
| `--blue-light` | `#1B2A41` | Superfícies azuladas |
| `--font-didot` | GFS Didot | Títulos e destaques em itálico |
| `--font-body` | Helvetica Neue | Texto corrido |
| `--ease` | `cubic-bezier(0.16,1,0.3,1)` | Curva padrão das animações |

---

## Funcionalidades da homepage

- **Loader** com barra de progresso e logo
- **Hero** — desktop em layout 40/60 com foto; mobile com *curtain reveal* do logo ao rolar
- **Stats** com contador animado ao entrar na tela
- **Método** em accordion, com slideshow de imagens por etapa
- **Portfólio** com lightbox (setas, teclado e swipe no mobile)
- **Calculadora de investimento** — soma faixas dos serviços selecionados; serviços mensais são sinalizados à parte
- **Modal de contato** com validação, sanitização, honeypot e rate limit no cliente

### Fluxo do formulário

1. Visitante preenche nome, WhatsApp, negócio, serviço e observações.
2. Dados são sanitizados e validados no cliente.
3. Envio via `POST` para o Formspree (`https://formspree.io/f/maqknbvl`).
4. Em seguida abre o WhatsApp (`wa.me/5524993127696`) com a mensagem pré-preenchida.

---

## Serviços e preços

Fonte: array `SERVICES` em `HomePage.tsx` (calculadora) e `CONTENT.md`.

| Serviço | Faixa |
|---|---|
| Identidade Visual Completa | R$ 3.500 – 5.000 |
| Projeto de Branding Completo | R$ 8.000 – 12.500 |
| Social Media · Gestão Visual | R$ 1.200 – 2.500/mês |
| Landing Page / Website | R$ 3.000 – 6.000 |
| Brand Book / Manual de Marca | R$ 800 – 1.500 |
| Consultoria de Posicionamento | R$ 600 – 1.200 |

Ao mudar preços, atualize também: `priceRange` e `OfferCatalog` no JSON-LD (`layout.tsx`), a página `/identidade-visual` e o `CONTENT.md`.

---

## SEO

- `metadataBase` e template de título `%s · Design by Ramon` em `layout.tsx`
- Cada página usa `pageMetadata()` (`src/lib/seo.ts`), que gera título, description, **canonical próprio** e Open Graph/Twitter com a URL da página. O título passado **não** deve conter "Design by Ramon": o template já adiciona.
- Imagem de compartilhamento: `/img/og-image.jpg` (1200×630, JPEG)
- JSON-LD com `Person` + `LocalBusiness` + `OfferCatalog`
- `robots.txt` e `sitemap.xml` estáticos em `public/` (9 URLs)

---

## Segurança

- Headers em `vercel.json`: `X-Frame-Options`, `X-Content-Type-Options`, `X-XSS-Protection`, `Referrer-Policy`, `Permissions-Policy`
- Formulário: sanitização de caracteres perigosos, limite de 500 caracteres, validação de nome e telefone, honeypot anti-bot e rate limit

---

## Como atualizar

**Adicionar um case**
1. Suba as imagens em `public/img/` seguindo o padrão `cliente-case-descricao.jpg`. Exporte em JPEG, até 2000 px no lado maior, qualidade ~82 (alvo: menos de 400 KB por imagem).
2. Adicione uma entrada no objeto `CASES` em `src/app/cases/[slug]/page.tsx`. A primeira imagem do array vira a capa.
3. Inclua o card no array `cases` em `src/app/cases/page.tsx` e, se for para a home, em `LB_CASES` no `HomePage.tsx`.
4. Adicione a URL em `public/sitemap.xml`.

**Trocar a foto do hero**
Substitua `public/img/hero-ramon.jpg` (usada no hero e no `/sobre`). Se mudar a foto, gere uma nova `og-image.jpg` em 1200×630.

**Mudar contatos**
WhatsApp e Instagram aparecem em `HomePage.tsx`, `contato`, `sobre`, `identidade-visual` e no JSON-LD de `layout.tsx`. Busque por `5524993127696` e `designbyramon`.

---

## Deploy

Hospedado na Vercel, com a branch `main` como produção. O build é 100% estático e não usa variáveis de ambiente.

---

## Pendências

Conteúdo pendente (depoimentos, foto editorial) e próximos passos estão no [`ROADMAP.md`](./ROADMAP.md). Tom de voz e narrativas dos cases, no [`CONTENT.md`](./CONTENT.md).
