// Varredura de seções de quadros (somente leitura). Trocar PAGE_ID e SECTION_IDS.
// Todas as seções na mesma página: uma chamada. Rodada real: ~550 quadros por chamada sem estourar.
const PAGE_ID = '191:9';
const SECTION_IDS = ['__SECTION__'];
const LIM = 12; // exemplos por regra; o total vem sempre

const page = await figma.getNodeByIdAsync(PAGE_ID);
if (page?.type !== 'PAGE') return { erro: 'página não encontrada', PAGE_ID };
await figma.setCurrentPageAsync(page);

const R = Math.round;
const fora = (a, b, tol = 1) => a.x < b.x - tol || a.y < b.y - tol || a.x + a.width > b.x + b.width + tol || a.y + a.height > b.y + b.height + tol;
const cruza = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
const corta = (a, b) => { const x = Math.max(a.x, b.x), y = Math.max(a.y, b.y); return { x, y, width: Math.max(0, Math.min(a.x + a.width, b.x + b.width) - x), height: Math.max(0, Math.min(a.y + a.height, b.y + b.height) - y) }; };
const hex = c => '#' + [c.r, c.g, c.b].map(v => R(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();

// Modos esperados: tema pela seção, dispositivo pelo nome do quadro.
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const nomeModo = {};
for (const c of cols) for (const m of c.modes) nomeModo[c.id + '|' + m.modeId] = { col: c.name, modo: m.name };
const dispPorNome = { desktop: ['Desktop', 1440], laptop: ['Laptop', 1280], tablet: ['Tablet', 768], telefone: ['Telefone', 390] };
const larguraPaisagem = { telefone: 844, tablet: 1024 }; // vídeo em tela cheia deitado: nome termina em "paisagem"

const saida = [];
for (const SECTION_ID of SECTION_IDS) {
  const sec = await figma.getNodeByIdAsync(SECTION_ID);
  if (!sec || sec.type !== 'SECTION') { saida.push({ erro: 'seção não encontrada', SECTION_ID }); continue; }
  const r = { secao: sec.name, quadros: 0, regras: {} };
  const push = (k, v) => { const o = (r.regras[k] ??= { total: 0, ex: [] }); o.total++; if (o.ex.length < LIM) o.ex.push(v); };
  const temaEsperado = /Escuro/.test(sec.name) ? 'Escuro' : 'Claro';
  const frames = sec.children.filter(n => n.type === 'FRAME');
  r.quadros = frames.length;

  // 1. Sobreposição entre quadros e nome repetido
  const vistos = new Set();
  for (let i = 0; i < frames.length; i++) {
    if (vistos.has(frames[i].name)) push('nome_repetido', frames[i].name); vistos.add(frames[i].name);
    for (let j = i + 1; j < frames.length; j++) if (cruza(frames[i].absoluteBoundingBox, frames[j].absoluteBoundingBox)) push('sobreposicao', frames[i].name + ' x ' + frames[j].name);
  }

  const clipCache = new Map();
  const clipDe = (n, F) => { // retângulo visível imposto pelos ancestrais com clipsContent, até o quadro
    const p = n.parent; if (!p || p.type === 'SECTION' || p.type === 'PAGE') return null;
    if (clipCache.has(p.id)) return clipCache.get(p.id);
    let rect = p === F ? null : clipDe(p, F);
    if ('clipsContent' in p && p.clipsContent && p.absoluteBoundingBox) rect = rect ? corta(rect, p.absoluteBoundingBox) : p.absoluteBoundingBox;
    clipCache.set(p.id, rect); return rect;
  };

  for (const F of frames) {
    const fb = F.absoluteBoundingBox;
    // 2. Largura e modos
    const chave = Object.keys(dispPorNome).find(k => F.name.toLowerCase().includes(k));
    if (!chave) push('dispositivo_sem_nome', F.name);
    else if (R(F.width) !== (/paisagem$/.test(F.name) ? larguraPaisagem[chave] : dispPorNome[chave][1])) push('largura_errada', F.name + ' = ' + R(F.width));
    // quadro sem variável da coleção não a lista em resolvedVariableModes: o modo fixado vem de explicitVariableModes
    const modos = Object.entries({ ...F.explicitVariableModes, ...F.resolvedVariableModes }).map(([c, m]) => nomeModo[c + '|' + m]).filter(Boolean);
    const tema = modos.find(m => m.col === 'Tema')?.modo, disp = modos.find(m => m.col === 'Dispositivo')?.modo;
    if (tema !== temaEsperado) push('modo_tema', F.name + ' = ' + tema);
    if (chave && disp !== dispPorNome[chave][0]) push('modo_dispositivo', F.name + ' = ' + disp);

    // 3. Conteúdo fora do quadro e variável solta (fora de instâncias: a instância herda do componente)
    const walk = n => {
      if (n.visible === false) return;
      const rb = n.absoluteRenderBounds;
      if (n !== F && rb && fora(rb, fb) && n.name !== 'anel-foco') { push('fora_do_quadro', F.name + ' > ' + n.name + ` (${R(rb.x - fb.x)},${R(rb.y - fb.y)} ${R(rb.width)}x${R(rb.height)})`); return; }
      if (n.type === 'INSTANCE') return;
      for (const k of ['fills', 'strokes']) {
        const ps = n[k]; if (!Array.isArray(ps)) continue;
        for (const p of ps) if (p.type === 'SOLID' && p.visible !== false && !p.boundVariables?.color) push('cor_solta', F.name + ' > ' + n.name + ' ' + k + ' ' + hex(p.color));
      }
      if ('layoutMode' in n && n.layoutMode !== 'NONE') for (const k of ['itemSpacing', 'counterAxisSpacing', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'])
        if (typeof n[k] === 'number' && n[k] > 0 && !n.boundVariables?.[k]) push('espaco_solto', F.name + ' > ' + n.name + ' ' + k + '=' + n[k]);
      if ('cornerRadius' in n && typeof n.cornerRadius === 'number' && n.cornerRadius > 0 && !n.boundVariables?.topLeftRadius) push('raio_solto', F.name + ' > ' + n.name + ' ' + n.cornerRadius);
      if ('children' in n) for (const c of n.children) walk(c);
    };
    walk(F);

    // 4. Componentes com regra própria (Swal, Etiqueta, Player, Cabeçalho); todas as instâncias custam ~1 s por 3.600
    for (const inst of F.findAllWithCriteria({ types: ['INSTANCE'] })) {
      const mc = await inst.getMainComponentAsync(); if (!mc) continue;
      const set = mc.parent?.type === 'COMPONENT_SET' ? mc.parent.name : mc.name;
      const rb = inst.absoluteRenderBounds; if (!rb) continue;
      if (set.startsWith('Modal')) { const c = clipDe(inst, F); if (fora(rb, fb) || (c && fora(rb, c))) push('swal_cortado', F.name + ' > ' + inst.name); }
      if (set === 'Cabeçalho') { // último filho em fluxo encostado na borda direita do quadro, com o recuo do componente
        const direita = Math.max(...inst.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE').map(c => c.absoluteBoundingBox.x + c.absoluteBoundingBox.width));
        const margem = R(fb.x + fb.width - direita);
        if (margem > mc.paddingRight + 4) push('cabecalho_desalinhado', F.name + ` margem direita=${margem} (${inst.primaryAxisAlignItems})`);
      }
      if (set === 'Etiqueta' && inst.layoutSizingHorizontal === 'FILL') push('etiqueta_fill', F.name + ' > ' + (inst.parent?.name ?? '?'));
      if (set === 'Player de aula') {
        const v = inst.children.find(c => c.name === 'area-video');
        if (!v) push('player_sem_area', F.name);
        else if (!/tela-cheia/.test(mc.name) && Math.abs(v.width / v.height - 16 / 9) > 0.02) push('player_fora_16_9', F.name + ` ${R(v.width)}x${R(v.height)}`);
      }
    }

    // 5. Texto cortado, estourado, colapsado ou com reticências
    for (const t of F.findAllWithCriteria({ types: ['TEXT'] })) {
      const rb = t.absoluteRenderBounds; if (!rb) continue; // oculto
      const bb = t.absoluteBoundingBox;
      if (t.width < 2) push('texto_colapsado', F.name + ' > ' + t.name);
      if (t.textTruncation === 'ENDING') push('texto_reticencias', F.name + ' > ' + t.characters.slice(0, 40));
      if (t.textAutoResize === 'NONE' && rb.height > bb.height + 4) push('texto_estoura_caixa', F.name + ' > ' + t.characters.slice(0, 40));
      const c = clipDe(t, F);
      if ((c && fora(rb, c)) || fora(rb, fb)) push('texto_cortado', F.name + ' > ' + t.characters.slice(0, 40));
    }
  }
  saida.push(r);
}
return saida;
