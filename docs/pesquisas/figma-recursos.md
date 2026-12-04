---
id: pesquisa-figma-recursos
titulo: "Pesquisa — recursos do Figma para gerar e exportar as telas por script"
tipo: pesquisa
itens_template: [10]
areas: [A, B, C, D]
decisoes: [D20]
fontes: []
relacionados: [design-system, telas, adr-0020, pesquisa-design-referencias]
status: base da skill figma-senior e do plano das fases 3 a 7
atualizado: 2026-12-02
---
# Pesquisa — recursos do Figma

Base para desenhar todas as telas (132 estados x 4 dispositivos, claro e escuro) por script, no arquivo oficial do Figma, e exportá-las como PNG para o item 10. Feita em 02/12/2026 por quatro levantamentos em fontes oficiais (`developers.figma.com`, `help.figma.com`) e cinco testes no arquivo scratch (spikes). [Fato] é o que a fonte oficial diz ou o que o teste provou; [Inferência] é dedução nossa; **não verificado** é o que nenhuma fonte nem teste confirmou. As páginas consultadas quase nunca exibem data; a data da consulta é a do cabeçalho. As URLs de API citadas são as de `developers.figma.com/docs/plugins/api/<Tipo>/`.

## 1. Decisões que mudam o plano

1. **O tema escuro precisa de frames próprios.** [Fato] `GET /v1/images/:key` não tem parâmetro de modo de variável. [Fato, teste S1] cada frame guarda o próprio modo (`setExplicitVariableModeForCollection`). [Inferência] a exportação REST de um frame com modo explícito sai no modo dele; é o que a Fase 4 confirma antes de escalar. Consequência: o escuro vira uma seção de frames duplicados com modo Escuro (1.056 frames no total, em páginas separadas), e não uma troca de modo na exportação. A exportação por `exportAsync` dentro de `use_figma` não serve: o retorno passa por JSON de no máximo 100 KiB, sem como trazer os bytes.
2. **A lógica do protótipo é viável.** [Fato, teste S2] `setReactionsAsync` gravou `SET_VARIABLE` (booleano e texto), `CONDITIONAL` (bloco com `condition` de expressão `EQUALS` e bloco `else` sem condição) e `NAVIGATE`; `flowStartingPoints` da página aceitou escrita. O trabalho do Fase 6 não precisa do plano B de "telas separadas por perfil". Falta provar, no modo apresentação, que a condição resolve como esperado.
3. **O arquivo oficial precisa estar no time PUCPR.** [Fato] `whoami` mostra dois times: `Team PUCPR` (assento Full, nível `student`, administrador) e `Team Personal` (nível `starter`). [Fato] no Starter há 1 modo por coleção, 3 páginas por arquivo de time, publicação de biblioteca bloqueada, 6 a 20 chamadas REST por mês e protótipo sem variáveis nem condicionais. O arquivo scratch aceitou 8 páginas e 6 modos, então está fora do limite do Starter. **Pendente:** confirmar onde `B0n6b8Y9MmAJ2GDAG89eN9` mora; se estiver no Personal, mover para o PUCPR antes da Fase 3.
4. **Exportar em lote exige token pessoal do Figma.** [Fato] a REST API pede token com escopo `file_content:read`; `/v1/images` é Tier 1 (cerca de 10 por minuto em plano Professional ou educacional, 15 a 20 em Organization e Enterprise; excesso devolve 429 com `Retry-After`). O MCP devolve uma URL por chamada de `get_screenshot` e consome a cota de leitura do MCP (200 por dia, 10 por minuto no Professional); não escala para mais de mil imagens. **Pendente:** o Lucas gera o token e o guarda em variável de ambiente.
5. **Modelar com variantes e variáveis juntas.** [Fato] variáveis escalam números (padding, gap, largura mínima e máxima) mas não mudam a estrutura. [Inferência] sidebar para drawer e tabela para lista de cartões pedem variantes (`Layout=Sidebar|Drawer`, `Visao=Tabela|Cartoes`) combinadas com uma coleção de modos de dispositivo.
6. **Coleções separadas de tema e dispositivo.** [Fato] um frame só tem um modo ativo por coleção; tema e dispositivo na mesma coleção impedem combinar os dois.

## 2. IA e MCP do Figma

- [Fato] Recursos nativos de IA: First Draft (wireframes a partir de texto), Figma Make (protótipo ou aplicação web em arquivo próprio), renomear camadas, busca visual, geração e edição de imagem, vetorização, shaders (exigem WebGPU). Diagramas por IA ficam no FigJam.
- [Fato] O MCP oficial (servidor remoto `mcp.figma.com/mcp` ou o do app desktop) oferece `use_figma` (JavaScript da Plugin API no arquivo), `get_design_context`, `get_variable_defs`, `get_screenshot`, `get_metadata`, `search_design_system`, `generate_figma_design`, `generate_image`, `generate_vector_illustration`, `generate_diagram`, `create_new_file`, `whoami` e as de Code Connect. `use_figma`, `generate_figma_design`, `create_new_file`, `add_code_connect_map` e `whoami` são isentos da cota de leitura. `create_session`, que esta sessão usa, não aparece na lista pública consultada: **não verificado** em fonte oficial; o servidor conectado exige a chamada.
- [Fato] Créditos de IA por plano (Starter 500 por mês, Professional 3.000, Organization 3.500, Enterprise 4.250); renomear camadas e busca não gastam; imagem custa 1 a 16; agente e Make custam 30 a 300 ou mais.
- [Fato] Skills oficiais (`figma/mcp-server-guide`): `figma-use` (obrigatória antes de `use_figma`), `figma-generate-library`, `figma-generate-design`.
- [Inferência] Para 528 telas consistentes a geração por prompt livre (First Draft, Make) não serve: estoura crédito e não segue tokens. O caminho é script determinístico sobre componentes e variáveis.

**Faz:** scripts arbitrários, bibliotecas com modos, telas por script. **Não faz:** consistência em larga escala por prompt; diagramas UML ou BPMN no Design. **Contorno:** `use_figma` com `figma-use` + `figma-generate-design`; leitura MCP só para conferência pontual.

## 3. Responsividade

- [Fato] `layoutSizingHorizontal` e `layoutSizingVertical` aceitam `FIXED`, `HUG`, `FILL` (`HUG` só em quadro de auto layout ou texto; `FILL` só em filho de auto layout). `primaryAxisSizingMode` e `counterAxisSizingMode` usam `FIXED` ou `AUTO`; não misturar.
- [Fato] `layoutWrap = 'WRAP'` com `counterAxisSpacing`. [Fato, teste S3] quadro com 6 filhos de 140 px passou de 132 para 420 px de altura ao estreitar de 500 para 260 px de largura.
- [Fato] `minWidth`, `maxWidth`, `minHeight`, `maxHeight` aceitam número ou `null`. `layoutMode` aceita também `GRID` (colunas, linhas e vãos configuráveis).
- [Fato] Padding, gap, `counterAxisSpacing`, largura mínima e máxima aceitam `setBoundVariable` com variável FLOAT.
- [Fato] `constraints` só valem para filhos de quadro sem auto layout. `resize()` ignora a proporção travada e a redefine.
- **Armadilhas:** definir `FILL` antes de `appendChild`; `resize()` depois de `layoutSizing*` (zera o dimensionamento); texto com quebra precisa de `textAutoResize = 'HEIGHT'` e largura fixa.

## 4. Componentização

- [Fato] `figma.combineAsVariants(nodes, parent)`; variante nomeada `Propriedade=Valor`; nome com `/` cria hierarquia no painel de ativos.
- [Fato, teste S3] `addComponentProperty` gravou TEXT, BOOLEAN e INSTANCE_SWAP em um conjunto de variantes, com `componentPropertyReferences` (`characters`, `visible`); a propriedade de variante nasceu do nome `Tipo=...`. As chaves vêm com sufixo `#id` (`Rótulo#6:0`).
- [Fato] `instance.setProperties()` usa o nome simples para variante e a chave com `#id` para texto, booleano e troca de instância. Não vale para SLOT.
- [Fato] Slots (beta aberto desde 5 de março de 2026): `createSlot()`, `slotSettings`, `appendChild` dentro da instância. `SlotNode.clone()` devolve `FrameNode`.
- [Fato] Em instância não se muda ordem de camadas, posição, constraints nem caixa de texto; muda texto, preenchimento, traço, efeito e instâncias aninhadas.
- [Fato] Publicar biblioteca é manual (Assets, Libraries, Publish), não existe API; arquivos em Drafts não publicam; Starter não publica. [Inferência] gerar biblioteca e telas no mesmo arquivo evita a publicação.
- **Armadilha:** ler `componentPropertyDefinitions` de uma variante lança erro; ler do conjunto.

## 5. Variáveis, estilos e fontes

- [Fato] Coleção nasce com 1 modo; `addMode`, `renameMode`, `setValueForMode`. Tipos COLOR, FLOAT, STRING, BOOLEAN. Alias com `createVariableAlias`. Até 5.000 variáveis por coleção. Modos por coleção: Starter 1, Professional 10, Organization 20, Enterprise ilimitado.
- [Fato] Escopos filtram só a interface; não impedem vínculo por código. Definir sempre (cor de fundo `FRAME_FILL`, texto `TEXT_FILL`, espaçamento `GAP`, raio `CORNER_RADIUS`).
- [Fato, teste S1] `setBoundVariableForPaint(paint, 'color', variavel)` devolve um paint novo; reatribuir `fills`. `frame.setExplicitVariableModeForCollection(colecao, modeId)` com o objeto da coleção (ID em texto é depreciado); `resolvedVariableModes` confirma o modo efetivo.
- [Fato] Estilos: `createTextStyle`, `createEffectStyle`, `createGridStyle`; aplicar com `setTextStyleIdAsync`, `setEffectStyleIdAsync`, `setGridStyleIdAsync`. `TextStyle.setBoundVariable` liga tamanho, peso e entrelinha a variáveis.
- [Fato] `loadFontAsync` antes de mexer em texto. Inter usa `Semi Bold` (com espaço). Source Serif 4: grafia `SemiBold` vinda de fonte secundária; **não verificado** em fonte oficial; conferir com `listAvailableFontsAsync()`.
- [Fato] `get_variable_defs` devolve as variáveis do nó já resolvidas no modo ativo, não o arquivo inteiro; para o inventário completo, `figma.variables.getLocalVariablesAsync()`.

## 6. Páginas, tamanho e organização

- [Fato] `figma.createPage()`, `root.insertChild(i, pagina)` reordena, `createSection()` agrupa. Trocar de página exige `await figma.setCurrentPageAsync(p)` uma vez por chamada.
- [Fato, teste S2] `page.flowStartingPoints = [{nodeId, name}]` aceita escrita. **Conflito:** um dos levantamentos leu "somente leitura" na documentação; vale o teste.
- [Fato] Limite de cerca de 2 GB de memória WASM por aba; o Figma carrega por página. [Inferência] repartir por área e dispositivo em páginas; se o medidor passar de 75%, separar a biblioteca em outro arquivo.
- [Fato, teste S3] 50 quadros com texto e instância de componente foram criados em cerca de 0,4 s.

## 7. Protótipo

- [Fato] `Action` do tipo `NODE` aceita `navigation` `NAVIGATE`, `SWAP`, `OVERLAY`, `SCROLL_TO`, `CHANGE_TO`. Os nomes `SWAP_OVERLAY` e `OPEN_URL` não existem: use `SWAP` e `{type:'URL', url}`. Outras ações: `BACK`, `CLOSE`, `SET_VARIABLE`, `SET_VARIABLE_MODE` (troca o modo de uma coleção, útil para o tema), `CONDITIONAL`, `UPDATE_MEDIA_RUNTIME`.
- [Fato] Gatilhos: `ON_CLICK`, `ON_HOVER`, `ON_PRESS`, `ON_DRAG`, `AFTER_TIMEOUT` (segundos), `ON_KEY_DOWN`, `MOUSE_ENTER` e outros. Transições: `DISSOLVE`, `SMART_ANIMATE`, `MOVE_IN`, `PUSH`, `SLIDE_IN` etc. Smart animate exige nomes e hierarquia iguais.
- [Fato] Expressões: aritmética, comparações, `AND`, `OR`, `NOT`, `VAR_MODE_LOOKUP`; sem concatenação de texto.
- [Fato, teste S2] OVERLAY gravou sem `overlayRelativePosition`; com ela, erro "só com `overlayPosition` MANUAL". **Conflito:** `overlayPositionType` está documentado como propriedade do quadro de destino, mas no teste foi somente leitura em `FRAME` (padrão `CENTER`). [Inferência] contorno para toast no canto: quadro de overlay do tamanho da tela, transparente, com o toast posicionado dentro; testar na Fase 4.
- [Fato] Não há digitação real em campo de texto no protótipo. Contorno: variantes de campo (vazio, preenchido, erro) trocadas por `CHANGE_TO` ou por variável.
- [Fato] `node.reactions` é somente leitura; usar `await node.setReactionsAsync([...])`. Variáveis de protótipo, condicionais e várias ações por gatilho exigem plano pago.

- [Fato, teste 2026-12-03] Além do protótipo, o Figma tem animação nativa por keyframes: `node.applyManualKeyframeTrack` (rotação, opacidade, translação, escala, cor, raio, espaçamento, com easing `EASE_OUT`, `LINEAR`, `GENTLE`, `CUSTOM_CUBIC_BEZIER`, `CUSTOM_SPRING`, `HOLD`) e linha do tempo que repete por padrão. A instância herda a animação do componente; escrever keyframe em subcamada de instância falha. Keyframes e `SMART_ANIMATE` coexistem no mesmo nó (resultado visual só no modo apresentação). `get_motion_context` devolve código motion.dev por nó e `export_video` exporta MP4 (URL expira em até 7 dias). PNG e screenshot mostram só o repouso. Isso corrige a versão anterior desta pesquisa, que dava "sem keyframes".

## 8. Exportação

- [Fato] `GET /v1/images/:key?ids=1:2,1:3&format=png&scale=2`: formatos png, jpg, svg, pdf; escala de 0,01 a 4; máximo de 32 megapixels por imagem; URLs expiram em 30 dias (baixar logo). Lotes de 10 a 20 ids com tratamento de 429; timeouts com muitos quadros grandes.
- [Fato] O limite depende do plano onde o arquivo mora, não só do token.
- [Fato] `exportAsync` existe no plugin e devolve bytes; dentro de `use_figma` não há canal para trazer arquivos.
- [Fato] Code Connect e Dev Mode pedem assento pago. [Inferência] não servem a este TCC: não há código de interface para mapear.

## 9. Acessibilidade e armadilhas gerais

- [Fato] A Plugin API não calcula contraste nem valida tamanho de alvo. [Inferência] o gerador calcula a luminância WCAG e audita `width` e `height` (alvo de 44 px da ADR-0020) antes de aceitar um quadro; o `contrast.py` da pesquisa de design serve de modelo.
- [Fato] `node.annotations` grava anotações de Dev Mode (plano pago); o Figma não tem ordem de leitura semântica.
- **Armadilhas confirmadas:** cores de 0 a 1; paint sem campo `a` (opacidade fica no paint); fills e strokes são arrays somente leitura; `await` em toda Promise; fonte carregada antes de qualquer edição de texto; nó removido após `await`; páginas carregam sob demanda; `console.log` não retorna, só `return`.

## 10. O que esta pesquisa não decide

- Se a exportação REST respeita o modo explícito do quadro (Fase 4 prova com o token).
- Como posicionar o toast no canto (overlay), por causa da propriedade somente leitura.
- Em qual time está o arquivo oficial.

## Resultado dos testes (arquivo scratch `py3QzbKrVROPwk5HLvSTmC`, página Spikes)

| Teste | Resultado |
|---|---|
| S1 coleção de cor com modos Claro e Escuro, quadro ligado, modo por quadro | passou |
| S2 `SET_VARIABLE`, `CONDITIONAL`, `NAVIGATE`, `OVERLAY`, `flowStartingPoints` | passou; posição do overlay somente leitura |
| S3 conjunto de variantes com propriedades TEXT, BOOLEAN e INSTANCE_SWAP; wrap; mínimo e máximo; 50 quadros | passou |
| S4 limite de páginas e de modos | 8 páginas e 6 modos sem erro |
| S5 keyframes (rotação, opacidade, escala, translação, cor), keyframes em componente e instância, keyframes com `SMART_ANIMATE`, `get_motion_context`, `export_video` | passou; subcamada de instância não aceita keyframe; `createSlot` não existe |

## Ligações

- [Design system](../design-system.md)
- [Inventário de telas](../telas.md)
- [ADR-0020](../adr/0020-design-system-institucional-confiavel.md)
- [Pesquisa de referências de design](design-referencias.md)
