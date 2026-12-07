# Changelog

Registro do caminho do documento de especificação da Plataforma de Cursos até a versão final. O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## Como ler as versões

- Cada versão corresponde a um documento enviado ao professor: `1.0.0` é a entrega do RA1 e `2.0.0` é a entrega do RA2.
- Um novo envio ao professor dentro da mesma entrega sobe a versão secundária (`1.1.0`).
- Um ajuste sem novo envio sobe a correção (`1.0.1`).
- Cada versão enviada recebe a tag anotada `vX.Y.Z` no commit que gerou o PDF e uma Release no GitHub com o texto da sua seção. Para fechar uma versão: mover as linhas de `[Não lançado]` para a seção nova com a data, criar a tag, criar a Release (`gh release create vX.Y.Z --verify-tag --notes-file <seção>`) e atualizar os links de comparação no fim deste arquivo.
- O PDF não fica no Git (`build/` é ignorado), então a tag é o único elo entre o arquivo enviado e o commit que o gerou.
- Todo pull request registra em `[Não lançado]` o que mudou e por quê, com o número do PR. Os grupos são Adicionado, Alterado, Corrigido e Removido.

## [Não lançado]

### Alterado

- `docs/telas.md` marca as telas como aprovadas, a estratégia de testes passa a vigente e `docs/ci-repo-codigo.md` usa `yarn`, porque o redesenho terminou e a implementação vai começar (#219).
- Backlog do TCC ganha a seção 6 com o adiamento das issues #181 (termos dos provedores) e #182 (verificação na implementação), porque as duas dependem de provedor escolhido e de código que ainda não existem (#213).
- Pesquisa de acessibilidade e estudo de design cruzados: o estudo ganha a seção 4.5 e itens de acessibilidade por tela ligados às lacunas L02 a L13; a pesquisa ganha a tabela de cruzamento, a lacuna L11 passa a exigir 44 px pela ADR-0020 e duas dúvidas novas para o grupo (reflow em 320 px e pulso do Tutor de IA), porque a pesquisa do #178 foi feita sem o estudo (#210).
- Linha 43 (M5) de `docs/pendencias-g8.md` volta a fazer parte da tabela, que estava quebrada por uma linha em branco (#200).
- Os PNG do item 10 passam a ficar em `prototipos/png/<dispositivo>/<UC>/` (claro) e `.../<dispositivo>/escuro/<UC>/`, com o laptop em `png/laptop/`, para a pasta dizer o dispositivo; as imagens dos itens 10 apontam para o novo caminho (#198).

### Adicionado

- Skill `design-conferencia` (`.claude/skills/design-conferencia/`) com scripts de varredura do Figma, paridade Claro x Escuro, alvos de 44 px e checklist de prints, e o relatório da primeira rodada (`docs/conferencias/2026-12-06-design.md`, 14 achados aguardando aprovação), porque a conferência final do design era manual e deixava passar modo de dispositivo errado, alvo pequeno e espaço fora de variável (#212).
- Pesquisa de interpretação jurídica (`pesquisa/interpretacao-juridica.md`) e ADR-0021 em status proposta, com opções e recomendação para base legal por dado, menores, agente de pequeno porte, Encarregado, carência de 30 dias e retenção de logs, porque esses pontos precisam de decisão do grupo e validação do professor antes de mexer em ROPA, RIPD e especificação (#211).
- Pesquisa regulatória da ANPD sobre IA generativa aplicada ao Tutor de IA (transparência, avisos ao Aluno, art. 20 da LGPD, RIPD e menores sob o ECA Digital e o Decreto nº 12.880/2026), com 12 lacunas e 6 pontos para o professor ou o jurídico (#208).
- Pesquisa regulatória da Lei do Software (Lei nº 9.609/1998, Decreto nº 2.556/1998) e das licenças das dependências e serviços da stack, com inventário de compatibilidade com produto fechado, lacunas e pontos para o professor ou o jurídico (#207).
- Pesquisa regulatória de acessibilidade (Lei Brasileira de Inclusão, WCAG 2.2 AA e normas correlatas) aplicada às telas, ao player e ao Tutor de IA, com lacunas e pontos para o professor ou o jurídico (#206).
- Pesquisa regulatória de direitos autorais do conteúdo dos Instrutores (LDA, Marco Civil e Tema 987 do STF) com lacunas e pontos para o professor ou o jurídico, e a `cdc.md` passa a constar do índice de `pesquisa/README.md`, onde faltava (#205).
- Estudo de conceitos de design, UI, UX, venda e acessibilidade (`docs/pesquisas/estudo-design-ui-ux-venda.md`, fontes F100 a F129) com lista do que conferir em cada uma das 8 telas, base da conferência final do Figma antes da implementação (#204).
- Pesquisa regulatória do Código de Defesa do Consumidor e do Decreto 7.962/2013 aplicados à matrícula, ao pagamento simulado e à página do curso, com 12 lacunas e 10 pontos para o professor ou o jurídico (#203).
- Vídeos de evidência do protótipo (E8): quatro MP4, um por fluxo, tema Claro, na Release `evidencias-figma-g11`, gerados por `export_video` a partir da página `Vídeos` do Figma (#202).
- `scripts/export_figma.py`: exporta os quadros da página `Protótipo` do Figma como PNG pela API REST (laptop claro e escuro versionados; desktop, tablet e telefone fora do git), com as listas `prototipos/estados-*.txt` como fonte dos nomes (#194).
- Rodada G11 do redesenho no Figma (página única `Protótipo` com os quatro fluxos, Escuro regerado por clone do Claro, aba "Nota média" no UC010 telefone, Swal "Notas preservadas" com "Ver quiz", UC009-FB-1c em tela cheia nos quatro dispositivos, etiqueta `ai`, alertas no Chat do Tutor, página `Componentes` reempacotada sem sobreposição) e atualização da seção 8.9 do design system e da skill `figma-senior`, porque a revisão do Lucas pediu esses ajustes (#194).
- Rodada G10 do redesenho no Figma (Tutor de IA final com estados fechado, convite, aberto e expandido, critérios de senha abaixo de "Nova senha", tema em uma linha, UC015-A1-1 igual ao formulário de criar, "Ordem:" nos cartões, página Componentes sem sobreposição) e issues de estudo (#195) e de skill de conferência (#196), porque a revisão G9 do Lucas pediu esses ajustes (#194).
- Rodada G9 do redesenho no Figma (Swal com X e botões empilhados no telefone, aba de status encaixada nos cartões, Chat do Tutor v2, Player 16:9 com tela cheia, recorte de telefone, UC015 com prévia do vídeo) e atualização das seções 8.5 e 8.9 do design system, porque a revisão G8b do Lucas pediu esses ajustes (#194).
- Rodada de ajustes G8 do redesenho no Figma (toast no canto superior direito, Swal centralizado com botões lado a lado, tablet e telefone refeitos, perfil do Instrutor, recorte de capa, Tutor de IA em dois modos) e regras de feedback na seção 8.5 do design system, porque a revisão do Lucas pediu padrão único de aviso e telas responsivas (#194).
- Pesquisa dos recursos do Figma (`docs/pesquisas/figma-recursos.md`) e skill `figma-senior`, com cinco testes no arquivo scratch, para gerar as telas por script sem tentativa e erro; fecha a pré-fase do redesenho no Figma (#194).
- Pesquisa de referências de design e ADR-0020 (D20), que mantém o design system Institucional Confiável, fecha os tokens `warning`, `info` e `ai`, as correções de contraste do escuro e as regras de estado e feedback, e define o Figma como fonte das telas, porque o sistema vinha de valores estimados de JPEG (#192).
- Inventário de telas em `docs/telas.md` (#192).
- Seções 8.7 (ícones Phosphor), 8.8 (movimento: duração, curva, `prefers-reduced-motion`, ponte para CSS e Framer Motion, vídeos de evidência) e 8.9 (biblioteca no Figma) no design system, e andamento do redesenho em `docs/telas.md`, porque o Figma ganhou animação por keyframes e a biblioteca precisa ficar espelhada no código (#194).

### Corrigido

- Pendências P01 a P04 da conferência de design: o dashboard ganha a visão em tabela (UC007 no item 10, design system, Figma e PNG), o gráfico largo deixa de cortar o botão, o título do recorte e o indicador do quiz viram propriedades de texto e a janela do Tutor de IA fecha os cantos, porque o botão “Ver dados em tabela” não tinha comportamento definido e os componentes exigiam ajuste manual nas instâncias; o cabeçalho do dashboard no desktop volta a alinhar o menu à direita e a varredura passa a acusar esse desalinhamento (#217).
- Achados C01 a C14 da conferência de design corrigidos no Figma e refletidos no design system, nas skills `figma-senior` e `design-conferencia`, no item 10 e nos PNG, porque as telas contrariavam o alvo de 44 px, a paginação da ADR-0009, a opção «manter conectado» da ADR-0008 e a escala de espaço e raio; as pendências estão no relatório da conferência (#215).

### Removido

- Os 24 protótipos HTML e `scripts/render_prototypes.py`: as capturas do item 10 passam a vir do Figma, e o passo de CI que validava a lista de capturas saiu do workflow `docs` (#194).

## [2.0.7] - 2026-11-26

### Alterado

- Tabelas do item 15 na largura útil inteira da paisagem e diagramas de sequência do item 14 com altura máxima de 16,8 cm, o que leva o documento de 294 para 276 páginas, porque as últimas linhas de cada caso de uso iam sozinhas para uma página e o diagrama inteiro para a seguinte (#189).

### Corrigido

- Links curtos da Fonte (`docs/f`) apontam para `v2.0.7`, a versão que acompanha este documento (#189).

## [2.0.6] - 2026-11-26

### Alterado

- Telas de protótipo do item 10 em 90% dos 15 cm e fim da quebra forçada antes das figuras em paisagem do item 13, o que leva o documento de 307 para 294 páginas, porque várias páginas ficavam pela metade por faltarem poucos pontos para a figura seguinte caber (#188).

### Corrigido

- Links curtos da Fonte (`docs/f`) apontam para `v2.0.6`, a versão que acompanha este documento (#188).

## [2.0.5] - 2026-11-26

### Adicionado

- Lista de abreviaturas e siglas (NBR 14724) antes da lista de ilustrações, lida de `especificacao/00-siglas.md`, porque o documento usa muitas siglas sem definição reunida (#187).

### Alterado

- Item 15 em seções paisagem, com colunas mais largas nas tabelas de teste, porque as cinco colunas quebravam demais em retrato (#187).

### Corrigido

- Links curtos da Fonte (`docs/f`) apontam para `v2.0.5`; estavam em `v2.0.3` e abriam os diagramas da versão anterior (#187).

## [2.0.4] - 2026-11-26

### Corrigido

- Referências corrigidas após verificação página a página: links da ANPD, ISO e edX, preços e contagens das fichas de concorrentes, o "até 63%" da Udemy sem fonte e afirmações técnicas contrariadas pela documentação oficial, para toda citação ser rastreável antes do envio (#185).
- ROPA passa a citar o cookie `__Secure-refresh`, como a ADR-0008 retificada, porque restava o nome antigo `__Host-refresh` (#175).
- Área D alinhada à auditoria #164 e à revisão LGPD: `audit_logs` com chave composta, `videoTimestampSeconds` e reserva de crédito no Tutor, UC008 e UC018 pelos Services da Área A, notas de retenção nas ADR-0014 e ADR-0016 e fim da promessa de "nenhuma PII", para o modelo ser criável no PostgreSQL 16 e o texto não prometer o que o fluxo não cumpre (#174).
- Área C alinhada à auditoria #164: `quiz_answers` guarda snapshot do enunciado e do gabarito, UC002, UC003, UC009 e UC010 ganham os fluxos que os TCs já testavam e o módulo Learning lê cursos por `CourseQueryService`, para o resultado do quiz não mudar depois de uma edição e as fronteiras da ADR-0018 valerem (#173).
- Área A alinhada à auditoria #164 e à revisão LGPD: cookie de refresh passa a `__Secure-refresh` (o prefixo `__Host-` exige `Path=/`), Services públicos do módulo Auth, TC274 a TC276 e RNF026 a RNF028, para a sessão funcionar no navegador e o módulo Admin parar de usar Repositories da Área A (#172).
- Ajustes menores da auditoria #164 e revisão LGPD: PRD, critério C14.1, ADR-0009 e SDD alinhados às fontes e às ADRs 0017 e 0019, e entram `pesquisa/lgpd.md`, ROPA, RIPD e canal do Encarregado com RNF023 a RNF025, porque o projeto não registrava como trata dados pessoais (#171).
- Área B alinhada à auditoria #164: UC004 e modelo 12-B passam a dizer que editar o quiz não altera tentativas já feitas, `durationSeconds` entra em `StoredFileDTO` e `CourseQueryService` evita que o módulo Learning use `CourseRepository` direto, para os itens 10, 12, 13 e 14 não se contradizerem (#170).
- Diagramas dos itens 4, 9, 11, 12, 13 e 14 ajustados às regras do projeto (setas ligadas e retas, legenda no RA1, caixas tracejadas, métodos do item 13 nas sequências, regra do `alt`, `.puml` sincronizados com o gerador), porque a revisão de 2026-11-24 achou desvios das ADR-0012, 0013, 0014 e 0015 (#163).
- CONTEXT.md passa a listar as ADRs 0007 a 0010 e US003 e US009 ficam Must Have, alinhadas ao RF001 e ao RF006, para o contexto e a prioridade baterem com as fontes (#163).

### Removido

- Opção `--pdf` do `scripts/build_doc.py`, porque o documento sai só em DOCX e o PDF é gerado à mão (#163).

## [2.0.3] - 2026-11-22

### Corrigido

- Diagramas 12-C (modelo de dados) e 13-D (tutor e analytics) com layout ajustado e PNG reexportado, porque o PNG precisa refletir a fonte `.drawio` (#161).

## [2.0.2] - 2026-11-22

### Alterado

- Diagramas dos itens 12 e 13 padronizados: cores por papel, legenda única com cabeçalho escuro e tipos de linha, notas em amarelo, setas ortogonais retas e legendas e notas no espaço livre, porque os formatos divergiam entre áreas e a leitura ficava ambígua; a Fonte das figuras passa a usar link curto do GitHub Pages (#158).

## [2.0.1] - 2026-11-22

### Alterado

- Diagramação e ABNT no documento: cada área dos itens 12 a 15 em página própria, "TAM." no dicionário, Fonte com link do PNG sob cada figura, Lista de Ilustrações, citações autor-data, Referências e siglas por extenso, a pedido do grupo antes do envio (#155).

## [2.0.0] - 2026-11-22

Entrega do RA2: itens 12 a 15 (modelo de dados, diagramas de classes, diagramas de sequência e casos de teste) das Áreas A a D, com a revisão cruzada final aplicada.

### Adicionado

- Revisão cruzada final do RA2 em `entregas/ra2-revisao-cruzada.md`: quatro modelos revisaram o projeto inteiro e o consolidado tem 35 achados conferidos e aprovados pelo grupo, para corrigir antes do envio ao professor (#152).
- Área B (Autoria do instrutor), itens 12 a 15 do RA2: modelo de dados em PostgreSQL e snake_case com exclusão lógica e materiais da aula, classes negocial e de implementação, sequências de UC004, UC006, UC014 e UC015 com cancelamento e arquivamento, e casos de teste TC091 a TC118; ajustes nos itens 6, 7 e 10 (RF004 e US006 com material complementar, cancelamento em UC004, UC006, UC014 e UC015) (#141).
- Área C (Aprendizagem do aluno), itens 12 a 15 do RA2: matrícula com 0..* pagamentos, progresso, tentativa de quiz com rascunho (`draft`/`submitted`) e avaliação; classes com `LearningMetricsService` para o dashboard da Área D (ADR-0018); sequências de UC002, UC003, UC009, UC010, UC019 e UC020; casos de teste TC151 a TC197, com concorrência, nova tentativa de pagamento e paginação trazidos da branch `docs/tasks-lucas-bruno` (#141).
- Área D (Tutor de IA, analytics e administração), itens 12 a 15 do RA2: conversas, mensagens, créditos extras do Tutor de IA e auditoria particionada; classes, sequências de UC001, UC007, UC008, UC016 e UC018 e casos de teste TC211 a TC272; RF020, US022 e RNF022 (créditos extras) e RNF016 com o arquivamento da auditoria (#141).
- `CHANGELOG.md`, a regra de registrar toda mudança (`AGENTS.md`, `CONTRIBUTING.md` e template de PR) e o job `changelog` no CI, para que o caminho do documento até a versão final fique registrado e nenhum PR entre sem a sua linha (#127).
- `scripts/drawio-seqgen/` (gerador de diagramas de sequência e ícone de tipo do item 13), `entregas/ra2-analise-do-professor.md` (pontos do professor para os itens 12 a 15 das Áreas B, C e D) e o comando `/review-saas-cursos`, para que ferramentas e orientação usadas pela Área A estejam no repositório e não só na máquina de um integrante (#136).
- Rubrica do RA2 (Canvas) e as planilhas `Rubricas TCC 1` e `Rubricas TCC 2` em Markdown (`entregas/ra2-rubrica-canvas.md`, `rubricas-tcc-1.md`, `rubricas-tcc-2.md`), para o grupo desenvolver e revisar com os critérios do professor à mão (#138).
- ADRs 0014 a 0018: exclusão lógica com anonimização separada, nomes por camada (banco em snake_case, API em camelCase), retenção de logs e auditoria, core em PostgreSQL 16 e core como monólito modular, para fechar as pendências das Áreas B, C e D do RA2 (#141).

### Alterado

- CI e CONTRIBUTING aceitam todos os tipos do Conventional Commits (`style`, `perf`, `build` e `revert` além dos anteriores), para cada commit levar o tipo que melhor descreve a mudança (#152).
- Nota do quiz (UC002 R-2), decisão do grupo: acertos sobre o total vezes 100, de 0,00 a 100,00, com 2 casas e arredondamento meio para cima; o TDD passa a `Enrollment` 1 para 0..* `Payment` (#141).
- Diagramas dos itens 13 e 14 das quatro áreas: ícone pelo papel (Repository como entidade), cor de cabeçalho por papel e legenda, e PNG das sequências exportado em escala 1.5 para não cortar, depois de conferência visual dos 41 PNGs (#141).
- Contexto do projeto e pesquisa de listagens: registro das decisões vigentes ADR-0014 a ADR-0018 em `CONTEXT.md` (seção 4) e nota em `docs/pesquisas/sessao-e-listagens.md` sobre a alteração do parâmetro de paginação para `perPage` (ADR-0015) (#141).
- Diagramas de classes da Área A (item 13): repositório `UserRepository` com métodos de paginação e administração (UC008/UC018), `JwtGuard` com `revoke` na blocklist Redis (ADR-0008), declaração do enum transversal `ErrorCode` e classe `ApiException` (TDD 3.1), cores por papel com legenda e alinhamento aos critérios visuais (#141).
- Modelo de dados da Área A (item 12): tabelas e colunas em snake_case e tipos PostgreSQL (ADR-0015, ADR-0017), `deleted_at` em tabelas de negócio e anonimização separada com índice parcial único em `email` (ADR-0014), perfil de instrutor vazio ao promover (TC236) e diagrama redesenhado (#141).
- TDD e SDD: core em PostgreSQL 16 (ADR-0017) e monólito modular (ADR-0018), blocklist no Redis nesta sprint (ADR-0008), paginação `perPage` e envelope camelCase (ADR-0015), novas rotas de administração (UC008/UC018), upload de vídeo e material via API/`media-service` (B2, B4) e cota horária com créditos extras simulados no Tutor de IA (#141).
- Tags e Releases `v1.0.0`, `v1.1.0` e `v1.2.0`, links de comparação e o passo a passo de fechar versão, para ligar cada envio ao professor ao commit que o gerou (#140).
- `entregas/ra2-tarefas.md` registra o que a Área A ensinou (tipo do elemento no item 13, gerador e `alt` no item 14, cenário negativo por regra e TC091 no item 15), para as Áreas B, C e D seguirem o mesmo padrão (#133).
- Diagramas dos itens 12 a 14 da Área A refeitos em draw.io, com a ADR-0013 no lugar da ADR-0011, para manter o leiaute sob controle e usar uma ferramenta só no documento; diagramas de classes com o tipo do elemento num círculo (C, A, I, E); os de sequência gerados com um estilo único (#131).

### Corrigido

- Revisão cruzada final, parte geral: índices dos itens 12 a 15, US022 e RF020 rastreados nos itens 7 e 9, ADR-0019 com o upload pela API, TDD e matriz de cobertura refeitos a partir dos itens 12, 13 e 15, e tabela de testes do RA1 marcada como histórico, para o documento não contradizer a si mesmo na entrega (#152).
- Revisão cruzada final, Área A: login com conta excluída ou anonimizada em 401 genérico, tipos PostgreSQL no modelo, `User` abstrata, `UserFiltersDTO` e fluxos do UC005 em `alt` (#152).
- Revisão cruzada final, Área B: `position` em todas as camadas, `archive()` sem volta a rascunho, `softDeleteAllByInstructor`, critérios da US005 e colunas de auditoria (#152).
- Revisão cruzada final, Área C: `archived` no status do curso, `payments.created_at`, `GroupBy` como enumeração e rótulos internos trocados por referências formais (#152).
- Revisão cruzada final, Área D: exclusão em cascata no UC018 com TC273, anonimização sem exclusão física, busca de usuários por `search` e `status`, compra de créditos via `PaymentService` e tipos PostgreSQL no dicionário (#152).
- Área A: `JwtGuard` declara `parseToken` e `authorize`, usados pela Área D no UC016, e `User.status` e `User.theme` passam aos valores em inglês (`active`/`blocked`/`deleted`, `light`/`dark`/`system`) com o rótulo em pt-BR no item 12 (#141).

Correções pedidas na análise do professor Evandro sobre os itens 4 a 11 (#129):

- Item 4: o BPMN registra o progresso a cada aula assistida ("Registra o progresso da aula") e calcula a nota só no quiz, porque a tarefa única fazia o progresso depender do quiz, contra o RF006 e o UC009.
- Item 5: o Tutor de IA é descrito como serviço externo de IA, fora da fronteira do sistema, porque o texto o chamava de componente do sistema e de ator ao mesmo tempo.
- Item 6: o UC008 ganha o fluxo de alteração de perfil pelo Administrador (A4, E3 e regras), com critérios novos na US016 e protótipo, porque o RF012 fala em perfis de acesso e nenhum caso de uso trocava o perfil.
- Item 7: na US018, o pagamento recusado deixa a matrícula pendente, sem liberar o conteúdo, para concordar com o UC003.
- Item 8: o RNF011 passa a cobrir o backup de vídeos e materiais, além do banco de dados.
- Item 10: o UC014 e o UC015 bloqueiam a exclusão de módulo ou aula com histórico de alunos (regra, passo de verificação, exceção E4 e protótipo), porque a exclusão apagaria progresso e respostas.
- Item 11: o diagrama de atividades verifica se a aula está transcrita e indexada antes da busca do Tutor de IA (E-1 do UC001), que antes ficava de fora.
- Item 14: cancelar e confirmar em `alt` no UC011 (parte 2) e no UC017, porque o `opt` de cancelamento deixava o fluxo seguir (análise do professor) (#131).
- Item 15: UC011 ganha a regra R-3, a exceção E4 (nova senha fora da política), o protótipo `UC011-E4-1` e o caso de teste TC090, porque não havia cenário negativo para a política de senha (#131).

## [1.2.0] - 2026-11-12

Pré-versão enviada ao professor para aprovação, com os diagramas do RA1 refeitos.

### Alterado

- Diagramas dos itens 4, 9 e 11 refeitos em draw.io, com a `ADR-0012` no lugar da `ADR-0004`, porque o BPMN e o PlantUML gerados por código não davam controle fino do leiaute (#125).

## [1.1.0] - 2026-10-22

Documento com os itens 1 a 15 (RA2 da Área A) enviado ao professor para análise.

O PDF foi gerado em 22/10 a partir de branches: os PRs #118 a #121 só entraram na `main` em 12/11. A tag `v1.1.0` aponta para `ca3dc65`, a ponta real da branch do item 15 em 20/10, que é ancestral do merge do #121.

### Adicionado

- Modelo de dados (item 12) da Área A em PlantUML com dicionário de dados e `ADR-0011`, servindo de modelo às demais áreas (#118).
- Diagrama de classes (item 13) da Área A em PlantUML com visões negocial e de implementação para guiar as outras áreas (#119).
- Diagramas de sequência (item 14) da Área A para cinco casos de uso em PlantUML cobrindo fluxos alternativos e de exceção (#120).
- Casos de teste (item 15) da Área A para cinco casos de uso com rastreabilidade a casos de uso, estórias e requisitos funcionais (#121).

### Alterado

- Cenários de exceção e protótipos da revisão do RA1, ordenação dos itens 7 e 10 e arquivos de planejamento do RA2 (#111).
- Registro do e-mail de contato de Adrian no `README.md` e nos critérios de aceite do RA1 (#112).
- Configuração de `CODEOWNERS`, modelo de pull request e regras de fluxo de trabalho no `CONTRIBUTING.md` (#113).
- Workflows para automação do quadro de tarefas e exigência de vínculo com issues para fechamento via pull request (#114).
- Teste ponta a ponta dos fluxos de trabalho automatizados do quadro de tarefas (#116).

## [1.0.0] - 2026-10-10

Entrega do RA1: itens 1 a 11 da especificação.

### Adicionado

- Estrutura inicial do repositório com `CONTEXT.md`, `AGENTS.md` e `README.md`, servindo de base para os documentos subsequentes (#1).
- Decisões arquiteturais iniciais `ADR-0001` a `ADR-0006` em `docs/adr/`, estabelecendo regras para requisitos, estórias e diagramas (#2).
- Esqueletos dos documentos de engenharia (`docs/prd.md`, `docs/sdd.md`, `docs/tdd.md`, SSDs, testes e design system) (#3).
- Esqueleto dos itens 1 a 11 da especificação em `especificacao/`, com divisão em arquivos por área conforme a `ADR-0006` (#10).
- Critérios de aceite e detalhamento de tarefas do RA1 em `entregas/`, definindo os requisitos de entrega e o plano de trabalho (#11).
- Transcrição do conteúdo da v11 para os itens 1 a 5 da especificação, com o mapeamento de processos versionado em Mermaid (#43).
- Transcrição dos requisitos funcionais, estórias de usuário e requisitos não funcionais da v11 distribuídos por área (#44).
- Transcrição dos diagramas de casos de uso, especificações de casos de uso e protótipos da v11 para os itens 9 a 11 (#45).
- Rascunhos de PRD, SDD, design system e propostas para preenchimento de lacunas das áreas (#46).
- Pesquisa de mercado sobre dez produtos similares e catálogo de fontes em `pesquisa/`, servindo de base citável para a especificação (#47).
- Transcrição técnica da v11 para o TDD, diagramas de sequência `UC001` a `UC011`, 48 casos de teste e declaração de uso de IA (#48).
- Grafo de conhecimento inicial da documentação em `graphify-out/`, facilitando a navegação e leitura dos arquivos por assistentes (#50).
- Script `scripts/build_doc.py` para geração da especificação em DOCX e PDF a partir do modelo da disciplina (#55).
- Protótipos em HTML para todos os fluxos de casos de uso do item 10 e script `scripts/render_prototypes.py` (#57).
- Caso de uso `UC020` e estória `US019` para consulta ao catálogo de cursos, garantindo especificação detalhada para o `RF015` (#60).
- Registro da `ADR-0007` formalizando a escolha de Laravel 13, Next.js, MySQL 8 e PostgreSQL com pgvector para a arquitetura (#62).
- Detalhamento da estratégia de testes em `docs/testes/estrategia.md` com definição da pirâmide, TDD e diretrizes do Tutor de IA (#66).
- Expansão dos casos de teste para 63 cenários e matriz formal de rastreabilidade em `docs/testes/cobertura.md` (#70).
- Requisito `RNF021` fixando cobertura mínima de testes de 75% no frontend com bloqueio de merge no CI (#75).
- Decisões arquiteturais `ADR-0008` e `ADR-0009` acompanhadas de pesquisa sobre autenticação com JWT e paginação de listas (#77).
- Diagramas de sequência para os casos de uso `UC012` a `UC020` em `docs/ssd/` e alinhamento de endpoints com o TDD (#79).
- Decisão arquitetural `ADR-0010` e pesquisa em `docs/pesquisas/` sobre infraestrutura de nuvem e autenticação com JWT RS256 (#81).

### Alterado

- Atribuição de responsáveis pelas áreas A, B, C e D e definição do formato de entrega do RA1 em PDF e DOCX (#42).
- Reconciliação dos diagramas de classes e de sequência com as figuras originais da v11, eliminando divergências da primeira ingestão (#49).
- Alinhamento das ADRs, critérios de aceite e `CONTEXT.md` ao plano de ensino vigente e às diretrizes da disciplina (#52).
- Substituição dos diagramas Mermaid dos itens 4, 9 e 11 por BPMN 2.0 e PlantUML, atendendo às exigências da disciplina (#53).
- Revisão de conteúdo dos itens 1 a 11 com consolidação de tabelas únicas, padronização de estórias e rastreabilidade entre requisitos e casos de uso (#54).
- Desmembramento dos casos de uso `UC013`, `UC008` e `UC003` com a criação dos casos de uso de extensão `UC017`, `UC018` e `UC019` (#58).
- Workflows de verificação de integridade da documentação e validação de convenções de commit no GitHub Actions (#59).
- Tema claro como padrão dos protótipos e tokens de cor no design system, assegurando a exibição da cor primária da marca (#63).
- Marcação de 38 critérios de aceite do RA1 com apontamento de evidências diretas no repositório (#64).
- Articulação explícita de problema, valor e métrica de sucesso para cada objetivo estratégico no item 1 (#67).
- Inclusão da coluna de objetivo na matriz de rastreabilidade do item 9 e cópia da rubrica do Canvas em `entregas/` (#68).
- Adequação do TDD e SDD à decisão de pagamento simulado, removendo `payoutInfo` e ajustando os status de `Payment` (#69).
- Ajustes de leiaute no script `scripts/build_doc.py` para sumário de nível 1, centralização de tabelas e quebras de página (#71).
- Redesenho do diagrama de atividades do item 11 em imagem única horizontal com três raias, gerada por script determinístico (#73).
- Ajuste na entidade `Payment` para desvincular matrícula de pagamentos recusados e remoção da meta de testes no frontend (#74).
- Alinhamento do PRD, SDD e TDD com os itens 1 a 11 da especificação após revisão cruzada (#76).
- Atualização do caso de uso `UC013` e da estória `US003` para edição de perfil com novos campos e telas correspondentes (#78).
- Definição dos pontos de quebra responsivos no design system e marcação provisória de contraste no tema escuro (#80).
- Alinhamento do TDD, SDD e diagramas de sequência às decisões dos casos de uso sobre matrículas e respostas da API (#83).
- Marcação dos critérios de consistência `C10.8` e `K.4` como atendidos nos critérios de aceite do RA1 (#84).
- Inclusão do endpoint de quiz no TDD para proteger o gabarito e remoção de referências legadas à v11 (#85).
- Ajustes na especificação, SSDs e TDD após revisão cruzada e configuração do BPMN em seção paisagem no DOCX (#86).
- Nota explicativa no item 5 definindo a Plataforma de Cursos como fronteira do sistema e registro de evidências da rubrica (#87).

### Corrigido

- Correções da auditoria do PDF v12 nos fluxos de casos de uso, critérios de aceite, requisitos não funcionais e declaração de IA (#56).
- Correção de inconsistências mecânicas da revisão do RA1, saneando marcadores de revisão, IDs no PRD e adendos na `ADR-0001` (#65).
- Correção de leiaute do DOCX para centralização de imagens, limite de duas estórias por página e ajuste do item 11 (#72).
- Correções de fluxos nos casos de uso e adição do requisito `RF019` e da estória `US021` para alteração de senha (#82).
- Remoção de atributos `mc:Ignorable` órfãos no script de build para evitar erro de leitura no Microsoft Word (#88).
- Ajuste na capa do DOCX para fluxo normal, cabeçalho e rodapé de largura total em páginas paisagem e bordas nas figuras (#89).

### Removido

- Critério `C06.5` em `entregas/`, porque a coluna de objetivo pertence à matriz de rastreabilidade do item 9 e não ao item 6 (#61).

[Não lançado]: https://github.com/Plataforma-de-Cursos-TCC/plataforma-cursos-docs/compare/v2.0.7...HEAD
[2.0.7]: https://github.com/Plataforma-de-Cursos-TCC/plataforma-cursos-docs/compare/v2.0.6...v2.0.7
[2.0.6]: https://github.com/Plataforma-de-Cursos-TCC/plataforma-cursos-docs/compare/v2.0.5...v2.0.6
[2.0.5]: https://github.com/Plataforma-de-Cursos-TCC/plataforma-cursos-docs/compare/v2.0.4...v2.0.5
[2.0.4]: https://github.com/Plataforma-de-Cursos-TCC/plataforma-cursos-docs/compare/v2.0.3...v2.0.4
[2.0.3]: https://github.com/Plataforma-de-Cursos-TCC/plataforma-cursos-docs/compare/v2.0.2...v2.0.3
[2.0.2]: https://github.com/Plataforma-de-Cursos-TCC/plataforma-cursos-docs/compare/v2.0.1...v2.0.2
[2.0.1]: https://github.com/Plataforma-de-Cursos-TCC/plataforma-cursos-docs/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/Plataforma-de-Cursos-TCC/plataforma-cursos-docs/compare/v1.2.0...v2.0.0
[1.2.0]: https://github.com/Plataforma-de-Cursos-TCC/plataforma-cursos-docs/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/Plataforma-de-Cursos-TCC/plataforma-cursos-docs/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/Plataforma-de-Cursos-TCC/plataforma-cursos-docs/releases/tag/v1.0.0
