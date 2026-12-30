/* Página "O clube": os textos vêm de assets/data/clube.json; os números, de historico.js. */
(() => {
  'use strict';
  const H = window.RCA_HIST, D = window.RCA_DATA, root = document.getElementById('wiki');
  if (!root) return;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
  /* [texto](endereço) vira link */
  const md = s => esc(s).replace(/\[([^\]]+)\]\(((?:https?:\/\/|[\w#.\/-])[^)\s]*)\)/g, (_, t, u) => `<a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`);
  const ps = l => (l || []).map(p => `<p>${md(p)}</p>`).join('');
  const table = (cols, rows) => `<div class="scroll"><table><thead><tr>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const atleta = n => `<a href="estatisticas.html#a=${slug(n)}">${esc(n)}</a>`;
  const res = j => j.nd ? 'N' : j.wo || (j.p > j.c ? 'V' : j.p < j.c ? 'D' : 'E');

  const AUTO = {
    titulos: () => table(['Competição', 'Categoria', 'Ano'], H.camp.filter(c => c.pos === 'Campeão').map(c => [esc(c.nome), esc(c.cat), c.ano])),
    temporadas: () => table(['Ano', 'Jogos', 'V', 'E', 'D', 'Gols pró', 'Gols contra'], [...new Set(H.camp.map(c => c.ano))].sort().map(ano => {
      const l = H.camp.filter(c => c.ano === ano).flatMap(c => c.jogos);
      const n = r => l.filter(j => res(j) === r).length, soma = k => l.reduce((t, j) => t + (j[k] || 0), 0);
      return l.every(j => j.nd) ? [ano, l.length, '–', '–', '–', H.camp.filter(c => c.ano === ano).flatMap(c => c.art).reduce((t, [, v]) => t + v, 0) || '–', '–'] : [ano, l.length, n('V'), n('E'), n('D'), soma('p') + H.camp.filter(c => c.ano === ano && c.jogos.every(j => j.nd)).flatMap(c => c.art).reduce((t, [, v]) => t + v, 0), soma('c')];
    })),
    atletas: () => `<div class="wiki__two">${[[1, 'Gols'], [0, 'Jogos']].map(([i, t]) => table(['Atleta', t], Object.entries(H.atletas)
      .sort((a, b) => b[1][i] - a[1][i] || a[0].localeCompare(b[0], 'pt-BR')).slice(0, 10).map(([n, v]) => [atleta(n), v[i]]))).join('')}</div>`,
    recordes: () => table(['Recorde', 'Marca', 'Onde'], D.recordes.map(r => [esc(r.k), `<b>${esc(r.v)}</b>`, esc(r.d)])),
    tecnicos: () => table(['Treinador', 'Modalidade', 'Vitórias'], Object.entries(H.tecnicos).flatMap(([m, l]) => l.map(([n, v]) => [esc(n), m === 'fut7' ? 'Fut7' : 'Futsal', v]))
      .sort((a, b) => b[2] - a[2])),
    adversarios: () => {
      const m = new Map();
      H.camp.forEach(c => c.jogos.filter(j => j.o).forEach(j => { const x = m.get(j.o) || m.set(j.o, { J: 0, V: 0, E: 0, D: 0 }).get(j.o); x.J++; x[res(j)]++; }));
      return table(['Adversário', 'Jogos', 'V', 'E', 'D'], [...m].sort((a, b) => b[1].J - a[1].J).slice(0, 8)
        .map(([id, x]) => [`<a href="estatisticas.html#x=${id}">${esc(H.adv[id].n)}</a>`, x.J, x.V, x.E, x.D]));
    }
  };

  const corpo = s => `${s.imagem ? `<figure${s.imagem.logo ? ' class="is-logo"' : ''}><img src="${esc(s.imagem.arquivo)}" alt="" loading="lazy"><figcaption>${esc(s.imagem.legenda)}</figcaption></figure>` : ''}
    ${ps(s.paragrafos)}${s.lista ? `<ul class="wiki__list">${s.lista.map(i => `<li>${md(i)}</li>`).join('')}</ul>` : ''}
    ${s.tabela ? table(s.tabela.colunas, s.tabela.linhas.map(r => r.map(md))) : ''}${s.auto && H && AUTO[s.auto] ? AUTO[s.auto]() : ''}
    ${(s.uniformes || []).map(u => `<h3>${esc(u.ano)}, ${esc(u.fornecedor)}</h3><ul class="kits">${u.pecas.map(k => `<li><img src="${esc(k.imagem)}" alt="Uniforme de ${esc(k.nome.toLowerCase())} de ${esc(u.ano)}: ${esc(k.descricao)}" width="200" height="390" loading="lazy"><b>${esc(k.nome)}</b><span>${esc(k.descricao)}</span></li>`).join('')}</ul>`).join('')}
    ${(s.subsecoes || []).map(x => `<h3>${esc(x.titulo)}</h3>${corpo(x)}`).join('')}`;

  const montar = w => {
    const f = w.ficha;
    root.innerHTML = `
      <nav class="wiki__toc" aria-label="Sumário"><details open><summary>Sumário</summary><ol>${w.secoes.map(s => `<li><a href="#${esc(s.id)}">${esc(s.titulo)}</a></li>`).join('')}</ol></details></nav>
      <aside class="wiki__box" aria-label="Ficha do clube"><img src="${esc(f.imagem)}" alt="${esc(f.legenda)}" width="200" height="200">
        <dl>${f.itens.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${md(v)}</dd></div>`).join('')}
        <div><dt>Cores</dt><dd class="wiki__cores">${f.cores.map(c => /^#[0-9a-f]{6}$/i.test(c) ? `<i style="background:${c}" title="${c}"></i>` : '').join('')}</dd></div></dl></aside>
      <article class="wiki__text"><div class="wiki__lead">${ps(w.resumo)}</div>${w.secoes.map(s => `<section id="${esc(s.id)}"><h2>${esc(s.titulo)}</h2>${corpo(s)}</section>`).join('')}</article>`;
    if (matchMedia('(max-width: 900px)').matches) root.querySelector('details').open = false;
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  };

  fetch('../assets/data/clube.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(montar).catch(() => {
    root.innerHTML = '<div class="empty"><h3>Não foi possível carregar a página</h3><p>Confira se o arquivo assets/data/clube.json existe e está sem erro de vírgula ou aspas. A página precisa ser aberta por um servidor, não direto do computador.</p></div>';
  });
})();
