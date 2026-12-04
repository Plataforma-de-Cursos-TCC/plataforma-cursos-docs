# Receitas testadas (scratch `py3QzbKrVROPwk5HLvSTmC`)

## Coleção com modos e quadro ligado
```js
const col = figma.variables.createVariableCollection('Tema');
const hexToRgb=h=>({r:parseInt(h.slice(1,3),16)/255,g:parseInt(h.slice(3,5),16)/255,b:parseInt(h.slice(5,7),16)/255});
const claro = col.modes[0].modeId; col.renameMode(claro,'Claro');
const escuro = col.addMode('Escuro');
const bg = figma.variables.createVariable('bg', col, 'COLOR'); bg.scopes=['FRAME_FILL'];
bg.setValueForMode(claro,hexToRgb('#FFFFFF')); bg.setValueForMode(escuro,hexToRgb('#101417')); bg.setVariableCodeSyntax('WEB','var(--bg)');
const f = figma.createAutoLayout('VERTICAL'); // contêiner sem fundo próprio: f.fills = []
f.fills=[figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:1,g:1,b:1}},'color',bg)];
f.setExplicitVariableModeForCollection(col, escuro); // f.resolvedVariableModes confirma
```
## Variantes com propriedades
```js
const set = figma.combineAsVariants([primario, secundario], page); // nomes 'Tipo=primario'
const t = set.addComponentProperty('Rótulo','TEXT','Entrar');
const b = set.addComponentProperty('Mostrar ícone','BOOLEAN',true);
for (const v of set.children) {
  const lab=v.findOne(n=>n.name==='label'), ico=v.findOne(n=>n.name==='icone');
  if(!lab||!ico) throw new Error('camada ausente em '+v.name);
  lab.componentPropertyReferences={characters:t}; ico.componentPropertyReferences={visible:b};
}
```
## Wrap responsivo
```js
const r = figma.createAutoLayout('HORIZONTAL'); r.layoutWrap='WRAP'; r.itemSpacing=12; r.counterAxisSpacing=12;
r.resize(500,100); r.layoutSizingVertical='HUG';
// filhos: child.minWidth=100; child.maxWidth=200;
```
## Reação com variável e condição
```js
await btn.setReactionsAsync([{trigger:{type:'ON_CLICK'}, actions:[
  {type:'SET_VARIABLE', variableId:perfil.id, variableValue:{type:'STRING', resolvedType:'STRING', value:'Aluno'}},
  {type:'CONDITIONAL', conditionalBlocks:[
    {condition:{type:'EXPRESSION', resolvedType:'BOOLEAN', value:{expressionFunction:'EQUALS', expressionArguments:[
      {type:'VARIABLE_ALIAS', resolvedType:'STRING', value:{type:'VARIABLE_ALIAS', id:perfil.id}},
      {type:'STRING', resolvedType:'STRING', value:'Aluno'}]}},
     actions:[{type:'NODE', destinationId:B.id, navigation:'NAVIGATE', transition:null}]},
    {actions:[{type:'NODE', destinationId:C.id, navigation:'NAVIGATE', transition:null}]}]}
]}]);
page.flowStartingPoints=[{nodeId:A.id, name:'Fluxo'}];
```
