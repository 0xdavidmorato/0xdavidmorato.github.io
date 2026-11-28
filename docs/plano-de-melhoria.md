# Plano de melhoria — de portfólio pessoal a página que gera clientes

Data: 28 de novembro de 2026. Base: leitura completa do repositório (index.html, styles.css, script.js, CI, assets, docs/discovery.md) e screenshots desktop (1440px) e mobile (390px) da versão atual.

---

## 1. Diagnóstico

### O que já está bom
- Base técnica limpa: site estático, sem dependências, HTML semântico, skip link, foco visível, `prefers-reduced-motion`, CI com html-validate.
- Identidade visual coerente (roxo/ciano escuro, Manrope, logo próprio) e com personalidade.
- Hero com frase forte: "IA no processo. Engenharia no resultado."

### O que impede a página de converter clientes

| # | Problema | Impacto |
|---|----------|---------|
| 1 | **A página fala de ferramentas, não do que o cliente ganha.** ChatGPT, Codex e Copilot são o meio; o cliente compra um site que vende, um processo automatizado, um sistema que funciona. | Alto |
| 2 | **O texto reduz a confiança.** "Estudante autodidata", "no meu tempo livre" e "exploro formas" soam a hobby, não a prestador de serviço. | Alto |
| 3 | **Não existe oferta.** O visitante não sabe o que pode contratar, para quem é, nem como começa. | Alto |
| 4 | **Os projetos não provam nada.** Os cards mostram uma prévia abstrata, sem imagem real, problema, solução, stack ou resultado. O ITED e o sistema em Python, os trabalhos mais fortes, nem aparecem. | Alto |
| 5 | **Contacto com atrito:** só existe um `mailto:`. Sem WhatsApp, formulário, agenda, LinkedIn ou GitHub. | Alto |
| 6 | **Bug de contraste:** o cartão "Na prática" tem fundo lilás claro com texto quase branco (`color: var(--ink)`), por isso fica ilegível. | Médio |
| 7 | **Peso desnecessário:** `logo_david.png` tem 783 KB (2172×724) e é usado no header, no footer e como favicon. Há cerca de 1,4 MB de imagens que não são usadas (Hardware, SEO, designer, frontend, git, redes, david.png, quadro_yaya, David_work.jpg), e `favicon.svg` e `logo-wordmark.svg` também não estão referenciados. | Médio |
| 8 | **A fonte bloqueia a renderização:** a Manrope é carregada por `@import` dentro do CSS. | Baixo/Médio |
| 9 | **SEO e partilha fracos:** a `og:image` é o retrato quadrado, não um cartão 1200×630. Não há dados estruturados (JSON-LD Person/ProfessionalService) e a description fala de ferramentas. | Médio |
| 10 | **Mercado indefinido:** o site está em pt-PT ("contacto", "ficheiros"), mas a formação (ADS) e o tom sugerem Brasil. Não há versão em inglês. | Decisão |
| 11 | Existe a classe `.reveal` sem animação ligada, o README promete "animações de entrada" e o footer não tem links sociais. | Baixo |

---

## 2. Novo posicionamento (proposta)

**De:** "estudante entusiasta que explora IA"
**Para:** "desenvolvedor que entrega sistemas web, automações em Python e sites com velocidade de IA e rigor de engenharia"

Proposta de hero (a validar):

> **Sistemas, automações e sites que trabalham pelo seu negócio.**
> Desenvolvo aplicações web e automações em Python, de forma rápida e com qualidade de engenharia: a IA acelera, a revisão humana garante.
> [Pedir orçamento] [Ver projetos]

A IA passa a ser **diferencial de processo** (prazos menores, custo menor, documentação) e deixa de ser o produto.

### Oferta em 3 serviços
1. **Sites e landing pages**: presença profissional que converte (exemplos: DrinkDrips, ITED).
2. **Automações e integrações em Python**: planilhas, relatórios, APIs, bots, rotinas repetitivas.
3. **Sistemas sob medida / MVP**: painel, cadastro, gestão (exemplo: o sistema em Python em andamento).

Cada serviço: para quem é, o que inclui, prazo típico e "a partir de" (opcional) ou "orçamento em 24h".

---

## 3. Nova arquitetura da página

1. **Hero**: proposta de valor, 2 CTAs e uma prova rápida (ex.: "X projetos entregues · Python · Web · IA").
2. **Serviços**: os 3 cards acima, com CTA.
3. **Projetos em destaque (case studies)**: o sistema Python como projeto principal, depois ITED, Tangle, DrinkDrips e Music. Cada um com screenshot real, contexto, problema, solução, stack e resultado ou estado.
4. **Como trabalho**: reaproveitar "Descobrir → Construir com IA → Validar", reescrito do ponto de vista do cliente (o que ele recebe em cada etapa).
5. **Stack**: versão compacta da lista atual, incluindo Python e frameworks reais.
6. **Sobre**: retrato e texto em primeira pessoa sobre formação e o que o move, sem "estudante".
7. **FAQ**: prazo, preço, manutenção, "e se eu não souber o que preciso?".
8. **Contacto**: formulário (Formspree/Web3Forms, funciona no GitHub Pages), WhatsApp, e-mail, LinkedIn, GitHub e, opcionalmente, Cal.com.

Páginas novas: `/projetos/<slug>/`, uma por case study, que também ajudam no SEO.

---

## 4. Roadmap por fases

### Fase 0 — Correções rápidas (1 sessão)
- [x] Corrigir o contraste do `.practice-card`.
- [x] Converter o logo para SVG ou WebP otimizado (< 30 KB) e criar um favicon próprio (SVG + PNG 32/180).
- [x] Remover os assets não usados (ou movê-los para fora do deploy).
- [x] Carregar as fontes com `preconnect` + `<link>` ou fazer self-host em WOFF2.
- [ ] Imagens com `srcset`/WebP e `fetchpriority` corretos.
- [x] Criar um cartão OG 1200×630 e adicionar JSON-LD (Person + ProfessionalService).
- [x] Adicionar links de GitHub e LinkedIn no footer.

### Fase 1 — Posicionamento e copy (1–2 sessões)
- [ ] Reescrever o hero, a meta description e o título com foco no cliente.
- [ ] Criar a secção **Serviços**.
- [ ] Reescrever "Como trabalho", "Sobre" e "Contacto".
- [ ] Definir pt-BR ou pt-PT e uniformizar.
- [ ] Adicionar o FAQ.

### Fase 2 — Portfólio como prova (2–3 sessões, depende de material)
- [ ] Template de case study reutilizável.
- [ ] Case study do **sistema em Python** (mesmo em andamento: problema, arquitetura, screenshots ou GIF, roadmap).
- [ ] Case study do **ITED**.
- [ ] Substituir as prévias abstratas dos cards por screenshots reais (gerados com Playwright).
- [ ] Atualizar o `sitemap.xml` com as novas páginas.

### Fase 3 — Conversão e medição
- [ ] Formulário com serviço sem backend e mensagem de sucesso.
- [ ] Botão de WhatsApp (mobile) e CTA fixo discreto.
- [ ] Analytics respeitando a privacidade (GoatCounter ou Plausible) com eventos nos CTAs.
- [ ] Depoimentos de clientes ou parceiros assim que existirem (nunca inventados).

### Fase 4 — Escala
- [ ] Migrar para **Astro** (build estático + deploy por GitHub Actions) quando houver 3 ou mais case studies. Componentes, conteúdo em Markdown e zero JS por padrão.
- [ ] Versão em inglês (`/en/`) para clientes internacionais.
- [ ] Secção "Notas" ou blog (artigos curtos sobre automação com Python e IA) para SEO e autoridade.
- [ ] CI: Lighthouse CI (orçamento ≥ 95), verificador de links e html-validate em todas as páginas.

### Metas de qualidade
- Lighthouse ≥ 95 em Performance, Acessibilidade, Boas práticas e SEO.
- Peso da home < 400 KB; LCP < 2 s em 4G.
- Contraste AA em todos os textos.

---

## 5. Decisões confirmadas (28/11/2026)

- **Mercado:** todo o mundo (atualizado em 28/11/2026; antes Europa + Brasil). A página principal fica em português neutro (sem marcas fortes de pt-PT ou pt-BR) e ganha versão em inglês (`/en/`) para o resto da Europa, que deixa de ser "escala" e passa a ser prioridade da Fase 1–2. Considerar espanhol mais tarde.
- **Público:** pequenas empresas, startups, empresas, restaurantes, barbearias, academias, empreiteiros, eletricistas, prestadores de serviços e profissionais liberais. A copy deve usar exemplos concretos destes segmentos (agendamento, orçamentos, cardápio/menu, captação de pedidos via WhatsApp).
- **ITED:** modelo estrutural de landing page para empresas e profissionais de telecomunicações/ITED. Deve aparecer como **template por nicho**, o que abre uma oferta escalável: landing pages modelo por segmento (barbearia, restaurante, eletricista...).
- **Resultados DM-AOI:** proposta de semanas para minutos; 100+ propostas e ~50 obras em 2026; usado na BBIP (empresa onde David trabalha) e configurável para outras empresas do ramo. Código local: só descrição e capturas.
- **Sistema Python:** DM-AOI (`0xdavidmorato/ited-orcamentos`), app desktop de automação de orçamentos ITED. Case study principal; rascunho em [`case-study-dm-aoi.md`](case-study-dm-aoi.md).
- **Contactos:** e-mail, WhatsApp (+351 913 730 230) e GitHub.
- **Preço:** só "Pedir orçamento".

## 6. Estado

- [x] Fase 0: contraste do cartão "Na prática", logo em WebP (783 KB → 54 KB), favicon e apple-touch-icon com o monograma DM, fonte sem `@import`, cartão OG 1200×630, JSON-LD (Person + ProfessionalService), links no footer, ícones antigos removidos. A home agora transfere cerca de 140 KB.
- [x] Fase 1: novo hero e posicionamento, secções Serviços (3 ofertas), Projetos (DM-AOI em destaque + ITED, Tangle, DrinkDrips, Music), Processo, Sobre, FAQ e Pedir orçamento (formulário que abre o WhatsApp com a mensagem pronta, e-mail, GitHub), botão flutuante de WhatsApp, português neutro.
- [x] Fase 2 (parcial): case study `/projetos/dm-aoi/` com capturas reais do sistema geradas com dados fictícios.
- [x] Fase 1 publicada (PR #4, 28/11/2026).
- [x] Versão em inglês: `/en/` e `/en/projects/dm-aoi/`, seletor PT/EN, hreflang e sitemap com alternativas.
- [x] Versão em inglês publicada (PR #5).
- [x] Capturas reais de Tangle, SpeakFlow, DrinkDrips e Inglês com Música nos cards (renderizados localmente a partir dos repositórios); SpeakFlow adicionado como projeto; descrições corrigidas.
- [x] Captura do ITED e link público do SpeakFlow.
- [x] Case study do Tangle (PT e EN) com capturas da rede, de um conceito e de um quiz.
- [ ] Próximo: analytics, Google Search Console.
