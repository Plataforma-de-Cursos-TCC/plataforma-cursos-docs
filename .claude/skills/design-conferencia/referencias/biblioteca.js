// Biblioteca (página Componentes), somente leitura:
// 1. alvos interativos menores que 44 px (pelo nome da camada; ícone dentro de botão maior aparece com o tamanho do pai: conferir antes de relatar);
// 2. cor, espaço e raio fora de variável dentro dos componentes (a varredura de telas pula instâncias e confia nisto).
const PAGE_ID = '191:4';
const ALVO = /fechar|botao|btn|expandir|enviar|remover|seta|anterior|proxim|próxim|menu|acao|ação|play|controle/i;

const page = await figma.getNodeByIdAsync(PAGE_ID);
if (page?.type !== 'PAGE') return { erro: 'página não encontrada', PAGE_ID };
await figma.setCurrentPageAsync(page);
const R = Math.round;
const hex = c => '#' + [c.r, c.g, c.b].map(v => R(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
const g = { alvo: {}, cor: {}, espaco: {}, raio: {} };
const add = (t, k) => { g[t][k] = (g[t][k] || 0) + 1; };

for (const c of page.findAllWithCriteria({ types: ['COMPONENT'] })) {
  const topo = c.parent?.type === 'COMPONENT_SET' ? c.parent.name : c.name;
  const walk = (n, raiz) => {
    if (n.visible === false) return;
    if (!raiz && (n.type === 'FRAME' || n.type === 'INSTANCE') && ALVO.test(n.name) && (n.width < 44 || n.height < 44))
      add('alvo', `${topo} > ${n.name} ${R(n.width)}x${R(n.height)} (pai ${R(n.parent.width)}x${R(n.parent.height)})`);
    if (n.type === 'INSTANCE' && !raiz) return; // a instância aninhada é conferida no próprio componente
    for (const k of ['fills', 'strokes']) {
      const ps = n[k]; if (!Array.isArray(ps)) continue;
      for (const p of ps) if (p.type === 'SOLID' && p.visible !== false && !p.boundVariables?.color) add('cor', `${topo} > ${n.name} ${k} ${hex(p.color)}`);
    }
    if ('layoutMode' in n && n.layoutMode !== 'NONE') for (const k of ['itemSpacing', 'counterAxisSpacing', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'])
      if (typeof n[k] === 'number' && n[k] > 0 && !n.boundVariables?.[k]) add('espaco', `${topo} > ${n.name} ${k}=${n[k]}`);
    if ('cornerRadius' in n && typeof n.cornerRadius === 'number' && n.cornerRadius > 0 && !n.boundVariables?.topLeftRadius) add('raio', `${topo} > ${n.name} ${n.cornerRadius}`);
    if ('children' in n) for (const ch of n.children) walk(ch, false);
  };
  walk(c, true);
}
const resumo = t => { const e = Object.entries(g[t]).sort((a, b) => b[1] - a[1]); return { distintos: e.length, total: e.reduce((s, x) => s + x[1], 0), top: e.slice(0, 30).map(([k, v]) => `${k} x${v}`) }; };
// Espaço por valor: separa o que tem token em `Espaço e forma` (só ligar) do que não tem (criar token ou exceção).
const espacoPorValor = {}; for (const [k, v] of Object.entries(g.espaco)) { const n = k.split('=').pop(); espacoPorValor[n] = (espacoPorValor[n] || 0) + v; }
return { alvo: resumo('alvo'), cor: resumo('cor'), espaco: resumo('espaco'), espacoPorValor, raio: resumo('raio') };
