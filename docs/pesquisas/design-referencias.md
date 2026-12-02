---
id: pesquisa-design-referencias
titulo: "Pesquisa — referências de design (plataformas de curso, dashboards, chat de IA, design systems públicos)"
tipo: pesquisa
itens_template: [10]
areas: [A, B, C, D]
decisoes: [D5, D9]
fontes: []
relacionados: [design-system, adr-0005, adr-0009]
status: base da escolha do design system (a ADR da escolha sai depois da Fase 2)
atualizado: 2026-12-02
---
# Pesquisa — referências de design

Base para escolher o design system da Plataforma de Cursos antes de redesenhar as telas no Figma. Pesquisa feita em 02/12/2026 por três levantamentos paralelos (plataformas de curso; dashboards, formulários, modais e chat de IA; design systems públicos). Cada afirmação leva [Fato] (visto na fonte citada) ou [Inferência] (dedução para o nosso domínio). Valor que não foi confirmado em fonte primária aparece como **não verificado**. As URLs ficam nas seções; os itens novos não entram em [pesquisa/fontes.md](../../pesquisa/fontes.md) porque esse arquivo é só de mercado.

## 1. Resumo para decidir

1. **Paleta de marca.** Plataformas de curso vão de azul institucional (Coursera `#0056D2`, Khan `#1865F2`, Alura `#052FD3`) a roxo (Udemy `#A435F0`, Rocketseat `#8257E5`) e verde vivo (Duolingo, Ignite). Nenhuma usa teal como marca; o teal atual do projeto é diferencial de identidade, não convenção do nicho. [Fato]
2. **Tema escuro nativo** existe em Coursera, Khan, Alura, Rocketseat, shadcn, Radix, Material 3 e Atlassian; só GOV.BR e Udemy não o publicam. [Fato] O escuro bem-feito usa **tokens semânticos com par claro/escuro**, não inversão manual. [Inferência]
3. **Tipografia.** Predomínio de sans-serif geométrica ou neutra (Inter, Source Sans, Lato, Roboto, Plus Jakarta). Serifa só como destaque editorial (Udemy `SuisseWorks`, Claude Lora no corpo). O par atual do projeto (Source Serif 4 + Inter) é incomum no nicho e coerente com o tom institucional. [Fato] para as fontes; [Inferência] para a leitura.
4. **Raio.** A faixa dominante é 8 a 12 px em cards e controles, com pill (`9999px`) em chips e campo de chat. Valores vistos: shadcn 10 px, Rocketseat 10 px, Coursera 8 px, Khan 8 px, Atlassian 6 a 8 px, GOV.BR 8 px, M3 12 a 28 px. [Fato]
5. **Elevação.** Dashboards e design systems modernos preferem **borda de 1 px e contraste entre superfícies** a sombra pesada; sombra fica para o que flutua (modal, popover, menu). Linear, Vercel, shadcn, M3 (elevação tonal) e Atlassian convergem. [Fato]
6. **Tutor de IA.** Quatro padrões recorrentes: painel lateral ao lado da aula (Coursera Coach, Khanmigo, Artifacts), citação inline numerada com cartão de fonte (Perplexity, ChatGPT, Notion AI), chips de prompt no estado vazio (ChatGPT, Notion AI, Coursera) e bloqueio ou modo socrático em quiz avaliativo (Coursera, Khanmigo). [Fato] Combina com o diferencial da [ADR-0005](../adr/0005-tutor-de-ia-como-ator-sistemico.md): resposta ancorada na aula, com a fonte visível. [Inferência]
7. **Feedback.** Toast só para confirmação não bloqueante de ação do usuário; erro que exige ação vira mensagem persistente (`Note`, `Banner`, `br-message`) e erro de campo fica no campo (Vercel Geist, GOV.BR, shadcn `FieldError`). Modal bloqueante só para confirmação destrutiva ou configuração. [Fato] Isso define a biblioteca de feedback do Figma (Alerta, Toast, Modal de confirmação, Banner).
8. **Acessibilidade.** Referências com número verificável: Stripe mira 4,5:1 (texto) e 3:1 (texto grande e UI) por modelo perceptual; Coursera declara WCAG 2.2 AA; GOV.BR dá a regra da diferença de graus e alvo de 44 px; M3 exige alvo de 48 dp e 3:1 em componentes. [Fato] Meta do projeto: **WCAG 2.2 AA** nos dois temas, alvo de toque de 44 px, foco visível de 2 px e estado nunca só por cor.

## 2. Plataformas de curso

| Referência | Paleta (claro) | Tipografia | Raio e sombra | Padrão que importa |
|---|---|---|---|---|
| Coursera (CDS) | Azul `#0056D2`; escuro `#87B8FF`; neutros `#F2F5FA` a `#0D0F12`; sucesso `#197D12`, aviso `#8E4209`, erro `#C51E37` | Source Sans Pro, 16/14 px, pesos 400/600/700 | 2, 4, 8, 16, 24 px; sombra em duas camadas translúcidas (`rgba(15,17,20,.1)`) | Coach em painel lateral com marca de tempo do vídeo; chips de prompt; chat bloqueado em quiz avaliativo |
| Udemy | Roxo `#A435F0`, índigo `#5624D0`, cinza `#1C1D1F`; teal `#72D8BA` | Sans própria + `SuisseWorks` serifada | 4 a 24 px; `0 4px 12px rgba(0,0,0,.12)` | Card lateral fixo na página de curso; currículo em acordeão; painel do Instrutor com filtros |
| Alura | Azul `#052FD3`, ciano `#2BDEFD`, escuro `#131316` | encodeSans + Roboto | 8 px, 999 px | Tutor (Luri) em widget flutuante na aula; foco `:focus-visible` com recuo de 2 px |
| Khan (Wonder Blocks) | Azul `#1865F2`, escuro `#151521`; sucesso `#00A60E`, aviso `#FFB100`, erro `#D92916` | Lato, escala 12 a 36 px | 0, 1, 4, 8, 12, 24 px; sombras `0 2/4/8px` a 16% | Khanmigo socrático; domínio por níveis (Attempted, Proficient, Mastered) |
| Duolingo | Hex de marca só em fonte secundária (**não verificado** em fonte primária) | feather + DIN Next | 16 px em modal; botão com sombra `0 4px 0` | Trilha linear, ofensiva, "Explain my answer" após erro |
| Rocketseat | Roxo `#8257E5`, cinzas `#F5F5F7` a `#0B0B11`; sucesso `#1B873F`, aviso `#EB8A1D`, erro `#CC2937`, info `#6194F5` | Plus Jakarta Sans, Inter, mono | `--radius` 10 px; `0 4px 6px -1px #0000001a` | Player com módulos, marcação de conclusão e quiz ao fim do bloco |

Fontes: <https://www.coursera.org/about/brand>, <https://www.coursera.org/about/accessibility>, <https://www.udemy.com>, <https://about.udemy.com/accessibility-statement/>, <https://www.alura.com.br>, <https://github.com/Khan/wonder-blocks>, <https://blog.duolingo.com/hub/design/>, <https://www.rocketseat.com.br>, <https://github.com/rocketseat-education/05-design-system>.

Leitura: [Inferência] o player da Plataforma de Cursos pode seguir o desenho de duas colunas (aula + currículo) com o Tutor de IA em painel retrátil à direita, como Coursera e Khan; o quiz herda o bloqueio do chat durante avaliação, a confirmar com o grupo antes de virar requisito.

## 3. Dashboards, tabelas, formulários, modais e chat

| Referência | O que levar | Fonte |
|---|---|---|
| Linear | Superfícies escuras em degraus (`#08090A`, `#0F1012`, `#191D20`), borda fina, densidade alta; acento índigo `#5E6AD2` só em fonte secundária (**não verificado** na marca) | <https://linear.app/brand> |
| Vercel Geist | 10 escalas de cor, "desenhe cada borda uma vez", sombra translúcida; tabela Basic/Striped/Bordered/Interactive; modal com controle de foco; toast curto (até 6 palavras) e `Undo` de 5 a 10 s; quatro estados vazios (Blank slate, Informational, Educational, Guide) | <https://vercel.com/geist/colors>, `/table`, `/modal`, `/toast`, `/empty-state` |
| Stripe | Contraste calculado em espaço perceptual (4,5:1 e 3:1), numerais tabulares em métricas; tokens e hex só em fonte secundária (**não verificado**) | <https://stripe.com/blog/accessible-color-systems> |
| Notion | Páginas e blocos como modelo mental de Curso, Módulo e Aula; etiquetas suaves por perfil e status; hex todos de fonte secundária (a página de marca respondeu 401) | <https://www.notion.com/help/guides?role=ai> |
| shadcn/ui | Tokens semânticos em OKLCH claro/escuro, `--radius` 0,625 rem, blocos de dashboard, `Empty`, `Field*` ligados a `aria-invalid`, Sonner para toast; base do front atual | <https://ui.shadcn.com/docs/theming>, `/blocks`, `/docs/components/data-table`, `/empty`, `/sonner` |
| ChatGPT | Entrada em pill, chips de sugestão, botão "Sources" abaixo da resposta | <https://openai.com/brand/>, <https://chatgpt.com/overview/> |
| Claude | Cinza quente `#141413`/`#FAF9F5`/`#E8E6DC`, acento `#D97757`; citação ancorada em trecho do documento; painel lateral | <https://platform.claude.com/docs/en/build-with-claude/citations>, brand guidelines em `anthropics/skills` |
| Perplexity | Marcadores `[1]` `[2]` ligados a cartões de fonte; seletor de escopo; hex só em fonte secundária (**não verificado**) | <https://docs.perplexity.ai/home> |
| Notion AI | Chips de prompt inicial, ações Aceitar/Descartar/Regenerar | <https://www.notion.com/product/ai> |

Leitura: [Inferência] o Tutor de IA da Plataforma de Cursos pede (a) cartão de fonte com "Minuto 08:15" ou "PDF da aula, p. 3", (b) seletor de escopo "Esta aula" e "Todo o curso", (c) estado vazio com três chips ("Resumir esta aula", "Explicar o conceito X", "Gerar perguntas de revisão"). A tabela do Administrador segue a [ADR-0009](../adr/0009-listagens-na-url-e-paginacao.md) (estado na URL, paginação), no estilo Bordered + Interactive.

## 4. Design systems públicos

| Sistema | Paleta | Tipografia | Forma | Acessibilidade |
|---|---|---|---|---|
| Radix Colors/Themes | 12 passos por cor, claro e escuro; azul 9 `#0090FF` claro e `#369EFF` escuro; slate 12 `#11181C` | Fonte de sistema; escala de 9 passos de 12 a 60 px | Raio por fator, 6 níveis de sombra | Passos 11 e 12 desenhados para texto; passo 7 para foco |
| Tailwind | 50 a 950 por família; azul 500 `#3B82F6`, slate 950 `#020617`, green/amber/red 500 `#22C55E`/`#F59E0B`/`#EF4444` | `text-xs` 12 a `text-xl` 20 | `rounded-md` 6, `lg` 8, `xl` 12 px | Sem contraste embutido; cabe ao projeto |
| Material 3 | Papéis (26), primária `#6750A4` claro e `#D0BCFF` escuro; erro `#B3261E`; sem papéis de sucesso e aviso | 15 estilos, de 11 a 57 px | 4, 8, 12, 16, 28 dp; elevação tonal | Alvo 48 dp, 3:1 em UI |
| Atlassian | Tokens semânticos claro/escuro/alto contraste; marca `#1868DB`; sucesso `#1F845A`, aviso `#E2B203`, erro `#C9372C` | Atlassian Sans, corpo 14 a 16 px | 2, 4, 6, 8 px; borda 1 px, foco 2 px | WCAG nos três modos |
| GOV.BR DS | Escala 5 a 90; azul `#1351B4`; verde `#168821`, amarelo `#FFCD07`, vermelho `#E52207`; sem escuro padronizado | Rawline, escala Minor Third, base 16 (ou 14) | 4, 8, 16 px e pill | Diferença de 50 graus = 4,5:1; alvo 44 px; não depender só de cor |

Fontes: <https://www.radix-ui.com/colors>, <https://www.radix-ui.com/themes/docs/theme/typography>, <https://tailwindcss.com/docs/colors>, <https://m3.material.io/styles/color/roles>, <https://m3.material.io/styles/shape/shape-scale-tokens>, <https://atlassian.design/foundations/shape>, <https://atlassian.design/components/tokens/all-tokens>, <https://www.gov.br/ds/fundamentos-visuais/cores>.

Leitura: [Inferência] o `docs/design-system.md` já adota shadcn/ui; Radix Colors e Tailwind servem de **método de escala** (12 e 11 passos com papéis fixos), M3 e Atlassian mostram que sucesso e aviso precisam de tokens próprios (o M3 nem os traz), e a regra do GOV.BR pode virar checagem simples de contraste na biblioteca do Figma.

## 5. Divergências conferidas e lacunas

- **Radix `blue9`:** `#0090FF` e `#0091FF` aparecem em releases diferentes; usar a página oficial de cores no momento da cópia. Tailwind `amber`/`green`/`red` têm valores intermediários **não verificados**; só os degraus 50, 500 e 950 foram lidos.
- **Material 3:** `surface` aparece como `#FEF7FF` e `#FFFBFE` conforme a versão do baseline; não copiar sem escolher a versão.
- **Atlassian:** marca em `#1868DB` (renovada) e `#0C66E4` (anterior); aviso em `#F5CD47` e `#E2B203`.
- **Fontes secundárias** (não valem como [Fato] de marca): hex de Linear, Stripe, Notion, Perplexity, ChatGPT e Duolingo. Nenhum entra como token do projeto sem nova checagem.
- **Lacunas gerais:** toast, modal e estado vazio visual das plataformas de curso ficam atrás de login e não foram verificados; contraste, foco e alvo de toque aparecem em poucas fontes. O levantamento não mediu nada em aplicativo real.
- **Firecrawl** não foi usado; os levantamentos usaram busca web e leitura direta de CSS e repositórios.

## 6. O que isto não decide

Esta pesquisa não escolhe paleta nem fonte. A escolha é a Fase 2: três direções (o teal "Institucional Confiável" atual como controle), cada uma com paleta clara e escura, par tipográfico, raio e densidade, validadas por contraste e vistas na mesma tela de teste (Aula com chat do Tutor de IA). O resultado vira ADR própria.

## Ligações

- [Design system atual](../design-system.md)
- [Lacunas e diferencial](../../pesquisa/similares/lacunas-e-diferencial.md)
- [ADR-0005: Tutor de IA como ator sistêmico](../adr/0005-tutor-de-ia-como-ator-sistemico.md)
- [ADR-0009: listagens na URL e paginação](../adr/0009-listagens-na-url-e-paginacao.md)
- [Contexto do projeto](../../CONTEXT.md)
