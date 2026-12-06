---
id: estudo-design-ui-ux-venda
titulo: "Estudo — conceitos de design, UI, UX, venda e acessibilidade para revisão das telas"
tipo: pesquisa
itens_template: [10]
areas: [A, B, C, D]
decisoes: [D5, D8, D9, D14, D20]
fontes: [F94, F95, F96, F100, F101, F102, F103, F104, F105, F106, F107, F108, F109, F110, F111, F112, F113, F114, F115, F116, F117, F118, F119, F120, F121, F122, F123, F124, F125, F126, F127, F128, F129, F170, F171, F172, F173, F174, F175, F176, F177, F178, F179, F180]
relacionados: [design-system, telas, pesquisa-design-referencias, pesquisa-acessibilidade, adr-0005, adr-0009, adr-0014, adr-0020]
status: vigente
atualizado: 2026-12-06
---
# Estudo — conceitos de design, UI, UX, venda e acessibilidade para revisão das telas

Base conceitual para conferir as 8 telas da Plataforma de Cursos no Figma antes da exportação e da implementação. Complementa o [design system](../design-system.md), a [pesquisa de referências](design-referencias.md) e a [ADR-0020](../adr/0020-design-system-institucional-confiavel.md), sem contradizer nenhuma decisão vigente.

Convenção: **[Fato]** indica regra, métrica ou comportamento confirmado em fonte aberta listada em [pesquisa/fontes.md](../../pesquisa/fontes.md) (`F94`–`F96`, `F100`–`F129`, `F170`–`F180`) ou em decisão aprovada do repositório; **[Inferência]** indica aplicação ou recomendação derivada para a Plataforma de Cursos.

---

## 1. UI — hierarquia, ritmo, tipografia, contraste e estados

### 1.1 Hierarquia visual
- A hierarquia visual guia o olhar para o elemento mais importante da tela por meio de escala, cor, contraste e agrupamento espacial, reduzindo o esforço de leitura (F115). [Fato]
- Na Plataforma de Cursos, cada tela deve ter **uma ação primária dominante** em `primary` (`#0F6E6A` no claro, `#52A19B` no escuro), ações secundárias em contorno e ações destrutivas em `danger` (ADR-0020). [Fato] Quando dois botões competem com o mesmo peso visual (por exemplo, "Matricular-se" e "Continuar assistindo" na Página do curso), o Visitante ou Aluno hesita; apenas o botão coerente com o estado atual da matrícula deve carregar preenchimento sólido. [Inferência]

### 1.2 Espaçamento e ritmo (grade de 4 px)
- O Material Design 3 estrutura sua escala de espaçamento em base de 8 dp para manter ritmo previsível entre componentes e quebras de tela (F105). [Fato] O uso de microespaçamento interno em passos de 4 px acompanha a unidade base do design system do projeto. [Inferência]
- O design system do projeto adota unidade base de **4 px** (passos 4, 8, 12, 16, 24 px), raio de 8 px em campos e botões e 12 px em cartões ([design-system.md](../design-system.md), seções 3 e 8.4). [Fato]
- Na revisão das telas no Figma, todo espaçamento entre rótulo e campo (4–8 px), entre campos (16–20 px) e padding interno de cartão (24 px em desktop, 16 px no telefone) deve fechar em múltiplos de 4 px para evitar desalinhamentos ópticos na exportação e no CSS. [Inferência]

### 1.3 Tipografia (Source Serif 4 + Inter)
- **Source Serif 4** é uma fonte variável serifada com eixo de tamanho óptico (`opsz` de 8 a 60): em tamanhos grandes adota proporções mais condensadas e elegantes para títulos; em tamanhos menores abre os contramoldes e o espaçamento para manter legibilidade (F113). [Fato]
- **Inter** foi desenhada especificamente para telas digitais, com altura-x elevada que favorece a leitura de texto corrido e rótulos de interface em densidades altas (F114). [Fato]
- A ADR-0020 fecha a escala de implementação em **corpo 16 px, rótulo 14 px, título de seção 20 px, título de página 28 px, KPI 32 px e altura de linha 1,5**, reservando Source Serif 4 para títulos, valores de KPI e preço, e Inter para o restante da interface ([design-system.md](../design-system.md), seção 8.4). [Fato]
- Conferência crítica: eliminar vestígios dos tamanhos reduzidos dos protótipos antigos (9–13 px), manter `font-optical-sizing: auto` e usar algarismos tabulares em KPIs, duração de aula e preços para evitar salto horizontal em atualizações. [Inferência]

### 1.4 Contraste nos temas claro e escuro
- A WCAG 2.2 nível AA exige razão mínima de **4,5:1** para texto normal, **3:1** para texto grande (a partir de 24 px ou 18,66 px em negrito) (F101) e **3:1** para componentes de interface (bordas de campo, botões, indicadores de foco) e objetos gráficos relevantes (F102). [Fato]
- O GOV.BR DS adota o nível mínimo **AA (4,5:1)** de contraste para texto normal nas combinações de superfície e texto (F110); pela WCAG 2.2, o critério **1.4.1 Use of Color** (nível A) determina que a cor não seja o único meio visual para transmitir informação ou status (F100). [Fato]
- No tema escuro do projeto, as correções da ADR-0020 (`text-placeholder` `#8F9496` com 6,03:1 sobre `bg` e `border` de campo `#6B7274` com 3,47:1 sobre `surface`) precisam estar aplicadas em todas as telas escuras, inclusive em cabeçalhos de tabela e chips de status. [Inferência]

### 1.5 Estados de interface (vazio, erro, carregando e foco)
- Estados interativos (hover, foco, pressionado, desabilitado) precisam de distinção visual consistente sobre os containers nos dois temas (F106). [Fato]
- **Carregando (Skeleton screens):** esqueletos que espelham a estrutura da tela reduzem o tempo de espera percebido e constroem o modelo mental antes dos dados chegarem, sendo preferíveis a telas em branco ou spinners isolados em carregamentos de layout conhecido (F120). [Fato]
- **Estado vazio (Empty states):** telas ou listas sem dados nunca devem ficar em branco; precisam explicar por que estão vazias e oferecer um próximo passo acionável (F121). [Fato]
- **Erro e foco:** erro de campo fica junto ao campo (`danger` + mensagem textual); foco visível usa anel de 2 px em `primary` com deslocamento de 2 px ([design-system.md](../design-system.md), seção 8.3). [Fato]
- Na revisão do Figma, toda listagem (catálogo, módulos, aulas, quizzes, usuários, dashboard) deve ter variantes explícitas de **carregando**, **vazio** e **erro de carregamento** com ação de tentativa ou cadastro. [Inferência]

---

## 2. UX — fluxos por perfil, carga cognitiva, feedback e telefone primeiro

### 2.1 Fluxos por perfil e divulgação progressiva
- A **divulgação progressiva** mostra primeiro o essencial e adia opções secundárias ou avançadas para passos seguintes, evitando sobrecarga de escolhas em aplicações com múltiplos papéis (F122). [Fato]
- Os atores da Plataforma de Cursos têm objetivos distintos ([CONTEXT.md](../../CONTEXT.md), seção 2):
  - **Visitante:** descobre o curso, avalia prova e conteúdo e decide cadastrar-se ou entrar.
  - **Aluno:** retoma a aula, tira dúvida com o Tutor de IA, responde quiz e avalia o curso.
  - **Instrutor:** cria e organiza curso, módulos, aulas e quizzes com gabarito, e acompanha a turma no dashboard.
  - **Administrador:** filtra, bloqueia/desbloqueia e exclui usuários e acompanha indicadores globais.
- O cabeçalho deve expor apenas a navegação pertinente ao perfil ativo (`Ativo`: Catálogo, Meus cursos, Dashboard, Usuários e link "Novo curso" para o Instrutor, conforme [design-system.md](../design-system.md), seção 8.9), sem exibir controles de área protegida a perfis sem permissão. [Inferência]

### 2.2 Carga cognitiva
- Minimizar a carga cognitiva significa eliminar ruído visual, agrupar itens relacionados, reduzir o número de decisões simultâneas e evitar que o usuário dependa da memória de trabalho (F116). [Fato]
- Em aulas, o vídeo e o currículo já exigem atenção sustentada; por isso o chat do Tutor de IA inicia **fechado** no estado padrão ([design-system.md](../design-system.md), seção 4), preservando foco na aula até que o Aluno decida perguntar. [Inferência]

### 2.3 Feedback ao usuário (toast, Swal e alerta inline)
- A escolha do padrão de comunicação depende da urgência e da necessidade de ação: notificações passivas não urgentes (incluindo toasts efêmeros) não devem ser usadas para erros ou validações; mensagens de validação vinculam-se à ação ou entrada do usuário; notificações urgentes que exigem ação podem usar modais interruptivos (F117). [Fato] O componente *Message* do GOV.BR DS cobre avisos padrão e contextuais com botão opcional de fechar (F111). [Fato] Na Plataforma de Cursos, separar toasts efêmeros (confirmações curtas de ação concluída) de alertas persistentes na página (estado permanente ou indisponibilidade) evita perda de mensagens críticas. [Inferência]
- A tabela abaixo cruza a evidência (F109, F111, F117, F118) com a decisão fechada na seção 8.5 do [design-system.md](../design-system.md):

| Padrão | Função na Plataforma de Cursos | Erro comum a evitar na revisão |
|---|---|---|
| **Toast** | Confirmação curta de ação concluída (salvo, publicado, matrícula realizada, bloqueado, excluído); canto superior direito, fecha sozinho | Usar toast para erro de validação ou falha que exige correção (o usuário perde a mensagem quando ela some) |
| **Alerta / Banner inline** | Estado permanente da página (aula prévia, quiz já respondido, erro de credenciais no cartão de login, indisponibilidade do Tutor de IA) | Esconder estado persistente atrás de toast ou de modal bloqueante |
| **Mensagem no campo** | Erro de validação ligado ao campo por `aria-invalid` e `aria-describedby` | Jogar erro de campo apenas no topo da tela ou depender só de borda vermelha |
| **Modal pequeno (Swal, 440 px / 358 px telefone)** | Bloqueio, falha que exige decisão e confirmação destrutiva; fecha por `X` ou `Esc`, foco preso | Abusar de modal para confirmações triviais, criando habituação (F118) |
| **Modal grande (720 px)** | Fluxo contido de formulário ou resumo (resumo do pagamento simulado, recorte de capa, nova aula/quiz) | Empilhar modal sobre modal |

### 2.4 Ações destrutivas
- Diálogos de confirmação previnem erros graves apenas quando usados com parcimônia; se aparecem para toda ação rotineira, o usuário entra em piloto automático e clica sem ler (F118). [Fato]
- Alertas e diálogos de confirmação devem reservar-se a ações incomuns, destrutivas ou difíceis de desfazer (F118), com botões curtos de 1 a 2 palavras usando verbos ou locuções verbais ligados à ação, evitando "OK" como rótulo padrão (reservado a alertas puramente informativos) e destacando ações destrutivas visualmente (F109). [Fato] Na Plataforma de Cursos, adotar rótulos explícitos de verbo + objeto (como "Excluir usuário" ou "Bloquear acesso") com estilo `danger` reforça a clareza antes da confirmação. [Inferência]
- Na Plataforma de Cursos, a exclusão de usuário é lógica (`deleted_at`) e reversível, separada da anonimização definitiva ([ADR-0014](../adr/0014-exclusao-logica-e-anonimizacao.md)). [Fato] O texto do modal pequeno (Swal) em "Gerenciar usuários" deve deixar claro o efeito real da ação ("Bloquear" impede acesso imediato; "Excluir" desativa o cadastro preservando histórico de auditoria), mantendo distância visual entre a ação segura e a destrutiva. [Inferência]

### 2.5 Formulários longos
- Boas práticas de usabilidade em formulários exigem: coluna única para leitura linear, rótulos sempre visíveis acima do campo (nunca depender só de placeholder, que some ao digitar e sobrecarrega a memória), agrupamento lógico por seção, redução ao estritamente necessário e validação inline próxima ao campo (F119, F116). [Fato]
- Nas telas 5 (Cadastrar curso) e 6 (Cadastrar quiz com gabarito), separar blocos visuais (dados gerais, preço/categoria, capa; ou enunciado, alternativas e marcação de gabarito), manter botão "Salvar rascunho" separado de "Publicar" e confirmar visualmente qual alternativa está marcada como gabarito ("Gabarito marcado — alternativa N") evita publicação acidental incompleta. [Inferência]

### 2.6 Telefone primeiro (mobile-first)
- Em telas estreitas, o espaço limitado exige priorizar o conteúdo sobre os elementos de navegação e usar barra de navegação ou *tab bar* quando há poucas opções principais (até 5; acima disso fica difícil manter o alvo de toque), recorrendo a menu recolhido apenas quando há mais itens (F123), apoiado por divulgação progressiva para adiar opções secundárias (F122). [Fato] Na Plataforma de Cursos, adotar empilhamento vertical limpo e manter ações principais ao alcance do polegar reduz erro de toque e fadiga em telas de 390 px. [Inferência]
- A especificação define largura útil de 360 a 1920 px (RNF019), com protótipos em telefone de **390 px** ([design-system.md](../design-system.md), seções 3 e 8.5): linhas de tabela viram cartões com aba de status no canto superior direito e botões 50/50 (ou 100% se houver um só); botões de formulário empilham centralizados; vídeo permanece 16:9 com tela cheia horizontal; chat do Tutor de IA abre direto em tela cheia (390×844). [Fato]
- Na revisão das telas móveis, verificar que nenhum campo, preço, chip ou e-mail estoura a largura de 390 px, que toda etiqueta usa `hug` (nunca largura total) e que modais usam a variante de 358 px com botões empilhados (ação positiva em cima, negativa embaixo). [Inferência]

---

## 3. Venda e conversão — página do curso, pagamento simulado e convite do Tutor de IA

### 3.1 Página do curso como página de venda
- A página de produto é o ponto central de decisão: usuários abandonam quando informações essenciais ficam escondidas ou difíceis de localizar; o uso de abas horizontais para seções principais faz usuários perderem informações críticas (F125). [Fato]
- Em avaliações de produto, o **resumo de distribuição de notas** é amplamente usado pelos usuários para ter visão geral do produto (mais do que comentários isolados), e eles instintivamente clicam nas barras de estrelas tentando filtrar as avaliações por nota (F126). [Fato]
- Na Tela 2 (Página do curso), a estrutura deve responder em leitura vertical corrida, sem abas ocultas:
  1. **Promessa e contexto:** capa 16:9, etiqueta de categoria, título em Source Serif 4, Instrutor, quantidade de módulos e carga horária.
  2. **Prova:** nota média com ícone de estrela preenchido e total de avaliações (ex.: "4,6 · 12 avaliações", conforme seção 8.9 do [design-system.md](../design-system.md)) junto ao bloco de avaliações.
  3. **Preço e ação:** valor visível desde o início em Source Serif 4 (ex.: "R$ 249,90"), acompanhado do botão primário "Matricular-se" (para Visitante ou Aluno ainda não matriculado) ou "Continuar assistindo" (para Aluno já matriculado).
  4. **Bloco "O que a matrícula libera":** lista objetiva em duas colunas no desktop e empilhada no telefone (aulas em vídeo, materiais, quizzes com correção automática e Tutor de IA no contexto da aula), eliminando dúvida sobre o entregável e respeitando o escopo de `CONTEXT.md` (sem prometer certificado com validade legal).
  5. **Prévias e currículo:** lista de módulos e aulas com indicador claro de estado (concluída, em andamento, bloqueada e etiqueta `Prévia` nas aulas abertas), permitindo experimentar a didática antes da matrícula. [Inferência]

### 3.2 Clareza do pagamento simulado
- A taxa média de abandono de checkout gira em torno de 70%, fortemente impulsionada por custos inesperados, falta de transparência de preço total e fricção desnecessária antes da conclusão (F127). [Fato]
- Na Plataforma de Cursos, o pagamento da matrícula é **apenas simulado**, sem cobrança real ([CONTEXT.md](../../CONTEXT.md), seção 1). [Fato]
- Para alinhar conversão e honestidade acadêmica sem confundir o Visitante ou o Aluno:
  - O preço exibido na Página do curso e no modal grande de resumo do pagamento (720 px) deve coincidir exatamente, sem taxas surpresa.
  - O resumo do pagamento deve declarar explicitamente em alerta `info` que se trata de **matrícula com pagamento simulado (nenhuma cobrança real será feita)** e evitar pedir dados sensíveis reais de cartão.
  - Concluída a matrícula simulada, o sistema devolve toast de sucesso e atualiza a página para o estado matriculado ("Continuar assistindo" + aulas desbloqueadas). [Inferência]

### 3.3 Convite do Tutor de IA sem atrapalhar a aula
- Popups e sobreposições intrusivas que aparecem no meio de uma tarefa principal ou cobrem o conteúdo geram rejeição imediata e interrompem o fluxo do usuário (F124). [Fato]
- Novos usuários costumam ter dificuldade em entender o que um chatbot de IA generativa consegue fazer e como usá-lo; controles visíveis e exemplos de uso aumentam a descoberta das capacidades e reduzem o custo de interação (F128). [Fato] Na tela da aula, um convite contextual discreto que declara valor específico busca aumentar a descoberta do Tutor de IA sem exigir abertura automática da janela. [Inferência]
- Na Tela 3 (Aula), o `Chat do Tutor v2` resolve esse equilíbrio: inicia **fechado** (pílula no canto inferior direito), exibe o **convite** ("Precisa de ajuda com esta aula? Pergunte ao Tutor de IA.") apenas após um tempo de estudo, nunca cobre o vídeo 16:9 nem pausa a reprodução, e recolhe para o ícone simples após 8 s sem interação ([design-system.md](../design-system.md), seções 4 e 8.9). [Fato] Na revisão, conferir que o balão de convite tem botão de fechar ou dispensa natural e não sobrepõe controles do player no tablet ou no telefone. [Inferência]

---

## 4. Acessibilidade — WCAG 2.2 AA, alvo de 44 px, ordem de leitura e foco

### 4.1 Meta WCAG 2.2 AA e convergência de padrões
- A WCAG 2.2 é o padrão internacional de acessibilidade web do W3C (F100), adotado como referência em plataformas educacionais como a Coursera (WCAG 2.2 AA com legendas em todos os vídeos, F96) e fechado pela [ADR-0020](../adr/0020-design-system-institucional-confiavel.md) para a Plataforma de Cursos nos dois temas. [Fato]

### 4.2 Alvo mínimo de 44 × 44 px
- Na WCAG 2.2, o critério **2.5.8 Target Size (Minimum)** (nível AA) exige alvo mínimo de **24 × 24 CSS px** (com exceções de espaçamento e links inline) (F103), enquanto o **2.5.5 Target Size (Enhanced)** (nível AAA) sobe o alvo para **44 × 44 CSS px** (F100). [Fato]
- Sistemas de plataforma adotam metas ainda mais protetoras para toque: **44 × 44 pt** na Apple HIG (F108), **44 × 44 px** no GOV.BR DS (F112) e **48 × 48 dp** (com 8 dp de separação entre alvos) no Material 3 (F107). [Fato]
- A ADR-0020 adota **44 × 44 px** como mínimo do projeto ([design-system.md](../design-system.md), seção 8.3), atendendo com folga ao nível AA e igualando o AAA e o GOV.BR. [Fato] Na conferência do Figma, checar especialmente controles compactos: botão `X` de modais e toasts, botão de envio do chat, botões de rádio do quiz, controles do player, paginação e botões de ação em cartões móveis (área clicável expandida por padding mesmo quando o ícone mede 16–20 px). [Inferência]

### 4.3 Ordem de leitura e de foco
- O critério **1.3.2 Meaningful Sequence** (nível A) exige que a sequência de leitura determinável programaticamente corresponda ao sentido lógico do conteúdo, e o **2.4.3 Focus Order** (nível A) exige que a navegação por teclado siga uma ordem que preserve significado e operabilidade (F100). [Fato]
- Na revisão das telas, conferir que o layout visual de cima para baixo e da esquerda para a direita corresponde à ordem do DOM: cabeçalho -> conteúdo principal -> ações -> rodapé; em modais abertos, o foco entra no modal, fica preso nele e volta ao gatilho ao fechar; na tela da aula, o chat só entra na ordem de foco expandido quando aberto. [Inferência]

### 4.4 Foco visível e não encoberto
- O critério **2.4.7 Focus Visible** (nível AA) exige indicador de foco visível em toda interface operável por teclado (F100). [Fato]
- O critério **2.4.11 Focus Not Obscured (Minimum)** (nível AA, novo na WCAG 2.2) determina que o componente com foco de teclado **não pode ficar totalmente encoberto** por conteúdo fixo do autor — como cabeçalhos fixos, banners ou widgets flutuantes de chat (F104). [Fato]
- Na Plataforma de Cursos, o anel de foco tem 2 px em `primary` com deslocamento de 2 px e contraste mínimo de 3:1 ([design-system.md](../design-system.md), seção 8.3). [Fato] Na revisão, garantir margem inferior e `scroll-margin` suficientes nas telas com o botão flutuante do Tutor de IA (Tela 3) e cabeçalho fixo, para que nenhum botão ou link focado fique oculto atrás do cabeçalho ou da janela do chat. [Inferência]

### 4.5 Requisitos complementares consolidados da pesquisa de acessibilidade
- **Base legal (LBI art. 63) e autoria acessível (ATAG 2.0):** a LBI (art. 63, *caput* e § 1º; art. 68, § 2º) exige acessibilidade em sítios comerciais conforme diretrizes internacionais, símbolo de acessibilidade em destaque e formatos digitais reconhecíveis por leitores de tela (F170), e a ATAG 2.0 Parte B orienta ferramentas de autoria a apoiar a criação de conteúdo acessível (F180) [Fato] — aplicação à Área B e ao cabeçalho em [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md) (seções 1 e 2) [Inferência].
- **Legendas, transcrição e audiodescrição (SC 1.2.1–1.2.3, 1.2.5, 1.4.2):** videoaulas exigem legendas sincronizadas em WebVTT (legendas automáticas sem revisão humana não atendem à norma), transcrição textual acessível, audiodescrição quando há informação visual não narrada e player acessível com controle de volume/mudo (F171, F173, F174, F175, F176, F179) [Fato] — detalhes e lacunas de aula/autoria em [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md) (seção 3) [Inferência].
- **Leitor de tela, semântica HTML e WAI-ARIA (SC 1.1.1, 1.3.1, 2.4.1, 2.4.2, 3.2.6, 4.1.2, 4.1.3):** modais (`role="dialog"` / `role="alertdialog"`, `aria-modal="true"`), mensagens de status sem roubar foco (`role="status"` / `aria-live`), nomes acessíveis, *skip link*, `<title>` por página e alternativa textual a conteúdo não textual seguem WCAG 2.2, WAI-ARIA 1.2 e ARIA APG (F171, F177, F178) [Fato] — aplicação a toasts, streaming do Tutor de IA, gráficos e tabelas em [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md) (seções 4 e 6) [Inferência].
- **Movimento, temporização e `prefers-reduced-motion` (SC 2.2.1, 2.2.2):** animações automáticas com duração superior a 5 s em paralelo ao conteúdo exigem pausa/parada e limites de tempo devem ser ajustáveis (F171) [Fato]; no projeto, isso incide sobre o pulso do Tutor de IA, toasts de 5 s e `prefers-reduced-motion` ([design-system.md](../design-system.md), seção 8.8; [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md), seção 4) [Inferência].
- **Reflow, zoom, espaçamento e contraste não textual (SC 1.4.4, 1.4.10, 1.4.11, 1.4.12):** a WCAG 2.2 AA exige reflow sem rolagem bidimensional a **320 CSS px**, zoom de texto a **200%**, suporte a espaçamento de texto e contraste >= 3:1 em componentes e gráficos (em complemento à seção 1.4) (F102, F171) [Fato] — pendências de 360 vs. 320 px e `cor/video-fg` com *scrim* em [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md) (seção 5) [Inferência].
- **Alternativa a arraste (SC 2.5.7):** toda funcionalidade acionada por arraste exige alternativa de ponteiro único sem arraste, salvo quando essencial (F171, F172) [Fato] — aplicação ao `Modal de recorte` e à barra do player em [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md) (seções 2 e 4) [Inferência].
- **Entrada redundante e autenticação acessível (SC 3.3.7, 3.3.8, 1.3.5):** dados já fornecidos no processo não devem exigir redigitação e a autenticação não pode impor teste cognitivo sem alternativa ou apoio a preenchimento assistido e `autocomplete` (F171, F172) [Fato] — aplicação a login e cadastro em [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md) (seções 2, 4 e 6) [Inferência].

---

## 5. Chat do Tutor de IA em contexto

### 5.1 Padrões de chat contextual
- Em chatbots de IA generativa, controles de prompt (como *conversation starters* clicáveis e exemplos de tarefa junto ao campo de entrada) aumentam a descoberta de recursos, ajudam a superar a barreira de articulação e reduzem a digitação manual (F128). [Fato] Sinalizar explicitamente o contexto da aula atual e manter continuidade dentro da tarefa reduz atrito para o Aluno (em linha com assistentes educacionais como o Coursera Coach, F94, F95). [Inferência]
- Na Plataforma de Cursos, o Tutor de IA é ator sistêmico que responde com base no conteúdo da aula assistida ([ADR-0005](../adr/0005-tutor-de-ia-como-ator-sistemico.md)). [Fato] O estado vazio do chat deve trazer chips contextuais da aula (ex.: "Resumir esta aula", "Explicar o conceito principal", "Gerar perguntas de revisão") e o cabeçalho deve deixar claro o escopo ("Esta aula"). [Inferência]

### 5.2 Citações, explicabilidade e prevenção de falsa confiança
- Pesquisas sobre IA explicável (XAI) mostram que citações servem para ajudar o usuário a verificar respostas, mas explicações e citações **inexatas ou alucinadas** geram **falsa confiança** (usuários raramente clicam nos links e tendem a superconfiar só por vê-los); citações devem ficar visíveis, próximas à afirmação que sustentam e apontar diretamente para o trecho relevante da fonte (F129). [Fato]
- Cada resposta do Tutor de IA na bolha `surface-raised` leva carimbo de origem ancorado na aula em `accent` (ex.: `Aula 2 · 04:12` ou trecho do material da aula), permitindo ao Aluno saltar ao ponto exato do conteúdo e conferir a resposta ([design-system.md](../design-system.md), seção 4). [Inferência]

### 5.3 Modos de exibição e estados de erro no `Chat do Tutor v2`
- Em dispositivos móveis, widgets flutuantes ou painéis laterais estreitos tendem a prejudicar a leitura de respostas longas e disputar espaço com o teclado virtual; abrir o chat em **tela cheia** busca garantir espaço vertical, estabilidade do campo de entrada e controle de envio. [Inferência]
- O componente `Chat do Tutor v2` consolida os cinco estados no Figma ([design-system.md](../design-system.md), seções 4 e 8.9):
  - **Fechado:** pílula "Tutor de IA" com ícone sparkle no canto inferior direito (estado inicial ao abrir a aula).
  - **Convite:** balão contextual discreto + botão circular; após 8 s sem interação, recolhe para ícone.
  - **Aberto:** janela 360 × 520 px no canto inferior direito (desktop, laptop e tablet), com botões expandir e fechar (`X`).
  - **Expandido:** painel lateral direito sobreposto (480 px em desktop/laptop, 420 px em tablet) para leitura confortável de explicações longas e citações.
  - **Telefone:** abre diretamente em tela cheia (390 × 844 px), sem modo janela.
- **Falhas e limites:** indisponibilidade do Tutor de IA (fluxo alternativo previsto na [ADR-0005](../adr/0005-tutor-de-ia-como-ator-sistemico.md)), limite de perguntas ou aviso de contexto usam os alertas internos do componente (`Alerta info`, `Alerta warning`, `Alerta danger`) em vez de bolha de erro, acompanhados de `aria-live="polite"` para leitor de tela ([design-system.md](../design-system.md), seções 5 e 8.9). [Fato] [Inferência]

---

## 6. O que conferir em cada tela

Checklist verificável aplicado às 8 telas de [docs/telas.md](../telas.md), nos temas claro e escuro e nas quatro faixas de largura (1440, 1280, 768 e 390 px):

### Tela 1 — Login (UC005)
- [ ] Rótulos visíveis acima de "E-mail" e "Senha" (nunca só placeholder); contraste de borda (>= 3:1) e placeholder (>= 4,5:1) nos dois temas.
- [ ] Botão "Entrar" como única ação primária; links "Esqueci minha senha" e "Criar conta" com contraste >= 4,5:1 e alvo >= 44 px.
- [ ] Erro de credenciais em alerta inline dentro do cartão (nunca toast); erro de formato preso ao campo respectivo.
- [ ] Opção "Manter conectado" (ADR-0008) com checkbox >= 44 px de área clicável e anel de foco visível.
- [ ] (`L13`) Formulário sem CAPTCHA ou desafio cognitivo bloqueante, com botão de mostrar/ocultar senha >= 44 px e sem restrição a colar senha/gerenciadores anotada no fluxo.
- [ ] (`L07`) Cabeçalho ou rodapé exibe o símbolo de acessibilidade em destaque com link para declaração/atalhos (e *skip link* no topo anotado no Figma) (depende da seção 9, item 2, de [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md)).
- [ ] (`L06`) Cartão de login e ações não truncam nem geram rolagem horizontal em largura estreita (meta de reflow de 320 CSS px) ou com texto ampliado (depende da seção 9, item 6, de [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md)).

### Tela 2 — Página do curso (UC003)
- [ ] Hierarquia vertical sem abas ocultas: capa 16:9, categoria, título em Source Serif 4, metadados, nota média + total de avaliações, preço e CTA principal coerente com o estado da matrícula.
- [ ] Bloco "O que a matrícula libera" visível (duas colunas no desktop, empilhado no telefone) sem prometer certificado com validade legal.
- [ ] Currículo com ícones + texto de estado (concluída, em andamento, bloqueada) e etiqueta `Prévia` (aba de status no telefone).
- [ ] Modal grande (720 px / 358 px telefone) de resumo do pagamento declara explicitamente "pagamento simulado (sem cobrança real)" com preço idêntico ao da página.
- [ ] (`L11`) Botão `X` de fechar no modal grande de pagamento (e em eventuais Swals da tela) com área clicável/tocável >= 44 × 44 px (não 32 px).
- [ ] (`L04`, `L06`) Capa 16:9 não carrega informação essencial apenas em texto na imagem (ou prevê `alt` nas notas do Figma), e etiquetas/abas `Prévia` em `hug` não sobrepõem nem cortam títulos de aula em 320 CSS px (depende da seção 9, item 6, de [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md)).
- [ ] (`L07`) Cabeçalho/rodapé mantém o símbolo de acessibilidade em destaque e o ponto de ajuda na mesma ordem relativa das demais telas (depende da seção 9, item 2, de [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md)).

### Tela 3 — Aula e chat com Tutor de IA (UC001, UC009)
- [ ] Vídeo em proporção 16:9 com controles operáveis por teclado, legenda/transcrição acessível e tela cheia horizontal no telefone (`cor/video-fg` legível nos dois temas).
- [ ] `Chat do Tutor v2` inicia **fechado**; convite não cobre o player e recolhe para ícone após 8 s; abre em janela 360×520 (desktop/laptop/tablet), expande em 480/420 e abre em tela cheia 390×844 no telefone.
- [ ] Respostas exibem carimbo de origem na aula (`Aula N · MM:SS`); falhas usam `Alerta info/warning/danger` dentro do chat; estado vazio traz chips de sugestão.
- [ ] Foco de teclado nunca fica oculto atrás do botão flutuante do chat ou do cabeçalho fixo (WCAG 2.4.11).
- [ ] (`L03`) Player exibe controle de volume/mudo, ativação de legendas (`CC`) e painel recolhível de transcrição sincronizada (com previsão de audiodescrição quando aplicável).
- [ ] (`L05`) Nos PNGs e no Figma, a pílula fechada do chat não cobre a última linha da lista de aulas (margem inferior reservada) e a janela aberta (`360 × 520`) não encobre os controles à direita do player (`1x`, `CC`, tela cheia) nem linhas clicáveis.
- [ ] (`L10`) Barra de controles em `cor/video-fg` possui *scrim*/gradiente escuro sob os ícones e tempo (com hex documentado) garantindo contraste >= 3:1 / 4,5:1 sobre quadros claros do vídeo.
- [ ] (`L08`, `L12`) Campo e botão somente ícone do chat têm rótulo acessível anotado, a barra de progresso do vídeo oferece avanço sem arraste (clique direto/controles de passo) e o pulso do botão fechado do Tutor não permanece em loop infinito > 5 s.

### Tela 4 — Responder quiz (UC002)
- [ ] Barra de progresso, enunciado numerado e alternativas em coluna única com alvo >= 44 px e navegação por setas/teclado.
- [ ] Alternativa selecionada sinalizada por rádio preenchido + borda `primary` + fundo suave (nunca só por cor).
- [ ] Envio com validação inline para questão não respondida e resultado claro (acertos, nota e feedback por questão) sem depender de toast.
- [ ] No telefone, barra de ações do quiz respeita largura 390 px sem cortar rótulos.
- [ ] (`L08`) Enunciado e alternativas aparecem claramente agrupados por questão (espelhando `<fieldset>`/`<legend>` e `radiogroup`), com quadro ou anotação de estado de foco `anel-foco` visível.
- [ ] (`L06`, `L07`) Alternativas longas quebram linha sem truncamento nem rolagem horizontal em 320 CSS px (ou zoom 200%), e o cabeçalho/rodapé mantém o símbolo de acessibilidade em destaque (depende da seção 9, itens 2 e 6, de [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md)).
- [ ] (`L11`) Caso haja modal Swal (confirmação de envio ou saída), o botão `X` de fechar mede >= 44 × 44 px de área clicável.

### Tela 5 — Cadastrar curso (UC006)
- [ ] Formulário em coluna única agrupado por blocos (dados básicos, categoria/preço com prefixo `R$`, capa 16:9 com modal de recorte), espaçamento em múltiplos de 4 px.
- [ ] "Publicar" em botão primário e "Salvar rascunho" em secundário (empilhados e centralizados no telefone).
- [ ] Rótulos persistentes em todos os campos e validação inline abaixo do campo com erro; confirmação de salvamento/publicação em toast curto.
- [ ] Estados de carregamento (esqueleto/botão carregando) e saída com alterações não salvas protegida por modal pequeno (Swal).
- [ ] (`L04`, `L02`) Bloco da capa 16:9 inclui campo ou orientação para texto alternativo (`alt`), e os modais de aula derivados (UC015) preveem envio de legenda `.vtt`/revisão de transcrição e aviso sobre PDF acessível.
- [ ] (`L12`) `Modal de recorte` da capa 16:9 oferece controles de ponteiro único/teclado sem arraste (botões de zoom `+/-` e deslocamento/enquadramento).
- [ ] (`L11`, `L10`) Botão `X` do Swal de saída e do `Modal de recorte` mede >= 44 × 44 px, e os campos no tema escuro aplicam os tokens corrigidos (`#8F9496` placeholder e `#6B7274` borda).

### Tela 6 — Cadastrar quiz com gabarito (UC004)
- [ ] Separação clara entre enunciado, alternativas e rádio de marcação do gabarito; confirmação textual persistente "Gabarito marcado — alternativa N".
- [ ] Botão "+ Adicionar pergunta" (secundário) distinto de "Salvar quiz" (primário); remoção de pergunta ou alteração destrutiva protegida por Swal quando aplicável.
- [ ] Validação inline impede salvar pergunta sem enunciado, com menos de duas alternativas ou sem gabarito marcado.
- [ ] Modal Swal "Notas preservadas" (quando houver respostas anteriores) exibe botão "Ver quiz" e fecha por `X` ou `Esc`.
- [ ] (`L11`) Botão `X` no Swal "Notas preservadas" e no Swal de remoção, bem como rádios de gabarito e botões de remover alternativa/pergunta, mantêm área clicável >= 44 × 44 px.
- [ ] (`L08`) Campos repetidos de alternativas e ações por pergunta exibem rótulos claros e numerados (não só placeholder), com estado `anel-foco` previsto no Figma.
- [ ] (`L06`, `L10`) Em largura estreita (320 CSS px), a linha de alternativa + rádio de gabarito + ação de remover não sobrepõe nem corta texto, e o tema escuro usa os tokens corrigidos (`#6B7274` / `#8F9496`) (depende da seção 9, item 6, de [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md)).

### Tela 7 — Dashboard com filtro (UC007)
- [ ] Três cartões de KPI com valor em Source Serif 4 (32 px), variação com seta + texto (não só cor) e `Carrossel de KPI` com indicadores no telefone.
- [ ] Filtros de período e curso sincronizados com a URL (ADR-0009) e datas formatadas em português do Brasil (nunca em inglês como "Aug 1 – Aug 30").
- [ ] Gráfico com eixos, legenda/tooltip e alternativa textual ou tabela acessível dos dados; contraste >= 3:1 nas linhas e marcadores.
- [ ] Estados vazio (sem dados no período), carregando (esqueleto) e erro (banner inline com tentar novamente) desenhados.
- [ ] (`L09`) Controle visível no bloco do gráfico para alternar ou exibir a tabela alternativa de dados (ex.: "Ver dados em tabela") e variante de tooltip com contraste AA, dispensável por `Esc` e sem cobrir pontos adjacentes.
- [ ] (`L08`, `L11`) Filtros de período e curso possuem rótulo visível (não apenas valor selecionado) e os controles/indicadores do `Carrossel de KPI` no telefone respeitam alvo >= 44 × 44 px.
- [ ] (`L06`, `L07`) Cartões de KPI, filtros e eixos do gráfico não sofrem corte nem rolagem horizontal em 320 CSS px, e o cabeçalho/rodapé mantém o símbolo de acessibilidade em destaque (depende da seção 9, itens 2 e 6, de [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md)).

### Tela 8 — Gerenciar usuários (UC008)
- [ ] Tabela com colunas proporcionais (e-mail sem quebra irregular), cabeçalho "Ações" explícito, busca e filtro por perfil na URL e paginação obrigatória (ADR-0009).
- [ ] Etiquetas de perfil (`Administrador` em `ai`, `Instrutor` em `info`, `Aluno` em `neutra`) e status (`Ativo` em `success`, `Bloqueado` em `danger`) sempre em `hug` e acompanhadas de texto.
- [ ] No telefone e tablet, linha vira cartão com aba de status no canto superior direito e botões 50/50 com alvo >= 44 px.
- [ ] Ações "Bloquear/Desbloquear" (secundário) e "Excluir" (destrutivo) disparam modal pequeno (Swal) com verbo + objeto explícito e explicação compatível com exclusão lógica (ADR-0014), seguido de toast curto após confirmação.
- [ ] (`L08`) Campo de busca e filtro de perfil exibem rótulo visível (ou `aria-label` anotado no handoff, nunca só placeholder) e ações repetidas por linha trazem anotação de nome acessível único por linha (ex.: "Excluir João Silva").
- [ ] (`L11`) Botão `X` dos modais Swal de bloqueio/exclusão e controles de paginação mantêm área clicável/tocável >= 44 × 44 px.
- [ ] (`L06`, `L07`) Nos cartões móveis de usuário, a aba de status no canto superior direito não sobrepõe nome ou e-mail em 320 CSS px (ou zoom 200%), e o cabeçalho/rodapé exibe o símbolo de acessibilidade em destaque (depende da seção 9, itens 2 e 6, de [pesquisa/acessibilidade.md](../../pesquisa/acessibilidade.md)).

---

## Ligações

- [Design system](../design-system.md)
- [Inventário e status das telas](../telas.md)
- [Pesquisa — referências de design](design-referencias.md)
- [Pesquisa — acessibilidade (LBI e WCAG 2.2 AA)](../../pesquisa/acessibilidade.md)
- [Fontes da pesquisa](../../pesquisa/fontes.md)
- [ADR-0005: Tutor de IA como ator sistêmico](../adr/0005-tutor-de-ia-como-ator-sistemico.md)
- [ADR-0009: listagens na URL e paginação](../adr/0009-listagens-na-url-e-paginacao.md)
- [ADR-0014: exclusão lógica e anonimização separada](../adr/0014-exclusao-logica-e-anonimizacao.md)
- [ADR-0020: Design system Institucional Confiável](../adr/0020-design-system-institucional-confiavel.md)
- [Contexto do projeto](../../CONTEXT.md)
