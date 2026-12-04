# Variáveis e temas

- Coleções do projeto: `Tema` (Claro, Escuro), `Dispositivo` (Desktop, Laptop, Tablet, Telefone), `Espaço e forma` (um modo). Um quadro só tem um modo por coleção; tema e dispositivo ficam em coleções diferentes.
- Tipos: COLOR, FLOAT, STRING, BOOLEAN. Alias com `figma.variables.createVariableAlias(v)`; primitivas por trás, semânticas na frente (`bg`, `surface`, `text`, `primary`, `ai`, `warning`...).
- Sempre definir `variable.scopes` (`FRAME_FILL`, `SHAPE_FILL`, `TEXT_FILL`, `STROKE_COLOR`, `GAP`, `CORNER_RADIUS`, `WIDTH_HEIGHT`, `FONT_SIZE`...). Escopo só filtra a interface.
- Ligar cor: `figma.variables.setBoundVariableForPaint(paint, 'color', v)` devolve paint novo; reatribuir `fills`/`strokes`.
- Ligar número: `node.setBoundVariable('paddingLeft'|'itemSpacing'|'cornerRadius'|'minWidth'|..., v)`; exige `layoutMode` ativo.
- Texto: `textStyle.setBoundVariable('fontSize'|'lineHeight'|..., v)`; aplicar estilo com `await node.setTextStyleIdAsync(id)`.
- Modo por quadro: `frame.setExplicitVariableModeForCollection(colecaoObjeto, modeId)`; conferir em `frame.resolvedVariableModes`. Nunca passar o ID em texto (depreciado).
- Limite de modos por coleção: Starter 1, Professional e educacional 10, Organization 20.
- Inventário: `getLocalVariableCollectionsAsync()` e `getLocalVariablesAsync()`; `get_variable_defs` só devolve o que o nó usa, já resolvido no modo ativo.
- Tokens a criar: tabela da seção 8 e das seções 1.1 e 1.2 do `docs/design-system.md`. Conferir contraste dos pares com o script da pesquisa antes de publicar.
- Code syntax: `v.setVariableCodeSyntax('WEB', 'var(--bg)')` ao criar cada variável (regra do `figma-generate-library`).
- Hex exato: usar um helper `hexToRgb('#101417')` (divide por 255), nunca valores arredondados à mão.
- Faltou token intermediário (`on-primary`, `border`, `text-placeholder`)? Criar na coleção `Tema` seguindo a seção 8 do design system; não usar cor solta.
- Contraste: o script WCAG da pesquisa de design mora fora do repo; reescrever em `scripts/` na Fase 3 e citar o caminho aqui.
