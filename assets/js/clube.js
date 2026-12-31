/* RCA — central de jogos, elenco, conquistas e comissão. Tudo calculado a partir de historico.js e data.js. */
(() => {
  'use strict';
  const H = window.RCA_HIST, D = window.RCA_DATA;
  if (!H || !D) return;
  const ROOT = document.body.dataset.root || '', P = ROOT === '' ? 'pages/' : ROOT === '/' ? '/pages/' : '';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-');
  const MOD = { futsal: 'Futsal', fut7: 'Fut7' };
  const RES = { V: 'Vitória', E: 'Empate', D: 'Derrota', N: 'Sem placar registrado' };
  const res = j => j.nd ? 'N' : j.wo || (j.p > j.c ? 'V' : j.p < j.c ? 'D' : 'E');
  const cname = c => `${c.nome} ${c.cat} ${c.ano}`;
  const emb = c => D.emblemas?.[c.id] ? `<img class="emb" src="${P}images/competicoes/${D.emblemas[c.id]}.webp" alt="" loading="lazy">` : '';
  const stats = (p) => `${P}estatisticas.html${p}`;
  const camps = () => [...H.camp].reverse().sort((a, b) => b.ano - a.ano);
  const crest = id => H.adv[id].e ? `<img src="${P}images/escudos/${id}.webp" alt="" loading="lazy" width="44" height="44">` : `<span class="crest-t" aria-hidden="true">${esc(H.adv[id].n[0])}</span>`;
  const chips = (list, on, label) => `<div class="tabs" role="group" aria-label="${label}">${list.map(([v, t]) => `<button type="button" class="chip" data-v="${v}" aria-pressed="${v === on}">${t}</button>`).join('')}</div>`;
  const onChip = (el, fn) => el.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; $$('.chip', b.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b)); fn(b.dataset.v, b.parentNode.getAttribute('aria-label')); });
  const MODS = [['', 'Tudo'], ['futsal', 'Futsal'], ['fut7', 'Fut7']];

  /* trilho horizontal com setas */
  const rail = (html, label) => `<div class="rail"><ul class="rail__list" tabindex="0" aria-label="${label}">${html}</ul>
    <div class="rail__nav"><button type="button" data-go="-1" aria-label="Anterior"></button><button type="button" data-go="1" aria-label="Próximo"></button></div></div>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-go]'); if (!b) return;
    const l = $('.rail__list', b.closest('.rail'));
    l.scrollBy({ left: b.dataset.go * l.clientWidth * .85, behavior: 'smooth' });
  });

  /* atletas: une fichas, números, competições e posições */
  const athletes = () => {
    const pos = new Map((D.jogadores || []).map(p => [p.nome, p.pos]));
    H.camp.forEach(c => (c.conv || []).forEach(([, n, gol]) => { if (gol && !pos.get(n)) pos.set(n, 'Goleiro'); }));
    Object.entries(H.pos || {}).forEach(([n, p]) => { if (!pos.get(n)) pos.set(n, p); });
    const names = new Set([...Object.keys(H.atletas), ...Object.keys(H.jg), ...Object.keys(H.camisa)]);
    /* inscritos que ainda não entraram em jogo ficam fora da lista */
    return [...names].filter(x => H.atletas[x] || H.jg[x] || x === 'Felipe Dias').map(nome => {
      const g = (D.jogadores || []).find(p => p.nome === nome), a = H.atletas[nome] || [g?.pj, g?.gm, g?.ast], k = slug(nome);
      return { nome, k, num: H.camisa[nome], pos: pos.get(nome) || '', pj: a[0], gm: a[1], ast: a[2], foto: D.retratos?.[k],
        mods: [...new Set(Object.keys(H.jg[nome] || {}).map(i => i.startsWith('futsal-') ? 'futsal' : 'fut7'))] };
    });
  };
  const n = (v, um, muitos) => v == null ? '' : `${v} ${v === 1 ? um : muitos}`;
  const card = a => `<li><a class="atl" href="${stats('#a=' + a.k)}">
    <span class="atl__img">${a.foto ? `<img src="${P}${a.foto}" alt="" loading="lazy">` : `<img class="atl__crest" src="${P}images/marca.png" alt="" loading="lazy">`}<b>${a.num ?? ''}</b></span>
    <span class="atl__t"><strong>${esc(a.nome)}</strong><span>${esc(a.pos || a.mods.map(m => MOD[m]).join(' e ') || 'Atleta')}</span><small>${[n(a.pj, 'jogo', 'jogos'), n(a.gm, 'gol', 'gols')].filter(Boolean).join(', ')}</small></span></a></li>`;

  const R = {};

  /* central: o último jogo realizado e o próximo agendado */
  R.matchCenter = el => {
    const hoje = new Date().toLocaleDateString('en-CA'), br = iso => iso.split('-').reverse().join('/');
    const meus = [...(D.jogos || [])].sort((a, b) => a.data.localeCompare(b.data));
    const logo = `<img src="${P}images/icon-192.png" alt="" width="44" height="44">`;
    const time = nome => `<span>${/\brca\b|real clube/i.test(nome) ? logo : `<span class="crest-t" aria-hidden="true">${esc(nome[0])}</span>`}${esc(nome)}</span>`;
    const agendado = (x, placar) => `<span class="mc__c">${esc(x.campeonato)}</span><span class="mc__f">${br(x.data)}${x.hora ? ' às ' + esc(x.hora) : ''}${x.local ? ', ' + esc(x.local) : ''}</span>
      <span class="mc__s">${time(x.casa)}<b>${esc(placar)}</b>${time(x.fora)}</span>`;
    let ultimo = '<p>Sem jogo registrado.</p>';
    const feito = meus.filter(x => x.placar != null).pop();
    const u = D.ultimoJogo, c = H.camp.find(x => x.id === u?.competicao), g = c?.jogos[u.jogo];
    if (feito) ultimo = `<div class="mc">${agendado(feito, feito.placar)}</div>`;
    else if (g) ultimo = `<a class="mc" href="${stats('#c=' + c.id)}"><span class="mc__c">${emb(c)}${esc(cname(c))}</span><span class="mc__f">${esc(g.f)}${g.d ? `, ${esc(g.d)}/${c.ano}` : ''}</span>
      <span class="mc__s"><span>${logo}RCA</span><b>${g.wo ? 'W.O.' : `${g.p} x ${g.c}`}</b><span>${crest(g.o)}${esc(H.adv[g.o].n)}</span></span><span class="mc__r mc__r--${res(g)}">${RES[res(g)]}</span></a>`;
    const p = meus.find(x => x.placar == null && x.data >= hoje);
    const proximo = p ? `<div class="mc">${agendado(p, 'x')}</div>` : `<div class="mc mc--vazio"><p><b>Aguardando definição do calendário</b>A data do próximo jogo aparece aqui assim que for confirmada.</p></div>`;
    el.innerHTML = `<div class="central__grid"><div><h3>Último jogo</h3>${ultimo}</div><div><h3>Próximo jogo</h3>${proximo}</div></div>`;
  };

  /* capa: relacionados nas competições do ano; sem competição no ano, os 10 principais */
  R.athleteRail = el => {
    const ano = new Date().getFullYear(), todos = athletes();
    const ids = new Set(H.camp.filter(c => c.ano === ano).map(c => c.id));
    const doAno = new Set([
      ...Object.entries(H.jg).filter(([, v]) => Object.keys(v).some(i => ids.has(i))).map(([x]) => x),
      ...H.camp.filter(c => ids.has(c.id)).flatMap(c => [...(c.conv || []).map(x => x[1]), ...(c.conf || [])]),
      /* o elenco de data.js é o da temporada indicada em clube.temporada */
      ...(Number(D.clube.temporada) === ano ? Object.values(D.elenco || {}).flatMap(m => Object.values(m).flat().map(p => p.nome)) : [])]);
    const lista = [...doAno].map(nome => todos.find(a => a.nome === nome) || { nome, k: slug(nome), pos: '', mods: [] });
    const principais = m => todos.filter(a => a.pj && (!m || a.mods.includes(m))).sort((a, b) => b.pj - a.pj || b.gm - a.gm).slice(0, 10);
    const sub = el.closest('section').querySelector('.head p');
    if (sub) sub.textContent = doAno.size ? `Relacionados para as competições de ${ano}.` : 'Os 10 que mais vestiram a camisa do clube.';
    if (doAno.size) { el.innerHTML = rail(lista.map(card).join(''), 'Atletas'); return; }
    const draw = m => rail(principais(m).map(card).join(''), 'Atletas');
    el.innerHTML = chips(MODS, '', 'Modalidade') + '<div></div>';
    const out = el.lastElementChild; out.innerHTML = draw('');
    onChip(el, v => { out.innerHTML = draw(v); });
  };

  R.athleteGrid = el => {
    const all = athletes(), s = { m: '', o: 'pj', q: '' };
    el.innerHTML = `<div class="finder">${chips(MODS, '', 'Modalidade')}
      <label>Ordenar por<select><option value="pj">Mais jogos</option><option value="gm">Mais gols</option><option value="num">Número da camisa</option><option value="nome">Nome</option></select></label>
      <label>Buscar<input type="search" placeholder="Nome ou posição"></label></div><p class="note" role="status"></p><ul class="atlgrid"></ul>`;
    const draw = () => {
      const l = all.filter(a => (!s.m || a.mods.includes(s.m)) && norm(`${a.nome} ${a.pos}`).includes(s.q))
        .sort((a, b) => (s.o === 'nome' ? 0 : s.o === 'num' ? (a.num ?? 999) - (b.num ?? 999) : (b[s.o] ?? -1) - (a[s.o] ?? -1)) || a.nome.localeCompare(b.nome, 'pt-BR'));
      $('[role=status]', el).textContent = l.length ? n(l.length, 'atleta', 'atletas') : 'Nenhum atleta encontrado. Confira o nome ou troque o filtro.';
      $('.atlgrid', el).innerHTML = l.map(card).join('');
    };
    onChip(el, v => { s.m = v; draw(); });
    $('select', el).addEventListener('change', e => { s.o = e.target.value; draw(); });
    $('input', el).addEventListener('input', e => { s.q = norm(e.target.value); draw(); });
    draw();
  };

  /* conquistas */
  const ORDEM = ['Campeão', 'Vice-campeão', '3º lugar'];
  const feitos = () => camps().filter(c => ORDEM.includes(c.pos)).sort((a, b) => ORDEM.indexOf(a.pos) - ORDEM.indexOf(b.pos));
  R.honors = el => {
    el.innerHTML = `<ul class="honors">${feitos().map((c, i) => `<li class="${i ? '' : 'is-gold'}"><a href="${P}titulos.html#${c.id}"><strong>${esc(c.pos)}</strong><span>${esc(c.nome)}</span><small>${esc(c.cat)}, ${c.ano}</small></a></li>`).join('')}</ul>`;
  };
  R.trophies = el => {
    el.innerHTML = feitos().map(c => `<article class="feito" id="${c.id}">
      ${c.foto ? `<img class="photo" src="images/times/${c.foto}.webp" alt="Time do RCA na ${esc(cname(c))}" loading="lazy">` : ''}
      <div>${emb(c)}<h2>${esc(c.pos)}</h2><h3>${esc(cname(c))}</h3>
      <ul class="feito__jogos">${c.jogos.map(j => `<li><span class="mc__r mc__r--${res(j)}" title="${RES[res(j)]}">${res(j)}</span><span>${esc(j.f)}</span><b>RCA ${j.wo ? 'W.O.' : `${j.p} x ${j.c}`} ${esc(H.adv[j.o].n)}</b></li>`).join('')}</ul>
      ${c.premios ? `<p><b>Premiações:</b> ${c.premios.map(esc).join('; ')}.</p>` : ''}
      ${c.mvp ? `<p><b>Melhor do RCA na competição:</b> ${esc(c.mvp)}.</p>` : ''}
      ${c.link ? `<p><a class="btn btn--navy btn--sm" href="2022.html">Ver a campanha com os vídeos</a></p>` : ''}</div></article>`).join('');
  };

  /* comissão técnica */
  const comissao = c => c.com || (c.elenco ? ['Felipe Dias (técnico)', 'Geovani Santos (auxiliar)'] : []);
  R.coaches = el => {
    const wins = new Map();
    Object.entries(H.tecnicos).forEach(([m, l]) => l.forEach(([nome, v]) => { (wins.get(nome) || wins.set(nome, {}).get(nome))[m] = v; }));
    const staff = new Map();
    camps().filter(c => !c.amistoso).forEach(c => comissao(c).forEach(x => { const m = x.match(/^(.*) \((.*)\)$/); if (m) (staff.get(m[1]) || staff.set(m[1], []).get(m[1])).push([c, m[2]]); }));
    const total = k => Object.values(wins.get(k) || {}).reduce((a, b) => a + b, 0);
    el.innerHTML = `<div class="coaches">${[...staff].sort((a, b) => total(b[0]) - total(a[0]) || b[1].length - a[1].length).map(([nome, l]) => `<article class="coach">
      <h3>${esc(nome)}</h3><p>${[...new Set(l.map(x => x[1]))].map(f => f[0].toUpperCase() + f.slice(1)).join(' e ')}</p>
      ${total(nome) ? `<p class="coach__w"><b>${total(nome)}</b> ${total(nome) === 1 ? 'vitória' : 'vitórias'} como técnico (${Object.entries(wins.get(nome)).map(([m, v]) => `${v} no ${MOD[m]}`).join(', ')})</p>` : ''}
      <details><summary>${n(l.length, 'campanha', 'campanhas')}</summary><ul>${l.map(([c, f]) => `<li><a href="${stats('#c=' + c.id)}">${esc(cname(c))}</a><small>${esc(f)}</small></li>`).join('')}</ul></details></article>`).join('')}</div>`;
  };

  /* todos os resultados, por competição */
  R.results = el => {
    const s = { Modalidade: '', Ano: '' };
    const anos = [...new Set(H.camp.map(c => c.ano))].sort((a, b) => b - a);
    el.innerHTML = chips(MODS, '', 'Modalidade') + chips([['', 'Todos os anos'], ...anos.map(a => [String(a), a])], '', 'Ano') + '<div></div>';
    const out = el.lastElementChild;
    const draw = () => {
      out.innerHTML = camps().filter(c => (!s.Modalidade || c.m === s.Modalidade) && (!s.Ano || String(c.ano) === s.Ano)).map((c, i) => `<details class="res" ${i ? '' : 'open'}><summary><span>${emb(c)}${esc(cname(c))}</span><small>${c.amistoso ? '' : esc(c.pos) + ', '}${n(c.jogos.length, 'jogo', 'jogos')}</small></summary>
        <ul>${c.jogos.map(j => `<li><span class="mc__r mc__r--${res(j)}" title="${RES[res(j)]}">${j.nd ? '–' : res(j)}</span><span class="res__f">${esc(j.f)}${j.d ? ', ' + esc(j.d) : ''}${j.fim ? ', eliminados' : ''}</span><span class="res__s">${j.nd ? 'Adversário e placar sem registro' : `RCA <b>${j.wo ? 'W.O.' : `${j.p} x ${j.c}`}</b> ${esc(j.o ? H.adv[j.o].n : 'adversário sem registro')}`}</span></li>`).join('')}</ul>
        <p><a class="more" href="${stats('#c=' + c.id)}">Ver gols e convocados</a></p></details>`).join('') || '<p class="note">Nenhum jogo com esse filtro.</p>';
    };
    onChip(el, (v, grupo) => { s[grupo] = v; draw(); });
    draw();
  };

  R.numbers = el => {
    const N = D.numeros;
    el.innerHTML = [[N.jogos, 'jogos disputados'], [N.vitorias, 'vitórias'], [N.gols, 'gols marcados'], [N.titulos, 'título']].map(([v, t]) => `<div class="stat"><b>${v}</b><span>${t}</span></div>`).join('');
  };

  $$('[data-club]').forEach(el => R[el.dataset.club]?.(el));
  if (location.hash && !location.hash.includes('=')) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
