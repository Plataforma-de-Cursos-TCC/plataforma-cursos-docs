# Armadilhas da Plugin API (todas confirmadas)

Ordem certa para um filho com `FILL`: criar pai com `layoutMode` -> `appendChild` -> `resize()` -> `layoutSizing*`. `resize()` zera o dimensionamento, então vem antes.
- `HUG` só em quadro de auto layout ou texto; `FILL` só em filho de auto layout. `layoutSizing*` usa `FIXED|HUG|FILL`; `primaryAxisSizingMode` e `counterAxisSizingMode` usam `FIXED|AUTO`.
- Texto com quebra: `textAutoResize='HEIGHT'` + largura fixa; só `FILL` colapsa o texto.
- Cores de 0 a 1; paint `{type:'SOLID', color:{r,g,b}, opacity}`, sem `a` na cor. `fills` e `strokes` são somente leitura: clonar, alterar, reatribuir.
- `await` em toda Promise. Fonte carregada (`loadFontAsync`) antes de `characters`, `fontName`, `appendChild` com texto, `setBoundVariable` de texto. Inter: `Semi Bold`.
- `await figma.setCurrentPageAsync(p)`, uma vez por chamada; o contexto volta à primeira página a cada chamada.
- `figma.notify`, `setPluginData`, `createImageAsync`, `loadAllPagesAsync` não funcionam.
- `componentPropertyDefinitions` só em `COMPONENT_SET` ou componente sem conjunto; nunca em variante.
- Nó pode sumir após `await`: conferir `node.removed`.
- Nó novo no topo da página nasce em (0,0): posicionar longe dos existentes.
- Chamada com no máximo 100 KiB de JSON; devolver IDs e contagens, não árvores.
- `getBoundVariable`/`valuesByMode` em massa estouram o retorno: ler por ID.
- **`createFrame()` e `createAutoLayout()` nascem com fill branco.** Contêiner sem fundo próprio leva `fills = []`; senão, no modo Escuro vira bloco branco sobre texto claro (bug real do teste da skill).
- **Screenshot nos dois temas é obrigatório** depois de montar tela ou componente: o bug acima só aparece no Escuro. Conferência estrutural (bounds, modos) não basta.
- `combineAsVariants` empilha as variantes em (0,0): posicionar com folga e redimensionar o conjunto depois.
- `SectionNode` não usa `resize()`: usar `section.resizeWithoutConstraints(w, h)`. Criar com `figma.createSection()`.
- Ícone SVG (`figma.createNodeFromSvg`) mantém `#000000` solto: iterar `icone.findAll(n => n.type === 'VECTOR')` e ligar `fills`/`strokes` à variável.
- Nunca encadear `findOne(...).propriedade`: guardar o nó, checar `null`, só então usar (regra 3c do `figma-use`).
- Chamadas `use_figma` que escrevem no mesmo arquivo rodam em sequência, nunca em paralelo; leitura pode paralelizar.
