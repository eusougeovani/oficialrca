/* Página "Estatísticas": tudo é calculado a partir de historico.js e data.js */
(() => {
  'use strict';
  const H = window.RCA_HIST, D = window.RCA_DATA, root = document.getElementById('hist');
  if (!H || !root) return;
  const $ = (s, c = document) => c.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-');
  const MOD = { futsal: 'Futsal', fut7: 'Fut7' };
  const RES = { V: 'Vitória', E: 'Empate', D: 'Derrota', N: 'Sem placar registrado' };
  const res = j => j.nd ? 'N' : j.wo || (j.p > j.c ? 'V' : j.p < j.c ? 'D' : 'E');
  const tally = list => list.reduce((t, j) => { t.j++; if (j.nd) { t.nd++; return t; } t[res(j)]++; t.gp += j.p || 0; t.gc += j.c || 0; return t; }, { j: 0, V: 0, E: 0, D: 0, gp: 0, gc: 0, nd: 0 });
  const rotulo = r => r === 'N' ? '–' : r;
  const contra = j => j.o ? H.adv[j.o].n : 'Adversário sem registro';
  const state = { m: '', ano: '', rank: 'jogos', q: '', adv: '' };
  H.camp.forEach(c => c.jogos.forEach(g => { g.m = c.m; }));
  const camps = () => H.camp.filter(c => !state.m || c.m === state.m);
  const matches = list => list.flatMap(c => c.jogos.map(j => ({ ...j, camp: c })));
  const badge = id => { if (!id) return '<span class="crest crest--t" aria-hidden="true">?</span>'; const a = H.adv[id]; return a.e ? `<img class="crest" src="images/escudos/${id}.webp" alt="" loading="lazy" width="36" height="36">` : `<span class="crest crest--t" aria-hidden="true">${esc(a.n.split(' ').map(w => w[0]).join('').slice(0, 2))}</span>`; };
  const score = j => j.nd ? '–' : j.wo ? 'W.O.' : `${j.p}<i>x</i>${j.c}`;
  const extra = j => [j.fim && 'eliminados nesta fase', j.wo && `${j.wo === 'V' ? 'a favor do RCA' : 'para o adversário'}${j.m === 'fut7' ? ' (vale 2 x 0)' : ''}`, j.pen && `shoot-outs ${j.pen[0]} x ${j.pen[1]}`, j.idas && `ida e volta: ${j.idas.map(x => x.join(' x ')).join(' e ')}`].filter(Boolean).join(', ');
  const matchRow = (j, sub, extraHtml = '') => `<li class="game"><span class="rtag rtag--${res(j)}" title="${RES[res(j)]}">${rotulo(res(j))}<span class="sr"> ${RES[res(j)]}</span></span>${badge(j.o)}<span class="game__who"><b>${esc(contra(j))}</b><small>${esc(sub)}${extra(j) ? ', ' + esc(extra(j)) : ''}</small></span><span class="game__score">${score(j)}</span>${extraHtml}</li>`;
  const bar = t => `<div class="ved" role="img" aria-label="${t.V} vitórias, ${t.E} empates, ${t.D} derrotas">${['V', 'E', 'D'].map(r => t[r] ? `<span class="ved__${r}" style="flex:${t[r]}">${t[r]}</span>` : '').join('')}</div>`;
  const figures = l => `<dl class="figs">${l.map(([v, k]) => `<div><dd>${v}</dd><dt>${k}</dt></div>`).join('')}</dl>`;

  /* atletas: une os nomes usados nas súmulas */
  const ALIAS = { 'ryan teles': 'Ryan Telles', 'amorim': 'Gustavo Amorim', 'jv': 'JV Feitosa', 'silveira': 'Lucas Silveira', 'bessa': 'Ian Bessa', 'gui andrade': 'Guilherme Andrade', 'gui gui': 'João Guilherme', 'gui correia': 'João Guilherme', 'jg correia': 'João Guilherme', 'erick junior': 'Juninho', 'roberto cesar': 'Robertinho', 'amorim': 'Gustavo Amorim', 'ribeirinho': 'Ribeiro', 'rafael': 'Rafael Aguiar', 'adriano rodrigues': 'Adriano', 'argos prado': 'Argos', 'alisson alimito': 'Alisson Ribeiro', 'antonio melquiades': 'Antônio Barbosa', 'kaiky rafael': 'Kaiky Mota', 'luiggi rios': 'Luiggi Gabriel', 'luiggi': 'Luiggi Gabriel', 'miguel': 'Miguel Luiz', 'lobo': 'Rafael Lobo', 'joao victor sales': 'JV Sales', 'daniel portilho': 'Carioca', 'guilherme oliveira': 'Guica', 'igor leonardo': 'Igor', 'matheus menezes': 'Russo' };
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
  H.camp.forEach(c => (c.conv || []).forEach(([num, n, gol]) => { const a = athlete(n); a.elenco.push([c, num, gol ? 'Goleiro' : '']); }));
  H.camp.forEach(c => (c.conf || []).forEach(n => athlete(n).elenco.push([c, '', ''])));
  Object.entries(H.atletas).forEach(([n, v]) => { athlete(n).pdf = v; });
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
    return `<details class="sumula"><summary>Súmula</summary>${linha('Gols do RCA', gols.join(', '))}${linha('Cartão amarelo', count(s.am))}${linha('Cartão vermelho', count(s.vm))}${linha('Relacionados', s.rel.map(([, n]) => `<span>${camisa(n)} ${link(n)}</span>`).join(', '))}</details>`;
  };
  const camisa = n => H.camisa?.[who(n)] ?? '';
  const link = n => `<button type="button" class="name" data-atleta="${slug(who(n))}">${esc(who(n))}</button>`;
  const cname = c => `${c.nome} ${c.cat} ${c.ano}`;

  /* ---------- blocos ---------- */
  function resumo() {
    const list = camps(), t = tally(matches(list));
    const semPlacar = list.filter(c => c.jogos.every(j => j.nd)).reduce((s, c) => s + c.art.reduce((a, [, v]) => a + v, 0), 0);
    const titles = list.filter(c => c.pos === 'Campeão').length;
    $('#resumo').innerHTML = figures([[t.j, 'jogos'], [t.V, 'vitórias'], [t.gp + semPlacar, 'gols marcados'], [list.filter(c => !c.amistoso).length, 'competições'], [titles, titles === 1 ? 'título' : 'títulos'], [(100 * (t.V * 3 + t.E) / ((t.j - t.nd) * 3 || 1)).toFixed(1).replace('.', ',') + '%', 'aproveitamento']])
      + bar(t) + `<p class="hnote">${t.V} vitórias, ${t.E} empates, ${t.D} derrotas e ${t.gc} gols sofridos.${t.nd ? ` Os ${t.nd} jogos sem placar registrado contam no total de jogos${semPlacar ? `, e os ${semPlacar} gols registrados neles entram nos gols marcados` : ''}.` : ''}</p>`;
  }

  function campanhas() {
    const list = camps(), anos = [...new Set(list.map(c => c.ano))].sort();
    if (!anos.includes(+state.ano)) state.ano = '';
    $('#anos').innerHTML = ['', ...anos].map(a => `<button type="button" data-ano="${a}" aria-pressed="${String(state.ano) === String(a)}">${a || 'Todos os anos'}</button>`).join('');
    const ordem = { 'Campeão': 0, 'Vice-campeão': 1, '3º lugar': 2, 'Semifinal': 3, '5º lugar': 4, 'Quartas de final': 5, 'Fase de grupos': 6 };
    $('#campList').innerHTML = list.filter(c => !c.amistoso && (!state.ano || c.ano === +state.ano)).sort((a, b) => b.ano - a.ano || ordem[a.pos] - ordem[b.pos]).map(c => {
      const t = tally(c.jogos);
      return `<button type="button" class="camp camp--p${Math.min(ordem[c.pos], 3)}" data-camp="${c.id}">
        ${c.foto ? `<img src="images/times/${c.foto}.webp" alt="" loading="lazy">` : `<span class="camp__nophoto"><img src="images/marca.png" alt=""></span>`}
        <span class="camp__body">${emblema(c)}<strong>${esc(c.nome)}</strong><span>${esc(c.cat)}, ${c.ano}</span><em>${esc(c.pos)}</em>
        <span class="streak" aria-label="${t.V} vitórias, ${t.E} empates, ${t.D} derrotas">${c.jogos.map(j => `<i class="ved__${res(j)}" title="${RES[res(j)]}, ${esc(contra(j))}"></i>`).join('')}</span></span></button>`;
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
    $('#atletaList').innerHTML = l.length ? l.map(a => `<li>${link(a.nome)}</li>`).join('') : '<li>Nenhum atleta com esse nome.</li>';
  }

  const h2h = () => {
    const m = new Map();
    matches(camps()).filter(j => j.o).forEach(j => (j.idas ? j.idas.map(([p, c], i) => ({ ...j, p, c, idas: null, f: `${j.f} (${i ? 'volta' : 'ida'})` })) : [j]).forEach(g => { (m.get(g.o) || m.set(g.o, []).get(g.o)).push(g); }));
    return [...m].map(([id, l]) => ({ id, l, ...tally(l) }));
  };
  const qAdv = $('#qAdv'), advGrid = $('#advGrid');
  const nomeAdv = id => H.adv[id].n;
  const achados = () => h2h().filter(x => norm(nomeAdv(x.id)).includes(norm(qAdv.value))).sort((a, b) => nomeAdv(a.id).localeCompare(nomeAdv(b.id), 'pt-BR'));
  function escudos() {
    const l = achados();
    advGrid.innerHTML = l.map(x => `<li><button type="button" data-adv="${x.id}" aria-pressed="${state.adv === x.id}">${badge(x.id)}<span>${esc(nomeAdv(x.id))}</span></button></li>`).join('') || '<li class="vazio">Nenhum adversário com esse nome.</li>';
    $('#advStatus').textContent = plural(l.length, 'adversário', 'adversários');
  }
  function adversarios() {
    const x = state.adv && h2h().find(y => y.id === state.adv);
    escudos();
    $('#advDados').innerHTML = !state.adv ? '<p class="vazio">Toque em um escudo para ver o retrospecto.</p>'
      : !x ? `<p class="vazio">Sem jogos contra ${esc(nomeAdv(state.adv))} no ${MOD[state.m]}.</p>`
      : `<div class="modal__vs"><img src="images/icon-192.png" alt="RCA" width="64" height="64">${badge(x.id)}<h3>RCA x ${esc(nomeAdv(x.id))}</h3></div>
        ${figures([[x.j, 'jogos'], [x.V, 'vitórias'], [x.E, 'empates'], [x.D, 'derrotas'], [x.gp, 'gols pró'], [x.gc, 'gols contra']])}
        <ul class="games">${x.l.map(j => matchRow(j, `${cname(j.camp)}, ${j.f}`)).join('')}</ul>`;
  }
  const escolher = id => {
    if (!H.adv[id]) return;
    state.adv = id; adversarios(); history.replaceState(null, '', '#x=' + id);
    advGrid.querySelector(`[data-adv="${id}"]`)?.focus({ preventScroll: true });
    const d = $('#advDados');
    if (d.getBoundingClientRect().top > innerHeight * .7) d.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  qAdv.addEventListener('input', () => { escudos(); advGrid.scrollTop = 0; });
  qAdv.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); const l = achados(); if (l.length) escolher(l[0].id); } });
  advGrid.addEventListener('click', e => { const b = e.target.closest('[data-adv]'); if (b) escolher(b.dataset.adv); });

  function times() {
    $('#timesList').innerHTML = H.times.filter(t => !state.m || t.m === state.m).map(t => `<figure class="pitch pitch--${t.m}"><figcaption>${esc(t.t)}</figcaption><div class="pitch__field">${[...t.l].reverse().map(row => `<div>${row.map(n => n[0] === '~' ? `<span class="name">${esc(n.slice(1))}</span>` : link(n)).join('')}</div>`).join('')}</div></figure>`).join('');
    const mods = state.m ? [state.m] : ['futsal', 'fut7'];
    const tb = (title, key, unit) => `<div><h3>${title}</h3>${mods.map(m => `<h4>${MOD[m]}</h4><ul class="plain">${H[key][m].map(([n, v]) => `<li><span>${esc(n)}</span><b>${v} ${v === 1 && unit === 'jogos' ? 'jogo' : unit}</b></li>`).join('')}</ul>`).join('')}</div>`;
    $('#bastidores').innerHTML = tb('Vitórias no comando', 'tecnicos', 'vit.') + mapa();
  }

  /* mapa de Sergipe: cidades onde o clube jogou, sem separar por modalidade */
  const cidadeKey = n => norm(n.replace('N. Sra.', 'Nossa Senhora')).replace(/[’']/g, '');
  function mapa() {
    const tot = new Map();
    Object.values(H.cidades).flat().forEach(([n, v]) => tot.set(n, (tot.get(n) || 0) + v));
    const M = window.RCA_MAPA, se = new Map(), fora = [];
    tot.forEach((v, n) => { const [nome, uf] = n.split('/'); if (uf === 'SE') se.set(cidadeKey(nome), v); else fora.push([n, v]); });
    const jogadas = M.mun.map(([n]) => [n, se.get(cidadeKey(n))]).filter(x => x[1]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt-BR'));
    return `<div class="mapa"><h3>Cidades onde jogamos</h3><div class="mapa__area">
      <svg viewBox="0 0 ${M.w} ${M.h}" role="group" aria-label="Mapa de Sergipe com as cidades onde o RCA jogou">${M.mun.map(([n, d]) => { const v = se.get(cidadeKey(n)); return `<path d="${d}" data-cidade="${esc(n)}" data-n="${v || 0}"${v ? ` class="jogou" tabindex="0" role="img" aria-label="${esc(n)}: ${plural(v, 'jogo', 'jogos')}"` : ''}/>`; }).join('')}</svg>
      <p class="mapa__dica" hidden></p></div>
      <ul class="mapa__lista">${jogadas.map(([n, v]) => `<li><button type="button" data-ver="${esc(n)}">${esc(n)} <b>${v}</b></button></li>`).join('')}${fora.map(([n, v]) => `<li class="fora">${esc(n)} <b>${v}</b></li>`).join('')}</ul></div>`;
  }
  function destacar(nome) {
    const area = $('#bastidores .mapa__area'); if (!area) return;
    const dica = $('.mapa__dica', area);
    area.querySelector('path.ativo')?.classList.remove('ativo');
    const p = nome && [...area.querySelectorAll('path')].find(x => x.dataset.cidade === nome);
    dica.hidden = !p; if (!p) return;
    const v = +p.dataset.n;
    p.classList.add('ativo');
    dica.innerHTML = `<b>${esc(nome)}</b>${v ? plural(v, 'jogo', 'jogos') : 'Nenhum jogo'}`;
    const a = area.getBoundingClientRect(), r = p.getBoundingClientRect(), meio = dica.offsetWidth / 2;
    dica.style.left = Math.min(Math.max(r.left + r.width / 2 - a.left, meio), a.width - meio) + 'px';
    dica.style.top = Math.max(r.top - a.top - dica.offsetHeight - 6, 0) + 'px';
  }
  const bast = $('#bastidores');
  const alvo = e => e.target.closest?.('path[data-cidade], [data-ver]');
  const ver = e => { const x = alvo(e); if (x) destacar(x.dataset.cidade || x.dataset.ver); };
  bast.addEventListener('pointerover', e => { const x = alvo(e); if (x && !x.classList.contains('ativo')) ver(e); });
  bast.addEventListener('click', ver);
  bast.addEventListener('focusin', e => { const x = alvo(e); if (x && !x.classList.contains('ativo')) ver(e); });
  bast.addEventListener('pointerout', e => { if (e.pointerType === 'mouse' && alvo(e) && !e.relatedTarget?.closest?.('path[data-cidade], [data-ver]')) destacar(); });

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
    const n = window.RCA_DATA?.emblemas?.[c.id];
    return n ? `<img class="emblema" src="images/competicoes/${n}.webp" alt="" loading="lazy">` : '';
  };
  const head = (title, sub) => `<h2 tabindex="-1">${esc(title)}</h2><p class="modal__sub">${esc(sub)}</p>`;

  function showCamp(id) {
    const c = H.camp.find(x => x.id === id); if (!c) return;
    const t = tally(c.jogos), max = c.art[0]?.[1] || 1;
    open(`${head(cname(c), c.amistoso ? `Jogo amistoso de ${MOD[c.m]}.` : `${c.pos}. ${MOD[c.m]}, ${c.org}.`)}
      ${t.nd === t.j ? `<p class="vazio">${t.j} jogos disputados. Adversários e placares não foram registrados.</p>` : figures([[t.j, 'jogos'], [t.V, 'vitórias'], [t.E, 'empates'], [t.D, 'derrotas'], [t.gp, 'gols pró'], [t.gc, 'gols contra']])}
      ${c.link ? `<p><a class="btn btn--orange btn--sm" href="${c.link}">Ver a campanha com os vídeos dos gols</a></p>` : ''}
      <h3>Jogos</h3><ul class="games">${c.jogos.map((j, i) => matchRow(j, j.f + (j.d ? `, ${j.d}` : ''), sumula(c.id, i))).join('')}</ul>
      <h3>Gols</h3>${c.art.length ? `<ol class="rank">${c.art.map(([n, v]) => `<li style="--w:${v / max * 100}%">${link(n)}<b>${v}</b></li>`).join('')}</ol>` : '<p class="vazio">Sem registro.</p>'}
      ${c.amistoso ? '' : `<h3>Melhor jogador do RCA na competição</h3><p>${c.mvp ? link(c.mvp) : '<span class="vazio">Sem registro.</span>'}</p>`}
      ${convocados(c)}
      ${c.premios ? `<h3>Premiações</h3><ul class="plain">${c.premios.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
      ${c.tabela ? `<h3>Grupo</h3><div class="hscroll"><table class="grp"><thead><tr><th scope="col">Time</th><th scope="col">J</th><th scope="col">V</th><th scope="col">E</th><th scope="col">D</th><th scope="col">SG</th><th scope="col">Pts</th></tr></thead><tbody>${c.tabela.map(([n, ...v]) => `<tr${n === 'RCA' ? ' class="me"' : ''}><th scope="row">${esc(n)}</th>${v.slice(0, 6).map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}`, 'c=' + id);
  }

  /* convocados: mesmo formato em todas as competições.
     Fontes, nesta ordem: lista oficial; senão súmulas; senão gols, destaque e fotos (parcial). */
  function convocados(c) {
    const lista = new Map();
    const add = (n, num) => { const k = slug(who(n)); const x = lista.get(k) || { nome: who(n), num: '' }; if (num && !x.num) x.num = num; lista.set(k, x); };
    const sums = Object.values(SUM[c.id] || {}).filter(s => s.rel.length);
    const fotos = FOTOS.filter(f => f.comp === c.id);
    const goleiros = new Set((c.conv || []).filter(x => x[2]).map(x => slug(who(x[1]))));
    if (c.conv) c.conv.forEach(([num, n]) => add(n, num && String(num).padStart(2, '0')));
    else if (c.elenco) c.elenco.forEach(([, s]) => s.split(', ').forEach(x => { const [num, ...n] = x.split(' '); add(n.join(' '), num); }));
    else {
      sums.forEach(s => s.rel.forEach(([num, n]) => add(n, num && String(num).padStart(2, '0'))));
      if (sums.length !== c.jogos.length) {
        c.art.forEach(([n]) => add(n)); if (c.mvp) add(c.mvp);
        fotos.forEach(f => [...f.emPe, ...f.agachados].forEach(n => add(n)));
      }
    }
    (c.conf || []).forEach(n => add(n));
    const comissao = c.com ? c.com : c.elenco ? ['Felipe Dias (técnico)', 'Geovani Santos (auxiliar)'] : [...new Set(fotos.flatMap(f => f.comissao || []))];
    lista.forEach(x => { x.num = camisa(x.nome); });
    const l = [...lista.values()].sort((a, b) => (a.num ? +a.num : 999) - (b.num ? +b.num : 999) || a.nome.localeCompare(b.nome, 'pt-BR'));
    return `<h3>Convocados</h3>
      ${l.length ? `<ul class="squad">${l.map(x => `<li><span>${x.num || '–'}</span>${link(x.nome)}${goleiros.has(slug(x.nome)) ? '<small>goleiro</small>' : ''}</li>`).join('')}</ul>` : '<p class="vazio">Sem registro.</p>'}
      <p><b>Comissão:</b> ${comissao.length ? comissao.map(esc).join(', ') : '<span class="vazio">sem registro</span>'}</p>`;
  }

  function showAtleta(k) {
    const a = athletes.get(k); if (!a) return;
    const g = a.geral, [pj, gm, ast, mvp] = a.pdf || [];
    const played = new Map();
    const row = c => played.get(c.id) || played.set(c.id, { c, num: new Set(), jogos: 0, gols: 0, mvp: false }).get(c.id);
    a.elenco.forEach(([c, num]) => { const x = row(c); if (num) x.num.add(+num); });
    a.gols.forEach(([c, v]) => { row(c).gols += v; });
    a.mvp.forEach(c => { row(c).mvp = true; });
    let am = 0, vm = 0;
    Object.entries(a.sum || {}).forEach(([id, s]) => {
      const x = row(H.camp.find(c => c.id === id));
      if (!x.num.size) s.num.forEach(n => x.num.add(+n));
      x.jogos = s.n; /* no Fut7 todo relacionado entra em campo */
      am += s.am; vm += s.vm;
    });
    FOTOS.filter(f => [...f.emPe, ...f.agachados].some(n => slug(who(n)) === k)).forEach(f => { const c = H.camp.find(c => c.id === f.comp); if (c && !c.conv) row(c); });
    /* jogos por competição já distribuídos (ver build/part.py) */
    Object.entries(H.jg?.[a.nome] || {}).forEach(([id, n]) => { row(H.camp.find(c => c.id === id)).jogos = n; });
    const posElenco = a.elenco.map(e => e[2]).find(p => p && p !== 'Inscrito');
    const v = x => x ?? 0;
    const campos = [[pj ?? '–', 'Jogos'], [v(gm), 'Gols'], [v(ast), 'Assistências'], [am, 'Amarelo'], [vm, 'Vermelho'], [v(mvp), 'MVP']];
    const linhas = [...played.values()].sort((x, y) => x.c.ano - y.c.ano);
    open(`<div class="perfil">${retrato(k)}<div><h2 tabindex="-1">${esc(a.nome)}</h2>${COMPLETO[k] ? `<p class="modal__sub">${esc(COMPLETO[k])}</p>` : ''}<p class="posicao"><b>Posição:</b> ${esc(g?.pos || posElenco || H.pos?.[a.nome] || 'não informada')}</p>${camisa(a.nome) ? `<p class="posicao"><b>Camisa:</b> ${camisa(a.nome)}</p>` : ''}</div></div>
      <dl class="ficha">${campos.map(([n, t]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`).join('')}</dl>
      
      <h3>Por competição</h3>${linhas.length ? `<div class="hscroll"><table class="grp comps"><thead><tr><th scope="col">Competição</th><th scope="col">Jogos</th><th scope="col">Gols</th><th scope="col">Melhor do RCA</th></tr></thead><tbody>${linhas.map(x => `<tr><th scope="row"><button type="button" data-camp="${x.c.id}">${esc(cname(x.c))}</button></th><td>${x.jogos || '–'}</td><td>${x.gols}</td><td>${x.mvp ? 'Sim' : 'Não'}</td></tr>`).join('')}</tbody></table></div>` : '<p class="vazio">Sem registro.</p>'}`, 'a=' + k);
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
    else if (b.id === 'fichaClose') dlg.close();
  });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search));
  $('#qAtleta').addEventListener('input', e => { state.q = e.target.value; busca(); });

  const top = () => root.style.setProperty('--top', (document.getElementById('header')?.offsetHeight || 0) + 'px');
  top(); addEventListener('resize', top);
  render(); busca();
  const h = () => { const [k, v] = location.hash.slice(1).split('='); if (!v) return; if (k === 'x') { escolher(v); $('#confrontos').scrollIntoView(); } else ({ c: showCamp, a: showAtleta })[k]?.(v); };
  h(); addEventListener('hashchange', h);
})();
