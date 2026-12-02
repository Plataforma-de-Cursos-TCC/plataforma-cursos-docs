# Responsividade e componentes

## Responsivo
- Contêiner relacionado é `figma.createAutoLayout()`; frame com `x/y` só para o quadro de tela.
- `layoutWrap='WRAP'` + `counterAxisSpacing` para grades de cartões; testado: altura 132 -> 420 ao estreitar 500 -> 260.
- `minWidth`/`maxWidth` em filho evitam cartão esmagado ou esticado; ligar a variável do dispositivo.
- Estrutura que muda por dispositivo vira variante: `Layout=Sidebar|Drawer`, `Visao=Tabela|Cartoes`, `Painel=Lateral|Abaixo` (Tutor de IA). Número que muda vira variável do modo de dispositivo.
- `constraints` não valem dentro de auto layout. `layoutMode='GRID'` existe (colunas e linhas) para dashboards.
- Quadro de tela: largura fixa do dispositivo, altura `HUG`, modo de dispositivo explícito.

## Componentes
- `figma.combineAsVariants([c1,c2], pagina)`; cada variante se chama `Propriedade=Valor`; nomes com `/` organizam (`Nav/Sidebar`, `Curso/Cartao`, `Tutor/Bolha`).
- Propriedades: `set.addComponentProperty('Rótulo','TEXT','Entrar')` devolve a chave com `#id`; ligar na camada com `componentPropertyReferences = {characters|visible|mainComponent: chave}`. Em instância, `setProperties` usa nome simples para variante e chave com `#id` para os outros tipos.
- Instância não muda ordem de camadas, posição, constraints nem caixa de texto. Conteúdo livre: Slot (`createSlot()`, beta aberto desde 05/03/2026).
- Biblioteca e telas no mesmo arquivo (publicar é manual e não há API). Não separar sem necessidade.
- Estados de campo, botão e feedback são variantes; protótipo troca com `CHANGE_TO`.
- Gap, padding e raio também ligam a variável (coleção `Espaço e forma`). Nas receitas, números literais valem só para teste no scratch.
- Escuro: o modo explícito vai em cada quadro de tela (não na seção); o quadro mantém o mesmo nome do Claro e a seção (`Claro`/`Escuro`) diferencia o tema.
