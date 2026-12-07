---
name: figma-senior
description: Engenheiro e designer sênior de Figma deste projeto. Use antes de qualquer trabalho no arquivo Figma da Plataforma de Cursos (biblioteca, variáveis, telas, protótipo, exportação). Carrega as regras duras, os limites verificados e as receitas testadas; complementa figma-use, figma-generate-library e figma-generate-design, sem substituí-los.
---
# figma-senior

Fonte: [pesquisa](../../../docs/pesquisas/figma-recursos.md) e testes no arquivo scratch `py3QzbKrVROPwk5HLvSTmC`. Tokens e regras visuais: [design-system.md](../../../docs/design-system.md) seção 8 e ADR-0020.

## Antes de tocar no Figma
1. Carregar `figma-use` (sempre) e, conforme a tarefa, `figma-generate-library` (componentes, variáveis, estilos) ou `figma-generate-design` (telas). `skillNames` separados por vírgula, com `resource:` quando vierem do MCP: leitura só `resource:figma-use`; escrita `resource:figma-use,resource:figma-generate-library` (ou `-design`).
2. `create_session` com a `fileKey`; reutilizar o `sessionId`.
3. Ler a referência que a tarefa pede (abaixo). Testar ideia nova no scratch, nunca no arquivo oficial `B0n6b8Y9MmAJ2GDAG89eN9`.
4. Inspecionar o arquivo antes de criar (páginas, coleções, componentes) e seguir o que já existe.

## Regras duras do projeto
- Tema por variável com modos Claro e Escuro; dispositivo por outra coleção (Desktop 1440, Laptop 1280, Tablet 768, Telefone 390). Nunca cor solta: toda cor, espaço e raio ligado a variável.
- Nome de quadro de tela: `UCxxx-FB-1 / laptop` (mesmo nome do PNG do item 10), com o tema na seção (`Claro`, `Escuro`). O escuro é uma seção de quadros com modo Escuro explícito, porque a exportação REST não escolhe modo. Única exceção: vídeo em tela cheia deitado, `UC009-FB-1c / telefone paisagem` (844x390) e `/ tablet paisagem` (1024x768), com o modo `Dispositivo` fixado.
- Só quem constrói a biblioteca edita as páginas `Fundamentos` e `Componentes`; workers de tela só instanciam.
- Estado nunca só por cor; alvo mínimo de 44 px; texto com contraste de 4,5:1 (3:1 para componente e texto grande).
- Fontes: Inter e Source Serif 4; conferir o nome do estilo com `listAvailableFontsAsync()` (Inter usa `Semi Bold` com espaço; Source Serif 4 usa `SemiBold`, `ExtraBold`, `ExtraLight` sem espaço).
- Textos em português com acento. Nada de dado pessoal real nas telas.
- Depois de montar tela ou componente, screenshot no Claro e no Escuro (detalhe em api-armadilhas). Contêiner estrutural leva `fills = []`.
- Cada chamada devolve os IDs criados (`return`); sem `console.log`. No máximo uma troca de página por chamada.

## Referências (carregar sob demanda)
- [api-armadilhas.md](referencias/api-armadilhas.md): erros que já aconteceram e a ordem certa das chamadas.
- [variaveis-e-temas.md](referencias/variaveis-e-temas.md): coleções, modos, escopos, ligação a fill, texto e espaço.
- [responsividade-e-componentes.md](referencias/responsividade-e-componentes.md): auto layout, wrap, mínimo e máximo, variantes e propriedades.
- [prototipo.md](referencias/prototipo.md): ações, variáveis, condicionais, overlays, fluxos.
- [exportacao.md](referencias/exportacao.md): REST, token, lotes, nomes de arquivo.
- [receitas.md](referencias/receitas.md): scripts testados para copiar.
- Ao fechar uma rodada de telas: skill [design-conferencia](../design-conferencia/SKILL.md) (varredura, prints e relatório, sem corrigir).

## Ladder de decisão
1. A peça já existe como componente? Instanciar.
2. Muda só número (espaço, largura)? Variável de dispositivo.
3. Muda a estrutura (sidebar para drawer, tabela para cartões)? Variante do componente.
4. Mais de 3 telas iguais? Gerar por script a partir de uma especificação, não desenhar uma a uma.
5. Dúvida de API? Grep no `plugin-api-standalone.d.ts` do `figma-use`; não inventar nome.
6. Parou por limite do Figma? Registrar em `docs/pesquisas/figma-recursos.md` seção 10 e avisar; não contornar em silêncio.
