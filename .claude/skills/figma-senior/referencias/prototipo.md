# Protótipo

Gravar sempre com `await node.setReactionsAsync([...])` (`node.reactions` é somente leitura).
- Gatilhos: `ON_CLICK`, `ON_HOVER`, `ON_PRESS`, `AFTER_TIMEOUT` (`timeout` em segundos), `ON_KEY_DOWN`.
- Ações de nó: `{type:'NODE', destinationId, navigation:'NAVIGATE'|'SWAP'|'OVERLAY'|'SCROLL_TO'|'CHANGE_TO', transition:null}`. Não existem `SWAP_OVERLAY` nem `OPEN_URL`; usar `SWAP` e `{type:'URL', url}`. Outras: `BACK`, `CLOSE`, `SET_VARIABLE`, `SET_VARIABLE_MODE` (troca de tema), `CONDITIONAL`.
- Variável de protótipo: coleção própria com STRING (perfil) e BOOLEAN (logado, matriculado, aula concluída). `SET_VARIABLE` com `variableValue:{type:'STRING'|'BOOLEAN', resolvedType, value}`.
- Condição (testado): `CONDITIONAL` com `conditionalBlocks`; bloco com `condition:{type:'EXPRESSION', resolvedType:'BOOLEAN', value:{expressionFunction:'EQUALS', expressionArguments:[{type:'VARIABLE_ALIAS', resolvedType:'STRING', value:{type:'VARIABLE_ALIAS', id}}, {type:'STRING', resolvedType:'STRING', value:'Aluno'}]}}`; último bloco sem `condition` é o senão. Funções: aritmética, comparações, `AND`, `OR`, `NOT`; sem concatenar texto.
- Overlay: não passar `overlayRelativePosition` (só vale com posição MANUAL). Padrão CENTER; `overlayPositionType` foi somente leitura no teste. Toast no canto: quadro de overlay do tamanho da tela, transparente, com o toast dentro; fechar com `AFTER_TIMEOUT` + `CLOSE`. A validar na Fase 4.
- Fluxos: `page.flowStartingPoints = [{nodeId, name}]`, um por perfil e dispositivo.
- Sem digitação real: campo vira variante (vazio, preenchido, erro) trocada por clique.
- Movimento (só no protótipo; PNG não anima): transições `DISSOLVE`, `SMART_ANIMATE`, `MOVE_IN`, `MOVE_OUT`, `PUSH`, `SLIDE_IN`, `SLIDE_OUT` com `easing` e `duration` (150 a 300 ms); direcionais pedem `direction` e `matchLayers`. Toast: `AFTER_TIMEOUT` + `CLOSE`. Estado de componente: `CHANGE_TO` + `SMART_ANIMATE`. Sem keyframes nem Lottie; loop contínuo (spinner) não verificado; "check" desenhado do SweetAlert vira sequência de variantes. Só `transition: null` foi testado; validar as outras na Fase 4. `prefers-reduced-motion` fica para a implementação.
- `SMART_ANIMATE` exige camadas com o mesmo nome e hierarquia entre os estados.
- Variável, condicional e várias ações por gatilho exigem plano pago (o time PUCPR educacional cobre; confirmar onde o arquivo está).
