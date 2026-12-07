---
id: design-system
titulo: "Design system"
tipo: documento-projeto
status: vigente (tokens fechados pela ADR-0020; valores do protótipo ainda a migrar para variáveis do Figma)
atualizado: 2026-12-07
---
# Design system

Este documento descreve o visual da Plataforma de Cursos a partir dos 16 protótipos do item 10 (8 telas em baixa e 8 em alta fidelidade). Os valores de cor, tamanho e espaçamento foram **estimados do protótipo**: medidos por amostragem de pixels nas imagens, sem acesso ao arquivo de origem. Onde o protótipo não define nada, o texto traz uma proposta, marcada no código-fonte por comentário `proposta`.

A direção visual foi confirmada pela [ADR-0020](adr/0020-design-system-institucional-confiavel.md) depois de comparada com duas alternativas ([pesquisa](pesquisas/design-referencias.md)). A seção 8 traz o que a decisão fecha e vale por cima das propostas das seções 1 a 6.

Fato extraído do cabeçalho do protótipo de alta fidelidade: o design system se chama "Institucional Confiável", usa Source Serif 4 e Inter e é baseado em shadcn/ui. [Fato]

Os protótipos de alta fidelidade foram medidos **em tema escuro**. Todo valor "estimado do protótipo" da seção 1.1 é, portanto, do tema escuro. O tema claro (seção 1.2) é o padrão dos protótipos e do DOCX; o escuro fica em `png/escuro/` (seção 6).

## 1. Tokens de cor

### 1.1 Tema escuro (estimado do protótipo)

| Token | Hex | Uso | Onde aparece |
|---|---|---|---|
| `bg` | `#101417` | fundo da página e dos campos | tela 1 (fundo e inputs) |
| `surface` | `#181D20` | cartões, linhas de módulo, cartões de KPI, tabela | telas 1 a 8 |
| `surface-raised` | `#222A2C` | bloco que envolve cada tela, bolha do tutor, tag "Aluno" | telas 2, 3, 8 |
| `border` | `#2B3033` | contorno de campos e cartões (estimado, 1 px) | telas 1, 5, 6 |
| `text` | `#FBFFFF` | títulos e texto principal | todas |
| `text-muted` | `#A1A6A9` | rótulos, metadados, cabeçalho de tabela | telas 1, 2, 7, 8 |
| `text-placeholder` | `#767A7B` | texto de exemplo em campo | telas 1, 5, 6 |
| `primary` | `#52A19B` | botão principal, link, progresso, linha do gráfico, opção marcada | telas 1, 2, 3, 4, 5, 6, 7 |
| `on-primary` | `#001E15` | texto sobre `primary` | telas 1, 2, 4, 5, 6 |
| `accent` | `#A59CDD` (texto) sobre `accent-bg` `#252142` | categoria do curso, perfil Instrutor, pergunta do Aluno no chat, carimbo "Aula 2 · 04:12" | telas 2, 3, 8 |
| `success` | `#8DBA9D` sobre `#1E3022` | status "Ativo"; variação positiva no KPI (texto `#8AB89B` sobre `surface`) | telas 7, 8 |
| `danger` | `#CE857F` sobre `#332323` | status "Bloqueado"; botão "Excluir" (texto e contorno) | tela 8 |
| `neutral-chip` | `#A3AFAF` sobre `#222A2C` | perfil Aluno | tela 8 |

Observações:

- O protótipo mostra um degradê `#56A09F` para `#978FE4` (primária para roxo) na miniatura do curso, tela 2. É capa provisória de curso, não token de interface.
- A paleta é um neutro frio quase verde-azulado com uma primária verde-água e um roxo de apoio. Não há cor de **aviso** no protótipo. <!-- proposta: aviso necessário para estados como "prazo do quiz" ou "senha fraca"; sugerido `warning` `#E3B341` no escuro, contraste 8,73:1 sobre `surface` -->
- Os valores acima têm precisão de amostragem de imagem JPEG: esperar diferença de 1 a 3 níveis por canal em relação ao design de origem.

### 1.2 Tema claro

Tema padrão: os protótipos e o DOCX usam este tema. Os tokens derivam dos escuros e passam em WCAG 2.1 AA.

| Token | Hex | Contraste (par) |
|---|---|---|
| `bg` | `#FFFFFF` | |
| `surface` | `#F4F6F6` | |
| `surface-raised` | `#E6EBEB` | |
| `border` | `#7A8285` | 3,92:1 sobre `bg`; 3,61:1 sobre `surface` (componente, mínimo 3:1) |
| `field-border` | `#6B7274` | 4,90:1 sobre `bg`; 4,52:1 sobre `surface` |
| `text` | `#14191B` | 17,73:1 sobre `bg`; 14,73:1 sobre `surface-raised` |
| `text-muted` | `#4B5557` | 7,67:1 sobre `bg`; 7,08:1 sobre `surface` |
| `text-placeholder` | `#6B7274` | 4,90:1 sobre `bg`; 4,52:1 sobre `surface` |
| `primary` | `#0F6E6A` | 6,07:1 sobre `bg`; 5,60:1 sobre `surface`; 5,04:1 sobre `surface-raised` |
| `on-primary` | `#FFFFFF` | 6,07:1 sobre `primary` |
| `accent` / `accent-bg` | `#5B4FB5` / `#EEEBFA` | 5,54:1 |
| `success` / `success-bg` | `#1F6B3A` / `#E3F2E8` | 5,63:1 |
| `danger` / `danger-bg` | `#A32B22` / `#FBE9E7` | 6,12:1 |
| `warning` / `warning-bg` | `#8A5A00` / `#FFF4D6` | 5,41:1 |
| `neutral-chip` | `#4B5557` sobre `surface-raised` | 6,38:1 |

A `primary` do escuro (`#52A19B`) é a variação clara de `#0F6E6A`. Sobre o fundo escuro `#101417`, `#0F6E6A` dá só 3,05:1 e reprova AA; `#52A19B` dá 6,11:1. Por isso cada tema tem a sua.

### 1.3 Contraste dos pares do protótipo (escuro)

Razão calculada pela fórmula de luminância relativa da WCAG 2.1. Mínimo: 4,5:1 para texto normal, 3:1 para componente de interface.

| Par (texto sobre fundo) | Razão | AA |
|---|---|---|
| `text` `#FBFFFF` sobre `surface` `#181D20` | 16,88:1 | passa |
| `text-muted` `#A1A6A9` sobre `surface` | 6,91:1 | passa |
| `text-muted` `#A1A6A9` sobre `surface-raised` `#222A2C` | 5,95:1 | passa |
| `primary` `#52A19B` sobre `bg` `#101417` (link, ícone) | 6,11:1 | passa |
| `primary` sobre `surface` | 5,61:1 | passa |
| `primary` sobre `surface-raised` | 4,83:1 | passa |
| `on-primary` `#001E15` sobre `primary` (botão) | 5,79:1 | passa |
| `accent` `#A59CDD` sobre `accent-bg` `#252142` | 6,11:1 | passa |
| `success` `#8DBA9D` sobre `#1E3022` | 6,42:1 | passa |
| `danger` `#CE857F` sobre `#332323` | 5,18:1 | passa |
| `text-placeholder` `#767A7B` sobre `bg` `#101417` | 4,27:1 | **falha** (texto) |
| `border` `#2B3033` sobre `surface` `#181D20` | 1,27:1 | **falha** (componente, mínimo 3:1) |

Duas falhas no protótipo: o texto de exemplo dos campos e o contorno dos campos. <!-- proposta: corrigir no tema escuro com `text-placeholder` `#8F9496` (6,03:1 sobre `bg`) e `border` de campo `#6B7274` (3,47:1 sobre `surface`, 3,78:1 sobre `bg`) -->

## 2. Tipografia

Estimado do protótipo (aparência das letras e legenda do próprio arquivo):

| Papel | Família | Peso | Tamanho estimado | Onde aparece |
|---|---|---|---|---|
| Título de página e de cartão | Source Serif 4 (serifada) | 600 a 700 | 17 a 20 px | "Entrar", "Novo curso", "Quiz — Módulo 1", "Turma — Fundamentos de Pesquisa", título do curso (tela 2, cerca de 20 px) |
| Valor de KPI | Source Serif 4 | 700 | 22 a 24 px | "128", "64%", "8,3" (tela 7) |
| Preço | Source Serif 4 | 700 | 17 px | "R$ 249,90" (tela 2) |
| Texto de interface | Inter | 400 a 500 | 12 a 13 px | corpo, campos, opções do quiz, bolhas do chat |
| Botão e título de seção | Inter | 600 | 12 a 13 px | "Entrar", "Matricular-se", "Progresso ao longo do período" |
| Rótulo de campo | Inter | 500 | 10 a 11 px | "E-mail", "Título", "Preço (R$)" |
| Cabeçalho de tabela | Inter, caixa alta | 600 | 9 a 10 px | "USUÁRIO", "E-MAIL", "PERFIL", "STATUS" (tela 8) |
| Etiqueta e carimbo | Inter | 600 | 9 a 10 px | categoria do curso, "Aula 2 · 04:12", status |

Altura de linha: cerca de 1,4 a 1,5 no texto corrido, estimado visualmente. Escala resultante: 10 / 12 / 13 / 17 / 20 / 24 px.

Os tamanhos são pequenos para leitura confortável: o protótipo é mostrado reduzido numa tela de pré-visualização e o texto de interface chega a 10 px. <!-- proposta: na implementação, corpo mínimo de 16 px (1 rem), rótulo 14 px, título de página 28 px, título de seção 20 px, KPI 32 px, altura de linha 1,5; fontes via `next/font` -->

## 3. Espaçamento e grid

Estimado do protótipo:

- Unidade base de 4 px; passos observados: 4, 8, 12, 16, 24.
- Cartão de formulário: padding interno de cerca de 24 px; largura de 220 a 420 px, centralizado em bloco largo (login, quiz, cadastro de curso e de quiz).
- Entre campos: cerca de 16 a 20 px; entre rótulo e campo: cerca de 4 a 6 px.
- Linhas de módulo e de usuário: altura de cerca de 40 px, vão de 4 a 8 px.
- Dashboard: três cartões de KPI em linha, com vão de cerca de 12 a 16 px, e gráfico de largura total abaixo.
- Aula: duas colunas, vídeo (cerca de 60%) e chat do Tutor de IA (cerca de 30%).
- Raio de borda: cerca de 6 a 8 px em campos e botões, 10 a 12 px em cartões, pílula total em etiquetas.

Breakpoints (RNF019, largura útil de 360 a 1920 px). São implementados no código, não nos protótipos, que mostram só a largura de computador e não usam `@media` de largura.

| Faixa | Largura | Comportamento esperado |
|---|---|---|
| mobile | 0 a 639 px | uma coluna; a aula empilha o chat do Tutor de IA abaixo do vídeo; a tabela de usuários vira lista de cartões |
| tablet | 640 a 1023 px | uma a duas colunas; chat do Tutor de IA ainda abaixo do vídeo |
| laptop | 1024 a 1439 px | layout dos protótipos: aula em duas colunas, dashboard com três KPIs em linha |
| desktop | 1440 px ou mais | mesmo layout do laptop, com largura máxima de conteúdo centralizada |

Os valores das faixas são uma proposta para o grupo confirmar na implementação.

## 4. Componentes

Todos vêm do protótipo de alta fidelidade, em tema escuro. Estados padrão: o que o protótipo mostra. Estados de foco, desabilitado e erro não aparecem em nenhuma tela.

<!-- proposta: para todo componente, foco = anel de 2 px `primary` com deslocamento de 2 px; desabilitado = 50% de opacidade e cursor bloqueado; erro = contorno `danger` e mensagem em texto abaixo do campo -->

### Botão
- **Primário**: fundo `primary`, texto `on-primary`, peso 600, raio pequeno. "Entrar" (tela 1, largura total), "Matricular-se" (tela 2), "Enviar respostas" (tela 4, largura total), "Publicar" (tela 5), "Salvar quiz" (tela 6).
- **Secundário** (contorno): fundo `surface`, texto `text`, contorno `border`. "Continuar assistindo" (tela 2), "Salvar rascunho" (tela 5), "+ Adicionar pergunta" (tela 6), "Bloquear" e "Desbloquear" (tela 8).
- **Destrutivo** (contorno): contorno e texto `danger`. "Excluir" (tela 8).
- **Ícone**: quadrado `primary` com seta de envio, no campo do chat (tela 3).
- No protótipo de baixa fidelidade o botão primário é branco sobre fundo cinza; só o de alta usa `primary`.

### Campo de formulário
Rótulo acima, campo com fundo `bg`, contorno `border`, texto de exemplo em `text-placeholder`. Variantes: texto e senha (tela 1), área de texto com alça de redimensionar (descrição, tela 5), seleção (categoria, tela 5), busca (tela 8). Na tela 5 os campos aparecem já preenchidos (por exemplo, título "Fundamentos de Pesquisa com Usuários" e preço "249,90") em cor de texto normal, não como texto de exemplo.
Link "Esqueci minha senha" em `primary`, tela 1. No rodapé do cartão de login, "Não tem conta? Criar conta", com "Criar conta" em `primary`.

### Cartão de curso e página do curso
Tela 2. Miniatura com degradê e ícone de reproduzir, etiqueta de categoria (`accent`), título em serifa, metadados ("Instrutor: Marina Alves · 8 módulos · 3h40 de conteúdo"), preço em serifa, "Matricular-se" e "Continuar assistindo". Abaixo, lista de aulas em linhas `surface`, com ícone de estado: concluída (círculo com visto), em andamento (triângulo), bloqueada (cadeado, com a palavra "Bloqueado"), e a duração à direita.
O protótipo traz uma página do curso, não uma grade de cartões de catálogo. <!-- proposta: cartão de catálogo reaproveita miniatura, etiqueta, título, instrutor e preço da tela 2, sem lista de aulas -->

### Player de aula
Tela 3. Área de vídeo 16:9 em `#151A1D` com triângulo de reproduzir ao centro; abaixo, título da aula ("2. Entrevistas de descoberta") e trilha ("Módulo 1 · Fundamentos de Pesquisa com Usuários"). Controles, barra de progresso, legenda e transcrição não aparecem. <!-- proposta: barra de controle com reproduzir/pausar, tempo, velocidade, legenda e tela cheia, operável por teclado; transcrição em painel recolhível -->

### Chat do Tutor de IA
Tela 3. Cabeçalho com avatar de sparkle, "Tutor de IA" e "Online agora". Pergunta do Aluno em bolha `accent-bg`, alinhada à esquerda; resposta em bolha `surface-raised`, com carimbo de origem em `accent` ("Aula 2 · 04:12", aula e momento do vídeo, conforme o UC001). Campo "Pergunte sobre esta aula..." e botão de envio na base. A resposta cita a origem no conteúdo da aula, que é o diferencial do produto (CONTEXT.md, seção 1). [Fato]

Estados do componente `Chat do Tutor v2` (decisão do G10, substitui o painel lateral, o cartão embutido e o chat à esquerda):
- **fechado**: botão pílula "Tutor de IA" com sparkle, canto inferior direito; é o estado ao abrir a aula.
- **convite**: depois de um tempo estudando, balão "Precisa de ajuda com esta aula? Pergunte ao Tutor de IA." e botão circular com sparkle.
- No tablet, o botão e o convite ficam no fluxo, abaixo do player (#214).
- **aberto**: janela com expandir e X; no desktop e no laptop ocupa uma coluna própria ao lado do vídeo, e no tablet fica no fluxo, logo abaixo do player. Não cobre o player nem a lista de aulas (#214).
- **expandido**: no desktop e no laptop, coluna própria de 480 px; no tablet, no fluxo abaixo do player.
- **telefone**: abre direto como chat em tela cheia (390x844); não há modo janela.
### Quiz
Telas 4 (responder) e 6 (cadastrar).
- Resposta: todas as questões na mesma página; cartão com título em serifa, indicador "X de N respondidas" com barra de progresso fina em `primary`, enunciado numerado, opções como linhas de contorno com botão de rádio; a marcada ganha contorno `primary` e fundo levemente esverdeado; "Enviar respostas" em largura total.
- Cadastro: campo "Título do quiz", bloco por pergunta com enunciado e alternativas, rádio para marcar o gabarito, aviso em verde "Gabarito marcado — alternativa 1", botões "+ Adicionar pergunta" e "Salvar quiz".

### Tabela
Tela 8. Linhas em `surface`, cabeçalho em caixa alta `text-muted`. Colunas: Usuário (avatar circular com iniciais e nome), E-mail, Perfil (etiqueta), Status (etiqueta) e uma última coluna de ações sem cabeçalho. O protótipo grafa "João Sliva" na segunda linha, provável erro de digitação. <!-- proposta: dar cabeçalho "Ações" à coluna (também visível só para leitor de tela) e corrigir para "João Silva" --> Etiquetas: Instrutor (`accent`), Aluno (`neutral-chip`), Ativo (`success`), Bloqueado (`danger`). Ações: "Bloquear" ou "Desbloquear" (secundário) e "Excluir" (destrutivo). Acima, busca por nome ou e-mail e seleção "Todos os perfis".
A coluna Perfil mostra um dos perfis do glossário; o ator "Administrador" não aparece nos dados de exemplo.

### Filtro de período, KPI e gráfico
Tela 7. Duas seleções no canto superior direito do cabeçalho: período ("Últimos 30 dias") e curso ("Todos os cursos"). Três cartões de KPI: rótulo, valor em serifa, variação em `success` com seta nos dois primeiros ("↑ 12% no período", "↑ 5 pts") e, no terceiro, "estável" em `text-muted`, sem seta. Gráfico de linha de `primary` com área preenchida e ponto final, título "Progresso ao longo do período" e intervalo "Aug 1 – Aug 30". O intervalo está em inglês, divergindo do restante da interface em português. <!-- proposta: formatar datas em pt-BR ("1 a 30 de ago.") -->
O gráfico não mostra eixos nem valores; só a forma da curva. <!-- proposta: rótulos de eixo e tooltip -->
Alternativa em tabela (UC007): o botão "Ver dados em tabela" troca o gráfico por uma tabela com os mesmos dados do período e do filtro, com cabeçalho e as colunas Data e Progresso %; o botão passa a ser "Ver gráfico" e desfaz a troca. A tabela mantém título e intervalo e cabe na largura do telefone, sem rolagem horizontal. No Figma é a variante `Visão=tabela` do `Gráfico de linha`.

## 5. Acessibilidade

Meta: WCAG 2.1 nível AA. O protótipo cobre pouco desta seção; o que é medido vem da seção 1.3 e o resto é proposta.

- **Contraste de texto**: 10 dos 12 pares medidos passam. Falham o texto de exemplo dos campos e o contorno dos campos (seção 1.3).
- **Cor não é o único indicador**: o protótipo já acompanha cor com texto ou ícone em status ("Ativo", "Bloqueado"), variação do KPI (seta) e aula (ícone de concluída, em andamento, bloqueada). [Fato]
- **Foco visível**: não aparece no protótipo. <!-- proposta: anel de foco de 2 px em `primary` em todo controle, contraste mínimo de 3:1 com o fundo -->
- **Teclado**: <!-- proposta: ordem de tabulação segue a ordem visual; opções do quiz navegáveis por setas; Esc fecha seleções abertas; envio no chat com Enter -->
- **Rótulos**: os formulários do protótipo já têm rótulo visível acima de cada campo, exceto a busca e o campo do chat, que usam só texto de exemplo. <!-- proposta: `aria-label` nesses dois campos; nunca usar placeholder como único rótulo -->
- **Aulas**: <!-- proposta: legenda em todo vídeo e transcrição em texto, como requisito de publicação da aula -->
- **Gráfico e tabela**: o gráfico do dashboard tem alternativa em tabela ("Ver dados em tabela", seção 4). <!-- proposta: `scope` nos cabeçalhos da tabela -->
- **Alvos de toque**: <!-- proposta: mínimo de 44 por 44 px em dispositivo móvel -->
- **Mensagens do Tutor de IA**: <!-- proposta: região `aria-live="polite"` para a resposta nova -->

## 6. Modo escuro

Os protótipos de alta fidelidade foram medidos em tema escuro (valores da seção 1.1). O tema claro (seção 1.2) é o padrão dos protótipos e do DOCX. O escuro fica em `png/escuro/` e é ativado com `?tema=escuro` na URL do protótipo. Os protótipos de baixa fidelidade são escuros, em tons de cinza. [Fato]

<!-- proposta: regras de troca de tema -->
- Tokens semânticos (`bg`, `surface`, `text`, `primary`…) como variáveis CSS; o tema muda trocando o conjunto de valores, nunca o nome do token.
- Padrão: seguir `prefers-color-scheme`; o Aluno, o Instrutor e o Administrador podem fixar a preferência (claro, escuro, sistema) em "Editar dados do perfil", e a escolha persiste.
- Aplicar o tema antes da primeira pintura, para evitar o lampejo do tema errado.
- Imagens e miniaturas de curso não mudam com o tema; o degradê da capa provisória fica fora dos tokens.
- Cada par de cor do tema claro e do escuro precisa passar na seção 1.3 antes de entrar no código.

## 7. Protótipos

Imagens em [especificacao/10-especificacoes-de-caso-de-uso/prototipos/](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/). Todos os valores deste documento vêm da alta fidelidade.

| Tela | Caso de uso | Alta fidelidade | Baixa fidelidade |
|---|---|---|---|
| 1. Login | UC005, Realizar login | [alta-tela1-login.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/alta-tela1-login.jpg) | [baixa-tela1-login.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/baixa-tela1-login.jpg) |
| 2. Página do curso | UC003, Matricular-se em curso | [alta-tela2-pagina-curso.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/alta-tela2-pagina-curso.jpg) | [baixa-tela2-pagina-curso.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/baixa-tela2-pagina-curso.jpg) |
| 3. Aula e chat com Tutor de IA | UC001, Conversar com Tutor de IA (também UC009) | [alta-tela3-aula-chat.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/alta-tela3-aula-chat.jpg) | [baixa-tela3-aula-chat.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/baixa-tela3-aula-chat.jpg) |
| 4. Responder quiz | UC002, Responder quiz | [alta-tela4-quiz.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/alta-tela4-quiz.jpg) | [baixa-tela4-quiz.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/baixa-tela4-quiz.jpg) |
| 5. Cadastrar curso | UC006, Cadastrar curso | [alta-tela5-cadastrar-curso.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/alta-tela5-cadastrar-curso.jpg) | [baixa-tela5-cadastrar-curso.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/baixa-tela5-cadastrar-curso.jpg) |
| 6. Cadastrar quiz com gabarito | UC004, Cadastrar quiz com gabarito | [alta-tela6-cadastro-quiz.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/alta-tela6-cadastro-quiz.jpg) | [baixa-tela6-cadastro-quiz.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/baixa-tela6-cadastro-quiz.jpg) |
| 7. Dashboard com filtro | UC007, Ver dashboard com filtro | [alta-tela7-dashboard.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/alta-tela7-dashboard.jpg) | [baixa-tela7-dashboard.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/baixa-tela7-dashboard.jpg) |
| 8. Gerenciar usuários | UC008, Gerenciar usuários | [alta-tela8-usuarios.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/alta-tela8-usuarios.jpg) | [baixa-tela8-usuarios.jpg](../especificacao/10-especificacoes-de-caso-de-uso/prototipos/baixa-tela8-usuarios.jpg) |

Os protótipos de alta fidelidade cobrem os fluxos dos casos de uso do item 10 (quadros da página Protótipo do Figma, exportados para `especificacao/10-especificacoes-de-caso-de-uso/prototipos/png/`). Os componentes deste documento seguem os mesmos tokens.

## 8. Decisões da ADR-0020

Valem por cima de qualquer `proposta` das seções anteriores. Pares calculados pela fórmula de luminância da WCAG; mínimo de 4,5:1 para texto e 3:1 para componente.

### 8.1 Tokens que faltavam

| Token | Claro | Escuro | Contraste |
|---|---|---|---|
| `warning` / `warning-bg` | `#8A5A00` / `#FFF4D6` | `#E3B341` / `#332B17` | 5,41:1 claro; 7,20:1 escuro (8,73:1 sobre `surface`) |
| `info` / `info-bg` | `#1F5FA8` / `#E4EEFA` | `#7DB3EE` / `#1B2A3D` | 5,49:1 claro; 6,61:1 escuro (7,73:1 sobre `surface`) |
| `ai` (Tutor de IA) | `accent` `#5B4FB5` | `accent` `#A59CDD` | igual ao `accent` |

### 8.2 Correções do escuro (seção 1.3)

- `text-placeholder` `#8F9496`: 6,03:1 sobre `bg`.
- `border` de campo `#6B7274`: 3,47:1 sobre `surface`.
- `primary` do escuro `#52A19B` e do claro `#0F6E6A` já passam; cada tema usa a sua.

### 8.3 Estados

- **Foco:** anel de 2 px em `primary`, deslocamento de 2 px, contraste mínimo de 3:1 com o fundo.
- **Desabilitado:** 50% de opacidade e cursor bloqueado; nunca o único sinal de estado.
- **Erro de campo:** contorno `danger` e mensagem em texto abaixo do campo, ligada por `aria-describedby` e `aria-invalid`.
- **Alvo de toque:** 44 por 44 px no mínimo (`alvo-minimo`). Vale para os botões de fechar de Modal, Alerta, Banner e Toast: a área clicável é de 44 por 44 e o ícone pode ser menor.

### 8.4 Escala para implementação

Corpo 16 px, rótulo 14 px, título de seção 20 px, título de página 28 px, KPI 32 px, altura de linha 1,5. Raio de 8 px em campos e botões, 12 px em cartões, pílula em etiquetas. Espaço e raio usam só a escala da coleção `Espaço e forma` do Figma (espaços 4, 8, 12, 16, 24, 32 e 48; raios 8, 12 e 999), sem valor fora dela; a lista com aba de status usa vão de 24 e recuo superior de 12. Fontes via `next/font`. Os tamanhos de 9 a 13 px do protótipo ficam como estimativa de imagem reduzida e não entram no código.

### 8.5 Feedback

| Componente | Quando usar |
|---|---|
| Toast | resultado de uma ação concluída (salvo, publicado, criado, bloqueado, excluído, matrícula realizada); texto curto; canto superior direito, abaixo do cabeçalho, em todos os dispositivos (largura 360; telefone 358, a 16 px da borda); fecha sozinho |
| Alerta e banner | informação permanente do estado da página (quiz já respondido, aula prévia, conteúdo em preparo) ou erro dentro do cartão de acesso (login) |
| Mensagem no campo | validação; nunca por toast nem por banner no topo |
| Modal pequeno (estilo Swal, 440) | bloqueio, falha que exige decisão, "não é possível" e confirmação destrutiva; centralizado na horizontal e na vertical sobre scrim que cobre o quadro inteiro; fecha pelo X no canto superior direito (não há botão "Fechar"); com dois botões que não são fechar, lado a lado em desktop, laptop e tablet e empilhados no telefone (ação positiva em cima, negativa embaixo, largura total, texto centralizado); no telefone 358; foco preso e fecha com Esc |
| Modal grande (720) | formulário ou resumo (novo quiz, nova aula, resumo do pagamento, recorte de capa) |

Cada um existe em `info`, `success`, `warning` e `danger` e leva ícone e texto além da cor. Nunca há rotação nem espelhamento de modal.

Telefone: linhas de tabela viram cartão (raio 12), com o status numa aba encaixada no canto superior direito (fundo da página, curva côncava) e botões 50/50 (um botão só ocupa 100%); o chip Prévia da linha de aula usa a mesma aba, e o cartão de usuário a usa também em tablet. Botões de ação de formulário (Publicar, Salvar rascunho) ficam empilhados e centralizados. Botões de avanço ficam à direita; o vídeo da aula é sempre 16:9, com tela cheia horizontal no telefone.

Quadro em paisagem: só o vídeo em tela cheia no telefone (844x390) e no tablet (1024x768), com o sufixo `paisagem` no nome (`UC009-FB-1c / telefone paisagem`) e o modo `Dispositivo` fixado. É a única exceção às larguras 1440, 1280, 768 e 390.

### 8.6 Fonte das telas

O Figma é a fonte dos tokens (variáveis nos modos Claro e Escuro) e das telas. As imagens do item 10 serão exportadas dele depois de finalizado; os HTML da seção 7 serão descartados nessa troca. O inventário e o status de cada tela ficam em [telas.md](telas.md).

### 8.7 Ícones

Biblioteca Phosphor, a mesma do código (`@phosphor-icons/react`). Peso `regular` por padrão; `fill` para estado ativo e de status (sucesso, aviso, erro, informação, concluído, tocando). Tamanho 16 px em botões e linhas, 20 px no chat e nos cabeçalhos, 24 px na biblioteca e nos modais; cor sempre por token (`text`, `on-primary`, `danger`), nunca fixa. No Figma há 57 ícones na página `Ícones`, em conjuntos `Ícone · <nome>` com a variante `Peso=regular|fill`, e todo componente com ícone expõe a propriedade `Ícone` (troca de instância), por exemplo no `Botão`. A logo do cabeçalho não é ícone da biblioteca. [Fato]

### 8.8 Movimento

O movimento é feedback, não decoração: confirma a ação, mostra de onde algo veio e para onde foi. Vale para o Figma (protótipo e vídeos) e para o código. [Inferência]

**Duração e curva**

| Uso | Duração | Curva |
|---|---|---|
| Foco, hover, alternância de estado (botão, campo, rádio) | 150 ms | `ease-out` |
| Ícone que muda (seta do menu girando, olho da senha), cartão que entra, menu e lista de opções | 200 ms | `ease-out` |
| Modal, drawer, toast entrando, troca de página | 300 ms | `ease-out` (saída em 150 ms, `ease-in`) |
| Spinner | 1 s por volta, em loop | linear |

Regras: nada acima de 300 ms em ação do usuário; nada que bloqueie a interação enquanto anima; entra desacelerando e sai mais rápido do que entrou. Modal: fundo escurecido com opacidade de 0 a 1 e caixa com opacidade e escala de 0,95 a 1. Toast: entra deslizando pela direita, fica 5 s e sai (a leitura do texto não pode depender do tempo; ver 8.5). Troca de página: dissolver em 200 ms, sem deslizar a tela inteira. [Inferência]

**`prefers-reduced-motion`**: com a preferência ativa, remover deslocamento, escala e rotação decorativa e manter só mudança de opacidade de até 150 ms ou troca instantânea; o spinner vira texto "Carregando" com o ícone parado. O Figma não simula a preferência, então a regra vale na implementação.

**Como passar ao código**

- Transição simples de estado (foco, hover, cor): CSS, com a duração e a curva da tabela.
- Entrada e saída de modal, toast, drawer e lista: Framer Motion (`motion`), no estilo que o próprio Figma gera. O `get_motion_context` do Figma devolve o trecho por nó, por exemplo para o spinner: `animate={{ rotate: [0, 360] }} transition={{ duration: 1, ease: "linear", repeat: Infinity }}`.
- Preferência do sistema: `<MotionConfig reducedMotion="user">` na raiz e `@media (prefers-reduced-motion: reduce)` no CSS puro.
- Não animar `width`, `height` ou `top` quando `transform` e `opacity` resolvem.

**O que o Figma faz** (testado em 2026-12-02 e 2026-12-03; detalhes em `.claude/skills/figma-senior/referencias/prototipo.md`)

- Animação por keyframes nos componentes (rotação, opacidade, translação, escala, cor, raio, espaçamento), com linha do tempo repetida; a instância herda a animação do componente e não se anima subcamada de instância.
- Protótipo: transições `DISSOLVE`, `MOVE_IN`, `PUSH`, `SLIDE_IN` (só em navegação) e `SMART_ANIMATE` entre estados com camadas de mesmo nome; toast fecha com `AFTER_TIMEOUT` e `CLOSE`.
- Limites: o PNG exportado é estático e o screenshot mostra só o repouso; o campo de texto não digita; o "check" desenhado do modal de sucesso vira sequência de estados.

**Animação aplicada na biblioteca** (6C, 2026-12-04; a animação vive no componente e as instâncias herdam)

| Componente | Movimento |
|---|---|
| Botão `carregando` (3 tipos) | ícone gira 360° em 1 s, linear, em loop |
| Esqueleto `texto` e `cartao` | opacidade 1, 0,45 e 1 em 1,5 s |
| Botão do Tutor e Chat `fechado` | ícone pulsa de 1 a 1,18 em 2 s |
| Toast (4 níveis) | ícone cresce de 0,5 a 1; texto entra 12 px da direita; fechar aparece por último, 0,6 s |
| Alerta, Banner, Modal, Estado vazio, Resultado do quiz, Bloqueio, Aviso de vídeo, Matrícula libera, Bolha | filhos entram em cascata (50 ms entre eles), 8 px para cima, opacidade 0 a 1, 300 ms; o disco do Modal cresce de 0,6 a 1 |
| Barra de progresso | preenchimento cresce em 0,8 s |
| Bolha `tutor-digitando` | três pontos pulsam em 1,2 s, defasados de 0,2 s |
| Chat do Tutor `convite` | botão entra com `BOUNCY`, balão sobe 8 px |
| Chat do Tutor `aberto` e `expandido` | cabeçalho, mensagens e barra de envio em cascata; cada bolha entra 0,2 s depois da anterior |
| Interruptor, Checkbox, Rádio | clique troca de variante com `SMART_ANIMATE` de 200 ms |

Limite: variante que é o próprio componente (Esqueleto `linha`) não aceita keyframe pela API (`Cannot write animations to product components`).

**Vídeos de evidência**: ao final do redesenho, o fluxo de cada área é exportado em MP4 (`export_video`) e guardado fora do Figma, porque a URL do Figma expira em até 7 dias; o endereço fixo é a Release `evidencias-figma-g11` do GitHub (quatro MP4, um por fluxo, tema Claro, gerados da página `Vídeos` do Figma, com 2,2 s por tela e fade de 0,3 s); ele entra nas referências do documento e, em alguns casos de uso, no início da especificação para mostrar como a interação funciona. [Inferência]

### 8.9 Biblioteca no Figma

Componentes consolidados na página `Componentes`, em quatro grupos (base, conteúdo, aprendizagem, dados e navegação). Pontos que o código deve espelhar:

- `Cabeçalho` tem a variante `Ativo` (Catálogo, Meus cursos, Dashboard, Usuários), e o link "Novo curso" do Instrutor.
- `Modal` aceita um item de formulário trocável (`Item do formulário`) e existe em 4 níveis e 2 conteúdos (texto, formulário).
- `Linha de aula` tem `Mostrar prévia`, que exibe a etiqueta "Prévia".
- Tabelas de gestão usam colunas proporcionais (preenchem a largura em vez de largura fixa), para o e-mail não quebrar.
- Sombras só pelos estilos `elevacao/1`, `elevacao/2` e `elevacao/3` (cartão, alerta e lista, modal); não há desfoque de fundo. O anel de foco é um retângulo de contorno (`anel-foco`), não uma sombra.
- `Modal` tem o eixo `Tamanho` (pequeno 440, grande 720) e `Campo` aceita ícone à esquerda (`Mostrar icone esquerdo` e `Icone esquerdo`, por troca de instância) e prefixo (`Mostrar prefixo`, "R$"); o recorte de imagem tem `Formato` (avatar, capa 16:9).
- `Linha de gestão` tem `Layout` (linha, cartão) e propriedades `Descrição`, `Status` e `Chip`; no cartão o status vai na borda superior direita e Editar e Excluir ficam 50/50. `Cabeçalho de gestão` usa as mesmas larguras da linha.
- Componentes novos: `Carrossel de KPI` (telefone, bolinhas de página), barras de filtro de tablet e de telefone, `Paginação` de telefone, `Chat do Tutor` v2 (estados fechado, convite, aberto e expandido; no telefone só abre como chat em tela cheia; o `Painel do Tutor` e o chat antigo foram eliminados), `Aba de status`, rótulo "Ordem: N" nos cartões de gestão, Swal com altura pelo conteúdo (sem botão, padding inferior menor), `Barra de ações do quiz` e `Matrícula libera` (duas colunas e empilhado). O cartão de curso horizontal foi descartado (telefone usa o vertical).
- `Modal` tem o botão X (`Mostrar fechar X`) e a variante `Tamanho=telefone` (358, botões empilhados); `Modal de recorte` tem variante de telefone; `Linha de usuário` tem `Estado` (ativo, bloqueado: botão Desbloquear e etiqueta `danger`); `Etiqueta` nunca preenche a largura (hug); `Botão` centraliza o texto; `Player de aula` mantém 16:9 e tem tela cheia nos quatro dispositivos.
- `Player de aula` tem o estado `tela-cheia` (paisagem, controles sobrepostos); `Linha de aula` tem `Layout` (linha, cartão).
- Alertas de estado dentro do `Chat do Tutor v2` (`Alerta info`, `Alerta warning`, `Alerta danger`, booleanos) substituem a bolha de erro; quando o convite passa de 8 s sem interação a pílula do Tutor vira só o ícone.
- No cartão de avaliações do UC010 (telefone), a nota média é um chip `accent` com o ícone Phosphor `star` (peso fill, propriedade `Mostrar estrela` da `Etiqueta`) e "4,6 · 12 avaliações" na mesma linha do título, sem aba de status (decisão do Lucas no G11).
- `Etiqueta` ganhou `Tipo=ai` (variáveis `cor/ai` e `cor/ai-bg`): usada no perfil Administrador; Aluno é `neutra` e Instrutor `info`.
- `Player de aula` em `tela-cheia`: controles em `cor/video-fg` (claro nos dois temas, nova variável), `area-video` sem proporção travada e 16:9 nos demais estados; o quadro UC009-FB-1c não tem cabeçalho.
- `Modal` tem as propriedades de texto `Título (telefone)` e `Texto (telefone)`, ligadas só às variantes `Tamanho=telefone`; nos cartões (`Linha de usuário`, `Linha de gestão`) a `Aba de status` e as etiquetas dela são instâncias expostas, então o texto do chip aparece como `Rótulo` na instância.
- `Gráfico de linha` tem os eixos `Tamanho` (largo, compacto) e `Visão` (gráfico, tabela); no `largo` o cabeçalho quebra linha quando título, intervalo e botão não cabem. O título do `Modal de recorte` (todas as variantes, inclusive a de telefone) é a propriedade de texto `Título`; o `Progresso do quiz` tem uma única propriedade de texto, `Indicador` ("X de N respondidas"); a barra de envio do `Chat do Tutor v2` arredonda os cantos inferiores com `raio/cartao`.
- O Swal "Notas preservadas" (UC004-A1-1) tem botão "Ver quiz", que leva ao quiz (`NAVIGATE`, `DISSOLVE` 0,2 s).

## Pendências para o grupo

- A tela 2 e a tela 5 mostram **preço** do curso ("R$ 249,90", "Preço (R$)"), e o CONTEXT.md manda não assumir pagamento. Decidir se preço é só informativo.
- As correções de contraste do escuro e o token `warning` foram aprovados na ADR-0020 (seção 8).
- O arquivo de origem passa a ser o Figma (seção 8.6); os hex das seções 1.1 a 1.3 continuam amostras de JPEG até a migração para variáveis.
