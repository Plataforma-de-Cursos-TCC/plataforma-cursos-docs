---
name: design-conferencia
description: Conferência final de uma rodada de design no Figma da Plataforma de Cursos. Varre os quadros por script (sobreposição, largura e modos, conteúdo fora do quadro, Swal cortado, Etiqueta em FILL, Player 16:9, texto cortado, cor e espaço fora de variável), confere prints no Claro e no Escuro e aplica o checklist de UX e venda por tela. Só relata; não corrige. Use ao fechar uma rodada de telas ou quando o Lucas pedir "conferir o design".
---
# design-conferencia

Complementa a [figma-senior](../figma-senior/SKILL.md): ela constrói, esta confere. Carregar a figma-senior antes (passo 1 dela: `resource:figma-use`, `create_session`).

## Regra de ouro
Somente leitura. Nenhum `use_figma` que escreve. Todo achado vai para o relatório e para aprovação do Lucas; a correção é outra rodada, em outra branch.

## Passos
1. **Inventário**: páginas, seções e componentes (scripts da seção 9 do `figma-use`). No arquivo oficial as telas ficam na página `Protótipo` (`191:9`), quatro seções `Fluxo X · Claro` e quatro `Fluxo X · Escuro`.
2. **Varredura por script**: [referencias/varredura.js](referencias/varredura.js), trocando `SECTION_IDS`. Uma chamada para as seções Claro e outra para as Escuro, em paralelo (cerca de 550 quadros por chamada roda sem estourar). Devolve, por seção, total e até 12 exemplos de cada regra.
3. **Paridade e ordem**: [referencias/paridade.js](referencias/paridade.js) compara Claro e Escuro (nomes, posição, tamanho) e lista a ordem das linhas de cenário.
4. **Biblioteca**: [referencias/biblioteca.js](referencias/biblioteca.js) lista alvos interativos menores que 44 px e cor, espaço e raio fora de variável dentro dos componentes (a varredura de telas pula instâncias e depende disto).
5. **Estados por UC**: comparar os cenários do campo `linhas` de `paridade.js` com os PNG do item 10 (`grep -rhoE 'UC[0-9]{3}-(FB|A[0-9]+|E[0-9]+)-[0-9]+[a-z]?[^)]*\.png' especificacao/`). PNG sem quadro é achado; ID citado só em linha `@` de `prototipos/estados-*.txt` é alias e não precisa de quadro próprio.
6. **Feedback por quadro**: listar as instâncias de `Modal`, `Toast`, `Alerta`, `Banner` por quadro (mesmo laço de instâncias da varredura) e conferir contra a tabela de feedback do design system.
7. **Prints**: [referencias/checklist.md](referencias/checklist.md). `get_screenshot` (URL + `curl`, não base64) de uma amostra por tela, Claro e Escuro do mesmo quadro, e de todo quadro que a varredura apontou. Ler cada print.
8. **Relatório**: `docs/conferencias/AAAA-MM-DD-design.md`, no formato do último relatório da pasta: o que passou (com números), achados `Cnn` com quadro, evidência e decisão pedida, limites da rodada. Curto.

## Regras da varredura (o que cada chave significa)
| Chave | Regra | Origem |
|---|---|---|
| `sobreposicao`, `nome_repetido` | quadros da seção não se cruzam; nome único | armadilhas da figma-senior |
| `largura_errada`, `dispositivo_sem_nome` | largura bate com o nome (`desktop` 1440, `laptop` 1280, `tablet` 768, `telefone` 390); nome terminado em `paisagem` aceita 844 (telefone) ou 1024 (tablet) | regra de quadro de tela |
| `modo_tema`, `modo_dispositivo` | modo da coleção `Tema` bate com a seção; `Dispositivo` com o nome, também em `paisagem` (lê o modo fixado quando o quadro não usa variável da coleção) | regras duras da figma-senior |
| `fora_do_quadro` | nada visível sai do quadro (exceto `anel-foco`) | largura de telefone |
| `swal_cortado` | instância de `Modal*` inteira dentro do quadro e dos ancestrais que cortam | Swal sem corte |
| `cabecalho_desalinhado` | último item do `Cabeçalho` fica na borda direita do quadro, com o recuo do componente (menu e avatar não colam na marca) | override de alinhamento na instância (#216) |
| `etiqueta_fill` | `Etiqueta` nunca em `FILL` | armadilhas |
| `player_fora_16_9`, `player_sem_area` | `area-video` do `Player de aula` em 16:9 (exceto `tela-cheia`) | Player 16:9 |
| `texto_cortado`, `texto_estoura_caixa`, `texto_colapsado`, `texto_reticencias` | texto não cortado por ancestral, não maior que a caixa fixa, não com largura < 2, sem reticências | texto cortado |
| `cor_solta`, `espaco_solto`, `raio_solto` | cor, gap, padding e raio ligados a variável (fora de instâncias, que herdam do componente) | variáveis e temas |

## Limites conhecidos
- Sobreposição **dentro** do quadro (janela do Tutor sobre controles do player, toast sobre conteúdo) não sai no script: só no print.
- Contraste não é medido no script; conferir no print e com os pares já validados do design system.
- `espaco_solto` conta cada propriedade: agrupar por camada antes de relatar (campo `espacoSolto` de [paridade.js](referencias/paridade.js)) e separar valor com token equivalente em `Espaço e forma` (só ligar) de valor sem token (criar token ou aceitar exceção).
- Override de cor ou espaço feito na instância não é visto: a varredura confia no componente.
