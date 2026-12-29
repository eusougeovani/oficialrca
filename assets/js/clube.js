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
  const RES = { V: 'Vitória', E: 'Empate', D: 'Derrota' };
  const res = j => j.wo || (j.p > j.c ? 'V' : j.p < j.c ? 'D' : 'E');
  const cname = c => `${c.nome} ${c.cat} ${c.ano}`;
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

  /* último jogo de cada campanha */
  R.lastGames = el => {
    const draw = m => rail(camps().filter(c => !m || c.m === m).map(c => {
      const j = c.jogos[c.jogos.length - 1];
      return `<li><a class="mc" href="${stats('#c=' + c.id)}"><span class="mc__c">${esc(cname(c))}</span><span class="mc__f">${esc(j.f)}${j.d ? ', ' + esc(j.d) : ''}</span>
        <span class="mc__s"><span><img src="${P}images/icon-192.png" alt="" width="44" height="44">RCA</span><b>${j.wo ? 'W.O.' : `${j.p} x ${j.c}`}</b><span>${crest(j.o)}${esc(H.adv[j.o].n)}</span></span>
        <span class="mc__r mc__r--${res(j)}">${RES[res(j)]}${j.pen ? `, ${j.pen[0]} x ${j.pen[1]} nos shoot-outs` : ''}</span></a></li>`;
    }).join(''), 'Último jogo de cada campanha');
    el.innerHTML = chips(MODS, '', 'Modalidade') + '<div></div>';
    const out = el.lastElementChild; out.innerHTML = draw('');
    onChip(el, v => { out.innerHTML = draw(v); });
  };

  R.athleteRail = el => {
    const list = athletes().filter(a => a.pj).sort((a, b) => b.pj - a.pj).slice(0, 14);
    const draw = m => rail(list.filter(a => !m || a.mods.includes(m)).map(card).join(''), 'Atletas');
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
  const feitos = () => camps().filter(c => ['Campeão', 'Vice-campeão', '3º lugar'].includes(c.pos))
    .sort((a, b) => ['Campeão', 'Vice-campeão', '3º lugar'].indexOf(a.pos) - ['Campeão', 'Vice-campeão', '3º lugar'].indexOf(b.pos));
  R.honors = el => {
    const semi = H.camp.filter(c => c.pos === 'Semifinal').length;
    el.innerHTML = `<ul class="honors">${feitos().map((c, i) => `<li class="${i ? '' : 'is-gold'}"><a href="${stats('#c=' + c.id)}"><strong>${esc(c.pos)}</strong><span>${esc(c.nome)}</span><small>${esc(c.cat)}, ${c.ano}</small></a></li>`).join('')}
      <li><a href="${P}titulos.html#campanhas"><strong>${semi} semifinais</strong><span>Futsal e Fut7</span><small>2022 e 2023</small></a></li></ul>`;
  };
  R.placements = el => {
    const ord = ['Campeão', 'Vice-campeão', '3º lugar', 'Semifinal', '5º lugar', 'Quartas de final', 'Fase de grupos'];
    el.innerHTML = `<div class="scroll"><table><thead><tr><th>Competição</th><th>Ano</th><th>Modalidade</th><th>Chegou a</th><th>Melhor do RCA</th></tr></thead><tbody>${camps().sort((a, b) => ord.indexOf(a.pos) - ord.indexOf(b.pos) || b.ano - a.ano).map(c =>
      `<tr><td><a class="more" href="${stats('#c=' + c.id)}">${esc(c.nome)}</a><small>${esc(c.cat)}</small></td><td>${c.ano}</td><td>${MOD[c.m]}</td><td>${c.pos === 'Campeão' ? '<b>Campeão</b>' : esc(c.pos)}</td><td>${c.mvp ? `<a href="${stats('#a=' + slug(c.mvp))}">${esc(c.mvp)}</a>` : '–'}</td></tr>`).join('')}</tbody></table></div>`;
  };
  R.awards = el => {
    el.innerHTML = H.camp.filter(c => c.premios).map(c => `<h3>${esc(cname(c))}</h3><div class="list">${c.premios.map(p => { const [k, v] = p.split(': ');
      return `<div><span class="k">${c.ano}</span><div><b>${esc(v || k)}</b><small>${v ? esc(k) : ''}</small></div></div>`; }).join('')}</div>`).join('');
  };

  /* comissão técnica */
  const comissao = c => c.com || (c.elenco ? ['Felipe Dias (técnico)', 'Geovani Santos (auxiliar)'] : []);
  R.coaches = el => {
    const wins = new Map();
    Object.entries(H.tecnicos).forEach(([m, l]) => l.forEach(([nome, v]) => { (wins.get(nome) || wins.set(nome, {}).get(nome))[m] = v; }));
    const staff = new Map();
    camps().forEach(c => comissao(c).forEach(x => { const m = x.match(/^(.*) \((.*)\)$/); if (m) (staff.get(m[1]) || staff.set(m[1], []).get(m[1])).push([c, m[2]]); }));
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
      out.innerHTML = camps().filter(c => (!s.Modalidade || c.m === s.Modalidade) && (!s.Ano || String(c.ano) === s.Ano)).map((c, i) => `<details class="res" ${i ? '' : 'open'}><summary><span>${esc(cname(c))}</span><small>${esc(c.pos)}, ${n(c.jogos.length, 'jogo', 'jogos')}</small></summary>
        <ul>${c.jogos.map(j => `<li><span class="mc__r mc__r--${res(j)}" title="${RES[res(j)]}">${res(j)}</span><span class="res__f">${esc(j.f)}${j.d ? ', ' + esc(j.d) : ''}</span><span class="res__s">RCA <b>${j.wo ? 'W.O.' : `${j.p} x ${j.c}`}</b> ${esc(H.adv[j.o].n)}</span></li>`).join('')}</ul>
        <p><a class="more" href="${stats('#c=' + c.id)}">Ver gols e convocados</a></p></details>`).join('') || '<p class="note">Nenhuma competição com esse filtro.</p>';
    };
    onChip(el, (v, grupo) => { s[grupo] = v; draw(); });
    draw();
  };

  R.numbers = el => {
    const N = D.numeros;
    el.innerHTML = [[N.jogos, 'jogos disputados'], [N.vitorias, 'vitórias'], [N.gols, 'gols marcados'], [N.titulos, 'título']].map(([v, t]) => `<div class="stat"><b>${v}</b><span>${t}</span></div>`).join('');
  };

  $$('[data-club]').forEach(el => R[el.dataset.club]?.(el));
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
