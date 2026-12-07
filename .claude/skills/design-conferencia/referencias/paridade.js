// Paridade Claro x Escuro, ordem das linhas de cenário e espaço solto agrupado (somente leitura).
// PARES: [seção Claro, seção Escuro] da mesma página.
const PAGE_ID = '191:9';
const PARES = [['218:2', '361:87339'], ['242:10800', '361:99510'], ['219:2', '361:110320'], ['242:2', '361:79641']];

const page = await figma.getNodeByIdAsync(PAGE_ID);
if (page?.type !== 'PAGE') return { erro: 'página não encontrada', PAGE_ID };
await figma.setCurrentPageAsync(page);
const disp = ['desktop', 'laptop', 'tablet', 'telefone'];
const out = [];
for (const [c, e] of PARES) {
  const C = await figma.getNodeByIdAsync(c), E = await figma.getNodeByIdAsync(e);
  if (!C || !E) { out.push({ erro: 'seção não encontrada', c, e }); continue; }
  const mapa = s => new Map(s.children.filter(n => n.type === 'FRAME').map(f => [f.name, { x: f.x, y: f.y, w: Math.round(f.width), h: Math.round(f.height) }]));
  const mc = mapa(C), me = mapa(E);
  const so = { secao: C.name.split(' ·')[0], soClaro: [], soEscuro: [], posDif: [], tamDif: [], ordemDisp: [], espacoSolto: {} };
  for (const k of mc.keys()) if (!me.has(k)) so.soClaro.push(k);
  for (const k of me.keys()) if (!mc.has(k)) so.soEscuro.push(k);
  for (const [k, a] of mc) {
    const b = me.get(k); if (!b) continue;
    if (Math.abs(a.x - b.x) > 1 || Math.abs(a.y - b.y) > 1) so.posDif.push(k);
    if (a.w !== b.w || Math.abs(a.h - b.h) > 2) so.tamDif.push(`${k} ${a.w}x${a.h} vs ${b.w}x${b.h}`);
  }
  // Na linha de um cenário, os dispositivos vão de desktop a telefone, da esquerda para a direita.
  const porCen = {};
  for (const [k, a] of mc) { const [cen, d] = k.split(' / '); (porCen[cen] ??= []).push({ d: disp.findIndex(x => d?.includes(x)), x: a.x, y: a.y, paisagem: /paisagem$/.test(k) }); }
  for (const [cen, l] of Object.entries(porCen)) { const s = l.filter(v => !v.paisagem).sort((p, q) => p.x - q.x); if (s.some((v, i) => i && v.d < s[i - 1].d)) so.ordemDisp.push(cen); }
  // Ordem das linhas (de cima para baixo): conferir FB, A, E por caso de uso.
  so.linhas = Object.entries(porCen).map(([cen, l]) => ({ cen, y: Math.min(...l.map(v => v.y)) })).sort((a, b) => a.y - b.y).map(v => v.cen).join(' | ');
  // Espaço solto agrupado por camada (só Claro: o Escuro é clone).
  for (const F of C.children.filter(n => n.type === 'FRAME')) {
    const walk = n => {
      if (n.visible === false || n.type === 'INSTANCE') return;
      if ('layoutMode' in n && n.layoutMode !== 'NONE') for (const k of ['itemSpacing', 'counterAxisSpacing', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'])
        if (typeof n[k] === 'number' && n[k] > 0 && !n.boundVariables?.[k]) { const g = `${n.name} ${k}=${n[k]}`; so.espacoSolto[g] = (so.espacoSolto[g] || 0) + 1; }
      if ('children' in n) for (const ch of n.children) walk(ch);
    };
    walk(F);
  }
  for (const k of ['soClaro', 'soEscuro', 'posDif', 'tamDif', 'ordemDisp']) so[k] = so[k].slice(0, 15);
  out.push(so);
}
return out;
