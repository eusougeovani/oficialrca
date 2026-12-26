/* Página "História e números": tudo é calculado a partir de historico.js e data.js */
(() => {
  'use strict';
  const H = window.RCA_HIST, D = window.RCA_DATA, root = document.getElementById('hist');
  if (!H || !root) return;
  const $ = (s, c = document) => c.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-');
  const MOD = { futsal: 'Futsal', fut7: 'Fut7' };
  const RES = { V: 'Vitória', E: 'Empate', D: 'Derrota' };
  const res = j => j.wo || (j.p > j.c ? 'V' : j.p < j.c ? 'D' : 'E');
  const tally = list => list.reduce((t, j) => { t.j++; t[res(j)]++; t.gp += j.p || 0; t.gc += j.c || 0; return t; }, { j: 0, V: 0, E: 0, D: 0, gp: 0, gc: 0 });
  const state = { m: '', ano: '', rank: 'jogos', q: '', ordem: 'j' };
  H.camp.forEach(c => c.jogos.forEach(g => { g.m = c.m; }));
  const camps = () => H.camp.filter(c => !state.m || c.m === state.m);
  const matches = list => list.flatMap(c => c.jogos.map(j => ({ ...j, camp: c })));
  const badge = id => { const a = H.adv[id]; return a.e ? `<img class="crest" src="images/escudos/${id}.webp" alt="" loading="lazy" width="36" height="36">` : `<span class="crest crest--t" aria-hidden="true">${esc(a.n.split(' ').map(w => w[0]).join('').slice(0, 2))}</span>`; };
  const score = j => j.wo ? 'W.O.' : `${j.p}<i>x</i>${j.c}`;
  const extra = j => [j.wo && `${j.wo === 'V' ? 'a favor do RCA' : 'para o adversário'}${j.m === 'fut7' ? ' (vale 2 x 0)' : ''}`, j.pen && `shoot-outs ${j.pen[0]} x ${j.pen[1]}`, j.idas && `ida e volta: ${j.idas.map(x => x.join(' x ')).join(' e ')}`].filter(Boolean).join(', ');
  const matchRow = (j, sub, extraHtml = '') => `<li class="game"><span class="rtag rtag--${res(j)}" title="${RES[res(j)]}">${res(j)}<span class="sr"> ${RES[res(j)]}</span></span>${badge(j.o)}<span class="game__who"><b>${esc(H.adv[j.o].n)}</b><small>${esc(sub)}${extra(j) ? ', ' + esc(extra(j)) : ''}</small></span><span class="game__score">${score(j)}</span>${extraHtml}</li>`;
  const bar = t => `<div class="ved" role="img" aria-label="${t.V} vitórias, ${t.E} empates, ${t.D} derrotas">${['V', 'E', 'D'].map(r => t[r] ? `<span class="ved__${r}" style="flex:${t[r]}">${t[r]}</span>` : '').join('')}</div>`;
  const figures = l => `<dl class="figs">${l.map(([v, k]) => `<div><dd>${v}</dd><dt>${k}</dt></div>`).join('')}</dl>`;

  /* atletas: une os nomes usados nas súmulas */
  const ALIAS = { 'amorim': 'Gustavo Amorim', 'jv': 'JV Feitosa', 'silveira': 'Lucas Silveira', 'bessa': 'Ian Bessa', 'gui andrade': 'Guilherme Andrade', 'gui gui': 'João Guilherme', 'gui correia': 'João Guilherme', 'jg correia': 'João Guilherme', 'erick junior': 'Juninho', 'roberto cesar': 'Robertinho' };
  const COMPLETO = { juninho: 'Erick Junior', robertinho: 'Roberto Cesar' };
  const RETRATOS = D.retratos || {};
  const FOTOS = (D.galeria || []).filter(f => f.comp);
  const retrato = (k, cls = '') => RETRATOS[k] ? `<img class="retrato ${cls}" src="${RETRATOS[k]}" alt="" loading="lazy">` : '';
  const who = n => ALIAS[norm(n)] || n;
  const athletes = new Map();
  const athlete = n => { const nome = who(n), k = slug(nome); if (!athletes.has(k)) athletes.set(k, { k, nome, gols: [], mvp: [], elenco: [] }); return athletes.get(k); };
  (D.jogadores || []).forEach(p => Object.assign(athlete(p.nome), { geral: p }));
  H.camp.forEach(c => {
    c.art.forEach(([n, v]) => athlete(n).gols.push([c, v]));
    if (c.mvp) athlete(c.mvp).mvp.push(c);
    (c.elenco || []).forEach(([pos, s]) => s.split(', ').forEach(x => { const [num, ...n] = x.split(' '); athlete(n.join(' ')).elenco.push([c, num, pos.replace(/s$/, '')]); }));
  });
  FOTOS.forEach(f => [...f.emPe, ...f.agachados].forEach(athlete));
  const SUM = window.RCA_SUMULAS || {};
  Object.entries(SUM).forEach(([id, jogos]) => Object.values(jogos).forEach(s => s.rel.forEach(([num, n]) => {
    const a = athlete(n);
    const x = (a.sum ||= {})[id] ||= { n: 0, num: new Set(), am: 0, vm: 0 };
    x.n++; if (num) x.num.add(num);
    x.am += s.am.filter(v => v === n).length; x.vm += s.vm.filter(v => v === n).length;
  })));
  const plural = (v, um, muitos) => `${v} ${v === 1 ? um : muitos}`;
  const sumula = (id, i) => {
    const s = SUM[id]?.[i]; if (!s || !s.rel.length) return '';
    const count = l => [...new Set(l)].map(n => `${link(n)}${l.filter(x => x === n).length > 1 ? ` (${l.filter(x => x === n).length})` : ''}`).join(', ');
    const gols = Object.entries(s.gols).map(([n, v]) => `${link(n)}${v > 1 ? ` (${v})` : ''}`);
    if (s.contra) gols.push(plural(s.contra, 'gol contra', 'gols contra'));
    const linha = (t, v) => v ? `<p><b>${t}:</b> ${v}</p>` : '';
    return `<details class="sumula"><summary>Súmula</summary>${linha('Gols do RCA', gols.join(', '))}${linha('Cartão amarelo', count(s.am))}${linha('Cartão vermelho', count(s.vm))}${linha('Relacionados', s.rel.map(([num, n]) => `<span>${num} ${link(n)}</span>`).join(', '))}</details>`;
  };
  const link = n => `<button type="button" class="name" data-atleta="${slug(who(n))}">${esc(n)}</button>`;
  const cname = c => `${c.nome} ${c.cat} ${c.ano}`;

  /* ---------- blocos ---------- */
  function resumo() {
    const list = camps(), t = tally(matches(list));
    const titles = list.filter(c => c.pos === 'Campeão').length;
    $('#resumo').innerHTML = figures([[t.j, 'jogos'], [t.V, 'vitórias'], [t.gp, 'gols marcados'], [list.length, 'competições'], [titles, titles === 1 ? 'título' : 'títulos'], [(100 * (t.V * 3 + t.E) / (t.j * 3 || 1)).toFixed(1).replace('.', ',') + '%', 'aproveitamento']])
      + bar(t) + `<p class="hnote">${t.V} vitórias, ${t.E} empates, ${t.D} derrotas e ${t.gc} gols sofridos. Placares de W.O. não entram na conta de gols.</p>`;
  }

  function campanhas() {
    const list = camps(), anos = [...new Set(list.map(c => c.ano))].sort();
    if (!anos.includes(+state.ano)) state.ano = '';
    $('#anos').innerHTML = ['', ...anos].map(a => `<button type="button" data-ano="${a}" aria-pressed="${String(state.ano) === String(a)}">${a || 'Todos os anos'}</button>`).join('');
    const ordem = { 'Campeão': 0, 'Vice-campeão': 1, '3º lugar': 2, 'Semifinal': 3, '5º lugar': 4, 'Quartas de final': 5, 'Fase de grupos': 6 };
    $('#campList').innerHTML = list.filter(c => !state.ano || c.ano === +state.ano).sort((a, b) => b.ano - a.ano || ordem[a.pos] - ordem[b.pos]).map(c => {
      const t = tally(c.jogos);
      return `<button type="button" class="camp camp--p${Math.min(ordem[c.pos], 3)}" data-camp="${c.id}">
        ${c.foto ? `<img src="images/times/${c.foto}.webp" alt="" loading="lazy">` : `<span class="camp__nophoto"><img src="images/marca.png" alt=""></span>`}
        <span class="camp__body">${emblema(c)}<strong>${esc(c.nome)}</strong><span>${esc(c.cat)}, ${c.ano}</span><em>${esc(c.pos)}</em>
        <span class="streak" aria-label="${t.V} vitórias, ${t.E} empates, ${t.D} derrotas">${c.jogos.map(j => `<i class="ved__${res(j)}" title="${RES[res(j)]} contra ${esc(H.adv[j.o].n)}"></i>`).join('')}</span></span></button>`;
    }).join('');
  }

  const RANKS = [['jogos', 'Mais jogos'], ['gols', 'Artilheiros'], ['ast', 'Assistências'], ['mvp', 'Melhor da partida']];
  function atletas() {
    $('#rankTabs').innerHTML = RANKS.map(([k, t]) => `<button type="button" data-rank="${k}" aria-pressed="${state.rank === k}">${t}</button>`).join('');
    const mods = state.m ? [state.m] : ['futsal', 'fut7'];
    $('#rankList').innerHTML = mods.map(m => {
      const l = H.rank[m][state.rank], max = l[0]?.[1] || 1;
      return `<div><h3>${MOD[m]}</h3><ol class="rank">${l.map(([n, v]) => `<li style="--w:${(v / max * 100).toFixed(0)}%">${link(n)}<b>${v}</b></li>`).join('')}</ol></div>`;
    }).join('');
  }

  function busca() {
    const q = norm(state.q);
    const l = [...athletes.values()].filter(a => !q || norm(`${a.nome} ${COMPLETO[a.k] || ''}`).includes(q)).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    $('#atletaList').innerHTML = l.length ? l.map(a => `<li>${retrato(a.k, 'retrato--mini')}${link(a.nome)}</li>`).join('') : '<li>Nenhum atleta com esse nome.</li>';
  }

  const h2h = () => {
    const m = new Map();
    matches(camps()).forEach(j => (j.idas ? j.idas.map(([p, c], i) => ({ ...j, p, c, idas: null, f: `${j.f} (${i ? 'volta' : 'ida'})` })) : [j]).forEach(g => { (m.get(g.o) || m.set(g.o, []).get(g.o)).push(g); }));
    return [...m].map(([id, l]) => ({ id, l, ...tally(l) }));
  };
  function adversarios() {
    const q = norm(state.q2 || '');
    const sort = { j: (a, b) => b.j - a.j || b.V - a.V, V: (a, b) => b.V - a.V || a.D - b.D, D: (a, b) => b.D - a.D || a.V - b.V, n: () => 0 }[state.ordem];
    const l = h2h().sort((a, b) => sort(a, b) || H.adv[a.id].n.localeCompare(H.adv[b.id].n, 'pt-BR'));
    const shown = l.filter(x => norm(H.adv[x.id].n).includes(q));
    $('#advCount').textContent = `${shown.length} ${shown.length === 1 ? 'adversário' : 'adversários'}`;
    $('#advList').innerHTML = shown.map(x => `<li><button type="button" data-adv="${x.id}">${badge(x.id)}<span class="adv__name"><b>${esc(H.adv[x.id].n)}</b><small>${x.j} ${x.j === 1 ? 'jogo' : 'jogos'}, gols ${x.gp} x ${x.gc}</small></span><span class="adv__ved"><i class="ved__V">${x.V}<span class="sr"> vitórias</span></i><i class="ved__E">${x.E}<span class="sr"> empates</span></i><i class="ved__D">${x.D}<span class="sr"> derrotas</span></i></span></button></li>`).join('') || '<li>Nenhum adversário com esse nome.</li>';
  }

  function times() {
    $('#timesList').innerHTML = H.times.filter(t => !state.m || t.m === state.m).map(t => `<figure class="pitch pitch--${t.m}"><figcaption>${esc(t.t)}${t.nota ? '<small>Montado pelos números do ano</small>' : ''}</figcaption><div class="pitch__field">${[...t.l].reverse().map(row => `<div>${row.map(n => n[0] === '~' ? `<span class="name">${esc(n.slice(1))}</span>` : link(n)).join('')}</div>`).join('')}</div></figure>`).join('');
    const mods = state.m ? [state.m] : ['futsal', 'fut7'];
    const tb = (title, key, unit) => `<div><h3>${title}</h3>${mods.map(m => `<h4>${MOD[m]}</h4><ul class="plain">${H[key][m].map(([n, v]) => `<li><span>${esc(n)}</span><b>${v} ${v === 1 && unit === 'jogos' ? 'jogo' : unit}</b></li>`).join('')}</ul>`).join('')}</div>`;
    $('#bastidores').innerHTML = tb('Vitórias no comando', 'tecnicos', 'vit.') + tb('Cidades onde jogamos', 'cidades', 'jogos');
  }

  /* ---------- janela de detalhe ---------- */
  const dlg = $('#ficha'), body = $('#fichaBody');
  function open(html, hash) {
    body.innerHTML = html;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    history.replaceState(null, '', '#' + hash);
    $('h2', body).focus();
  }
  /* emblema da competição, quando temos o oficial */
  const emblema = c => {
    const n = c.id.startsWith('futsal-') ? `futsal${c.ano}` : c.id.startsWith('sergipano-') ? 'fsefut7' : c.id.startsWith('redegol-brasil') ? 'redegol-brasil' : c.id.startsWith('redegol-') ? 'redegol' : c.id.startsWith('brasileiro-') ? 'brasileiro' : '';
    return n ? `<img class="emblema" src="images/competicoes/${n}.webp" alt="" loading="lazy">` : '';
  };
  const head = (title, sub) => `<h2 tabindex="-1">${esc(title)}</h2><p class="modal__sub">${esc(sub)}</p>`;

  function showCamp(id) {
    const c = H.camp.find(x => x.id === id); if (!c) return;
    const t = tally(c.jogos), max = c.art[0]?.[1] || 1;
    const capa = c.foto ? `images/times/${c.foto}.webp` : FOTOS.find(f => f.comp === c.id)?.src;
    open(`${capa ? `<img class="modal__photo" src="${capa}" alt="Time do RCA no ${esc(cname(c))}">` : ''}
      ${emblema(c)}${head(cname(c), `${c.pos}. ${MOD[c.m]}, ${c.org}.`)}
      ${figures([[t.j, 'jogos'], [t.V, 'vitórias'], [t.E, 'empates'], [t.D, 'derrotas'], [t.gp, 'gols pró'], [t.gc, 'gols contra']])}
      ${c.link ? `<p><a class="btn btn--orange btn--sm" href="${c.link}">Ver a campanha com os vídeos dos gols</a></p>` : ''}
      <h3>Jogos</h3><ul class="games">${c.jogos.map((j, i) => matchRow(j, j.f + (j.d ? `, ${j.d}` : ''), sumula(c.id, i))).join('')}</ul>
      ${c.art.length ? `<h3>Gols</h3><ol class="rank">${c.art.map(([n, v]) => `<li style="--w:${v / max * 100}%">${link(n)}<b>${v}</b></li>`).join('')}</ol>` : ''}
      ${c.mvp ? `<p class="mvp">Melhor jogador do RCA na competição: ${link(c.mvp)}</p>` : ''}
      ${(D.galeria || []).filter(f => f.camp === c.id).map(f => `<figure class="registro"><img src="${f.src}" alt="${esc(f.legenda)}" loading="lazy"><figcaption>${esc(f.legenda)}</figcaption></figure>`).join('')}
      ${c.premios ? `<h3>Premiações</h3><ul class="plain">${c.premios.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
      ${c.tabela ? `<h3>Grupo</h3><div class="hscroll"><table class="grp"><thead><tr><th scope="col">Time</th><th scope="col">J</th><th scope="col">V</th><th scope="col">E</th><th scope="col">D</th><th scope="col">SG</th><th scope="col">Pts</th></tr></thead><tbody>${c.tabela.map(([n, ...v]) => `<tr${n === 'RCA' ? ' class="me"' : ''}><th scope="row">${esc(n)}</th>${[v[0], v[1], v[2], v[3], v[4], v[5]].map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      ${c.elenco ? `<h3>Convocados</h3><dl class="squad">${c.elenco.map(([p, s]) => `<dt>${p}</dt><dd>${s.split(', ').map(x => { const [num, ...n] = x.split(' '); return `<span>${num} ${link(n.join(' '))}</span>`; }).join('')}</dd>`).join('')}<dt>Comissão</dt><dd><span>Felipe Dias (técnico)</span><span>Geovani Santos (auxiliar)</span></dd></dl>` : ''}`, 'c=' + id);
  }

  function showAtleta(k) {
    const a = athletes.get(k); if (!a) return;
    const g = a.geral, total = a.gols.reduce((s, [, v]) => s + v, 0);
    const played = new Map();
    a.elenco.forEach(([c, num, pos]) => played.set(c.id, { c, txt: `camisa ${num}, ${pos.toLowerCase()}` }));
    a.gols.forEach(([c, v]) => { const x = played.get(c.id) || { c, txt: '' }; x.txt = [x.txt, `${v} ${v === 1 ? 'gol' : 'gols'}`].filter(Boolean).join(', '); played.set(c.id, x); });
    a.mvp.forEach(c => { const x = played.get(c.id) || { c, txt: '' }; x.txt = [x.txt, 'melhor jogador do RCA na competição'].filter(Boolean).join(', '); played.set(c.id, x); });
    const fotos = FOTOS.filter(f => [...f.emPe, ...f.agachados].some(n => slug(who(n)) === k));
    const nums = g ? [[g.pj, 'jogos'], [g.gm, 'gols'], [g.ast, 'assistências']] : [[total, 'gols registrados'], [a.mvp.length, 'vezes melhor na competição']].filter(([v]) => v);
    let amarelos = 0, vermelhos = 0;
    Object.entries(a.sum || {}).forEach(([id, s]) => {
      const c = H.camp.find(x => x.id === id), x = played.get(id) || { c, txt: '' };
      const camisa = !a.elenco.some(([e]) => e.id === id) && s.num.size ? `camisa ${[...s.num].join(' e ')}` : '';
      x.txt = [x.txt, camisa, `${plural(s.n, 'jogo', 'jogos')} em súmula`].filter(Boolean).join(', ');
      played.set(id, x); amarelos += s.am; vermelhos += s.vm;
    });
    const cartoes = [amarelos && plural(amarelos, 'amarelo', 'amarelos'), vermelhos && plural(vermelhos, 'vermelho', 'vermelhos')].filter(Boolean).join(' e ');
    open(`<div class="perfil">${retrato(k)}<div>${head(a.nome, [COMPLETO[k], g ? g.pos : 'Atleta do RCA'].filter(Boolean).join(', '))}</div></div>
      ${nums.length ? figures(nums) : ''}
      ${cartoes ? `<p class="hnote">Cartões nas súmulas: ${cartoes}.</p>` : ''}
      ${played.size ? `<h3>Por competição</h3><ul class="plain plain--btn">${[...played.values()].sort((x, y) => x.c.ano - y.c.ano).map(x => `<li><button type="button" data-camp="${x.c.id}">${esc(cname(x.c))}</button><span>${esc(x.txt)}</span></li>`).join('')}</ul>` : g ? '<p>Os registros por competição deste atleta trazem apenas os totais.</p>' : ''}
      ${fotos.length ? `<h3>Nas fotos</h3><div class="nasfotos">${fotos.map(f => `<a href="fotos.html#${f.src.split('/').pop()}"><img src="${f.src}" alt="${esc(f.legenda)}" loading="lazy"><span>${esc(f.legenda)}</span></a>`).join('')}</div>` : ''}`, 'a=' + k);
  }

  function showAdv(id) {
    const x = h2h().find(y => y.id === id); if (!x) return;
    open(`<div class="modal__vs"><img src="images/icon-192.png" alt="RCA" width="64" height="64">${badge(id)}</div>
      ${head('RCA x ' + H.adv[id].n, state.m ? `Confrontos no ${MOD[state.m]}` : 'Todos os confrontos')}
      ${figures([[x.j, 'jogos'], [x.V, 'vitórias'], [x.E, 'empates'], [x.D, 'derrotas'], [x.gp, 'gols pró'], [x.gc, 'gols contra']])}
      <ul class="games">${x.l.map(j => matchRow(j, `${cname(j.camp)}, ${j.f}`)).join('')}</ul>`, 'x=' + id);
  }

  /* ---------- eventos ---------- */
  const render = () => { resumo(); campanhas(); atletas(); adversarios(); times(); };
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.m !== undefined) { state.m = d.m; document.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', x.dataset.m === d.m)); render(); }
    else if (d.ano !== undefined) { state.ano = d.ano; campanhas(); }
    else if (d.rank) { state.rank = d.rank; atletas(); }
    else if (d.camp) showCamp(d.camp);
    else if (d.atleta) showAtleta(d.atleta);
    else if (d.adv) showAdv(d.adv);
    else if (b.id === 'fichaClose') dlg.close();
  });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search));
  $('#qAtleta').addEventListener('input', e => { state.q = e.target.value; busca(); });
  $('#qAdv').addEventListener('input', e => { state.q2 = e.target.value; adversarios(); });
  $('#ordem').addEventListener('change', e => { state.ordem = e.target.value; adversarios(); });

  const top = () => root.style.setProperty('--top', (document.getElementById('header')?.offsetHeight || 0) + 'px');
  top(); addEventListener('resize', top);
  render(); busca();
  const h = () => { const [k, v] = location.hash.slice(1).split('='); if (v) ({ c: showCamp, a: showAtleta, x: showAdv })[k]?.(v); };
  h(); addEventListener('hashchange', h);
})();
