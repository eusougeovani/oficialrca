/* RCA · Real Clube Atlético — app.js
   Cabeçalho, rodapé e renderização dos dados de data.js. JavaScript puro, sem dependências. */
(() => {
  'use strict';
  const D = window.RCA_DATA;
  const body = document.body;
  const ROOT = body.dataset.root || '';            // '' na raiz, '../' em /pages, '/' no 404
  const PAGE = body.dataset.page || 'home';
  const PREFIX = ROOT === '' ? 'pages/' : ROOT === '/' ? '/pages/' : '';
  const ICONS = {"instagram": ["0 0 448 512", "M224.3 141a115 115 0 1 0 -.6 230 115 115 0 1 0 .6-230zm-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1 -.6-149.2zm93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1 -53.6 0zm129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM399 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"], "tiktok": ["0 0 448 512", "M448.5 209.9c-44 .1-87-13.6-122.8-39.2l0 178.7c0 33.1-10.1 65.4-29 92.6s-45.6 48-76.6 59.6-64.8 13.5-96.9 5.3-60.9-25.9-82.7-50.8-35.3-56-39-88.9 2.9-66.1 18.6-95.2 40-52.7 69.6-67.7 62.9-20.5 95.7-16l0 89.9c-15-4.7-31.1-4.6-46 .4s-27.9 14.6-37 27.3-14 28.1-13.9 43.9 5.2 31 14.5 43.7 22.4 22.1 37.4 26.9 31.1 4.8 46-.1 28-14.4 37.2-27.1 14.2-28.1 14.2-43.8l0-349.4 88 0c-.1 7.4 .6 14.9 1.9 22.2 3.1 16.3 9.4 31.9 18.7 45.7s21.3 25.6 35.2 34.6c19.9 13.1 43.2 20.1 67 20.1l0 87.4z"], "youtube": ["0 0 576 512", "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zM232.2 337.6l0-162.4 142.7 81.2-142.7 81.2z"], "threads": ["0 0 448 512", "M340.8 238c-.6-69.6-38.3-111.5-102-111.5-42.5 0-78.3 19.2-97.1 49.9l41.2 28.7c10.7-16.8 25.4-30.8 52.4-30.8 30.5 0 46.3 17 50.8 48.5-14.7-2.3-29.5-3.5-44.6-3.5-82.4 0-121.1 37.3-121.1 86.6s38.8 79.7 95.9 79.7c62.7 0 100.1-42.2 115.4-94.5 15.9 7.2 26.9 24 26.9 49.3 0 67.6-78 104.5-144.1 104.5-97.5 0-161.3-64-161.3-168.2 0-127.6 84.3-209.4 197.6-209.4 76 0 113.6 33.4 139.2 78.1L432 115.9c-27.8-58-89.9-99.5-183.1-99.5-148.5 0-249.5 105.4-249.5 258.2 0 139.8 98.9 220.9 216.7 220.9 97.4 0 195.8-56.8 195.8-154 0-50.8-29.2-84.5-71.2-103.5zM214.4 334.9c-21.5 0-40.4-10.2-40.4-29 0-29.6 36.4-38.6 72-38.6 13.5 0 26.8 .9 38.5 3.5-8.4 38.5-33.4 64.2-70 64.2l0 0z"], "whatsapp": ["0 0 448 512", "M380.9 97.1c-41.9-42-97.7-65.1-157-65.1-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480 117.7 449.1c32.4 17.7 68.9 27 106.1 27l.1 0c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68.1-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1s56.2 81.2 56.1 130.5c0 101.8-84.9 184.6-186.6 184.6zM325.1 300.5c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.8c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5.1 5.6-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4s4.6-24.1 3.2-26.4c-1.3-2.5-5-3.9-10.5-6.6z"], "menu": ["0 0 448 512", "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"], "close": ["0 0 384 512", "M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"], "bag": ["0 0 448 512", "M160 80c0-35.3 28.7-64 64-64s64 28.7 64 64l0 48-128 0 0-48zm-48 48l-64 0c-26.5 0-48 21.5-48 48L0 384c0 53 43 96 96 96l256 0c53 0 96-43 96-96l0-208c0-26.5-21.5-48-48-48l-64 0 0-48c0-61.9-50.1-112-112-112S112 18.1 112 80l0 48zm24 48a24 24 0 1 1 0 48 24 24 0 1 1 0-48zm152 24a24 24 0 1 1 48 0 24 24 0 1 1 -48 0z"]};

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const icon = n => `<svg class="i" viewBox="${ICONS[n][0]}" aria-hidden="true"><path d="${ICONS[n][1]}"/></svg>`;
  const pg = n => PREFIX + n + '.html';
  const asset = p => PREFIX + p;
  const home = ROOT + 'index.html';
  const wa = msg => `https://wa.me/${D.clube.whatsapp}${msg ? '?text=' + encodeURIComponent(msg) : ''}`;
  const ext = 'target="_blank" rel="noopener"';
  const date = iso => new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const slug = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const brl = n => Number(n).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const empty = (title, text, actions = '') => `<div class="empty"><h3>${title}</h3><p>${text}</p><div class="row">${actions}</div></div>`;
  const follow = () => `<a class="btn btn--navy btn--sm" href="${D.clube.social.instagram}" ${ext}>${icon('instagram')} Seguir no Instagram</a>`;
  const news = () => [...D.noticias].sort((a, b) => b.data.localeCompare(a.data));
  const matches = () => [...D.jogos].sort((a, b) => a.data.localeCompare(b.data));
  const pressed = (wrap, btn) => $$('.chip', wrap).forEach(x => x.setAttribute('aria-pressed', String(x === btn)));
  const chips = (list, active = list[0]) => list.map(c => `<button type="button" class="chip" data-v="${esc(c)}" aria-pressed="${c === active}">${esc(c)}</button>`).join('');

  /* ---------- cabeçalho e rodapé ---------- */
  const MENU = [
    ['Clube', [['clube', 'O clube'], ['historia', 'História'], ['comissao', 'Comissão técnica'], ['governanca', 'Transparência']]],
    ['Futebol', [['atletas', 'Atletas', ['jogador']], ['equipes', 'Equipes'], ['calendario', 'Jogos e resultados'], ['estatisticas', 'Estatísticas'], ['titulos', 'Títulos', ['2022']]]],
    ['Mídia', [['noticias', 'Notícias', ['noticia']], ['fotos', 'Fotos'], ['tv', 'TV RCA']]],
    ['Participe', [['seja-rca', 'Quero jogar'], ['patrocinadores', 'Apoie o RCA'], ['loja', 'Loja'], ['contato', 'Contato']]]
  ];
  const hasShop = () => (D.loja?.produtos || []).some(p => p.ativo !== false);   // Loja só entra no menu com produto ativo
  const social = () => `<div class="social">${['instagram', 'tiktok', 'youtube', 'threads'].map(n =>
    `<a href="${D.clube.social[n]}" ${ext} aria-label="${n}">${icon(n)}</a>`).join('')}<a href="${wa()}" ${ext} aria-label="WhatsApp">${icon('whatsapp')}</a></div>`;

  function layout() {
    const visible = list => list.filter(([p]) => p !== 'loja' || hasShop());
    const links = MENU.map(([t, list], i) => {
      const on = list.some(([p, , alias = []]) => p === PAGE || alias.includes(PAGE));
      return `<li class="nav__group"><button type="button" aria-expanded="false" aria-controls="sub${i}" ${on ? 'data-on' : ''}>${t}</button><ul class="nav__sub" id="sub${i}">${visible(list).map(([p, l, alias = []]) =>
        `<li><a href="${pg(p)}" ${p === PAGE || alias.includes(PAGE) ? 'aria-current="page"' : ''}>${l}</a></li>`).join('')}</ul></li>`;
    }).join('');
    body.insertAdjacentHTML('afterbegin', `
      <a class="skip" href="#main">Pular para o conteúdo</a>
      <header class="header" id="header">
        <div class="header__top"><div class="wrap">
          <a class="brand" href="${home}" aria-label="Real Clube Atlético, página inicial"><img src="${asset('images/icon-192.png')}" alt="" width="82" height="82"><span>Real Clube Atlético</span></a>
          ${social()}
          <a class="btn btn--light btn--sm" href="${pg('patrocinadores')}">Apoiar</a>
          <a class="btn btn--orange btn--sm" href="${pg('seja-rca')}">Quero jogar</a>
          <button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Abrir menu">${icon('menu')}</button>
        </div></div>
        <nav class="header__nav" id="menu" aria-label="Principal"><ul class="wrap nav">${links}</ul></nav>
      </header>`);

    const col = (t, list) => `<div><h4>${t}</h4><ul>${list.map(([p, l]) => `<li><a href="${p ? pg(p) : home}">${l}</a></li>`).join('')}</ul></div>`;
    const logos = list => `<div class="logos">${list.map(s => { const t = s.url ? 'a' : 'div';
      return `<${t} ${s.url ? `href="${esc(s.url)}" ${ext}` : ''}><img src="${asset(s.logo)}" alt="${esc(s.nome)}" loading="lazy" width="150" height="84"></${t}>`; }).join('')}</div>`;
    body.insertAdjacentHTML('beforeend', `
      <section class="wpp" id="novidades" aria-label="Lista de transmissão"><div class="wrap">
        <div><h2>Receba os avisos de treino e jogo</h2><p>Seletivas, resultados e a volta em ${D.clube.temporada}, direto no WhatsApp.</p></div>
        <form id="lista"><input aria-label="Seu nome" placeholder="Seu nome" autocomplete="name"><button class="btn btn--navy" type="submit">${icon('whatsapp')} Entrar na lista</button>
        <small>${D.clube.canalWhatsApp ? 'Você será levado ao canal do RCA no WhatsApp.' : 'Abre uma conversa com o clube para confirmar sua entrada.'}</small></form>
      </div></section>
      <footer class="footer"><div class="wrap">
        <div class="footer__name"><a href="${home}"><strong>Real Clube<br>Atlético</strong></a>${social()}</div>
        <p class="logos-title">Patrocinadores</p>${logos(D.patrocinadores)}
        <p class="logos-title">Parceiros</p>${logos(D.parceiros)}
        <div class="footer__cols">
          ${MENU.map(([t, list]) => col(t, visible(list))).join('')}
        </div>
        <div class="footer__end"><span>© ${new Date().getFullYear()} Real Clube Atlético, Aracaju/SE. ${esc(D.clube.lema)}.</span>
          <span>Desenvolvido por <a href="https://eusougeovani.vercel.app/" ${ext}>GeoCODE Programmer</a></span></div>
      </div></footer>`);

    const header = $('#header'), burger = $('.burger');
    const groups = $$('.nav__group > button');
    const open = b => groups.forEach(x => x.setAttribute('aria-expanded', x === b));
    groups.forEach(b => {
      b.addEventListener('click', e => open(e.pointerType !== 'mouse' && b.getAttribute('aria-expanded') === 'true' ? null : b));
      b.parentNode.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') open(b); });
      b.parentNode.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') open(null); });
      b.parentNode.addEventListener('focusout', e => { if (!b.parentNode.contains(e.relatedTarget)) b.setAttribute('aria-expanded', false); });
    });
    document.addEventListener('keydown', e => { const g = e.key === 'Escape' && groups.find(x => x.getAttribute('aria-expanded') === 'true'); if (g) { open(null); g.focus(); } });
    document.addEventListener('click', e => { if (!e.target.closest('.nav__group')) open(null); });
    const menu = on => { header.classList.toggle('open', on); burger.setAttribute('aria-expanded', on); burger.setAttribute('aria-label', on ? 'Fechar menu' : 'Abrir menu'); burger.innerHTML = icon(on ? 'close' : 'menu'); };
    burger.addEventListener('click', () => menu(!header.classList.contains('open')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('open')) { menu(false); burger.focus(); } });
    $('#lista').addEventListener('submit', e => {
      e.preventDefault();
      const nome = $('input', e.target).value.trim();
      window.open(D.clube.canalWhatsApp || wa(`Olá! Quero receber os avisos do RCA.${nome ? ' Meu nome é ' + nome + '.' : ''}`), '_blank', 'noopener');
    });
  }

  /* ---------- blocos ---------- */
  const R = {};

  R.next = el => {
    const today = new Date().toLocaleDateString('en-CA');
    const j = matches().find(x => x.placar == null && x.data >= today);
    el.innerHTML = j
      ? `<div><span>${esc(j.campeonato)}, ${date(j.data)}${j.hora ? ' às ' + esc(j.hora) : ''}${j.local ? ', ' + esc(j.local) : ''}</span><b>${esc(j.casa)} x ${esc(j.fora)}</b></div><a class="btn btn--navy btn--sm" href="${pg('calendario')}">Ver todos os jogos</a>`
      : `<div><b>Temporada ${D.clube.temporada}: calendário em definição</b><span>As datas saem aqui e nas redes assim que as tabelas forem confirmadas.</span></div>${follow()}`;
  };

  R.matches = el => {
    const list = matches();
    el.innerHTML = list.length ? `<div class="matches">${list.reverse().map(j => `<article class="match"><small>${esc(j.campeonato)}</small><small>${date(j.data)}${j.hora ? ' às ' + esc(j.hora) : ''}</small>
      <div class="match__t"><span>${esc(j.casa)}</span><span>${esc(j.placar ?? 'x')}</span><span>${esc(j.fora)}</span></div><small>${esc(j.local || '')}</small></article>`).join('')}</div>`
      : empty('Nenhum jogo marcado', `O RCA volta às competições em ${D.clube.temporada}. Os jogos aparecem aqui quando as tabelas forem confirmadas.`, follow());
    const cal = D.calendario2027 || [];
    if (cal.length) el.insertAdjacentHTML('beforeend', `<div class="list">${cal.map(c => `<div><span class="k">${esc(c.mes)}</span><div><b>${esc(c.nome)}</b><small>${esc(c.mod)}</small></div><span class="sc">${esc(c.status || '')}</span></div>`).join('')}</div>`);
  };

  const story = n => `<a class="story" href="${pg('noticia')}?id=${encodeURIComponent(n.id)}"><img src="${asset(n.imagem)}" alt="" loading="lazy">
    <div class="story__t"><span class="tag">${esc(n.categoria)}</span><h3>${esc(n.titulo)}</h3><time datetime="${n.data}">${esc(n.dataTxt)}</time></div></a>`;

  R.newsHome = el => {
    const [first, ...rest] = news();
    const champ = `<a class="story" href="${pg('2022')}"><img src="${asset('images/fotos/time-2022.webp')}" alt="" loading="lazy"><div class="story__t"><span class="tag">História</span><h3>A campanha do título de 2022, jogo a jogo</h3></div></a>`;
    const side = [...rest.slice(0, 1).map(story), champ];
    el.innerHTML = `${story(first)}<div class="mosaic__side">${side.join('')}</div>`;
  };

  R.newsList = el => {
    const list = news();
    el.innerHTML = `<div class="tabs" role="group" aria-label="Categoria">${chips(['Todas', ...new Set(list.map(n => n.categoria))])}</div><div class="gallery"></div>`;
    const draw = c => { $('.gallery', el).innerHTML = list.filter(n => c === 'Todas' || n.categoria === c).map(story).join(''); };
    el.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { pressed(el, b); draw(b.dataset.v); } });
    draw('Todas');
  };

  R.article = el => {
    const id = new URLSearchParams(location.search).get('id') || news()[0].id;
    const n = D.noticias.find(x => x.id === id);
    if (!n) { $('#artTitle').textContent = 'Notícia não encontrada'; el.innerHTML = `<a class="more" href="${pg('noticias')}">Ver todas as notícias</a>`; return; }
    document.title = `${n.titulo} | RCA`;
    $('meta[name=description]')?.setAttribute('content', n.resumo);
    $('#artTitle').textContent = n.titulo; $('#artSub').textContent = `${n.dataTxt}. ${n.resumo}`;
    const share = encodeURIComponent(`${n.titulo} ${location.href}`);
    el.innerHTML = `<img class="cover" src="${asset(n.imagem)}" alt=""><div class="prose narrow">${window.RCA_ARTICLES?.[n.id] || `<p>${esc(n.resumo)}</p>`}
      <div class="row"><a class="btn btn--line btn--sm" href="https://wa.me/?text=${share}" ${ext}>${icon('whatsapp')} Compartilhar</a><button class="btn btn--line btn--sm" type="button" data-copy>Copiar link</button></div></div>`;
  };

  /* equipes: masculino e feminino nas três modalidades */
  R.squad = el => {
    const mod = el.dataset.mod, raw = D.elenco[mod] || {};
    const data = Array.isArray(raw) ? { masculino: raw, feminino: [] } : raw;
    const label = { futsal: 'Futsal', fut7: 'Fut7', futebol: 'Futebol' }[mod];
    const want = location.hash === `#${mod}-feminino` ? 'Feminino' : 'Masculino';
    el.innerHTML = `<div class="tabs" role="group" aria-label="Elenco de ${label}">${chips(['Masculino', 'Feminino'], want)}</div><div></div>`;
    const out = el.lastElementChild;
    const draw = g => {
      const list = data[g.toLowerCase()] || [];
      out.innerHTML = list.length
        ? `<div class="players">${list.map(p => `<div class="pcard">${avatar(p)}<div><b>${esc(p.nome)}${p.capitao ? ' (C)' : ''}</b><small>${esc(p.pos)}${p.num != null ? ', camisa ' + esc(p.num) : ''}</small></div></div>`).join('')}</div>`
        : empty(`${label} ${g.toLowerCase()}: elenco em formação`, `Estamos montando o grupo de ${D.clube.temporada}. Se você quer jogar, faça sua inscrição e o clube chama no WhatsApp.`,
          `<a class="btn btn--orange btn--sm" href="${pg('seja-rca')}?modalidade=${label}&naipe=${g}#inscricao">Quero jogar no ${g.toLowerCase()}</a>`);
    };
    el.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { pressed(el, b); draw(b.dataset.v); } });
    draw(want);
  };

  /* atletas */
  const prepPlayers = () => { const seen = new Set(); (D.jogadores || []).forEach(p => { const s = slug(p.nome); let k = s, n = 2; while (seen.has(k)) k = `${s}-${n++}`; seen.add(k); p.slug = k; }); };
  const avatar = (p, cls = '') => p.foto ? `<img class="av ${cls}" src="${asset(p.foto)}" alt="${esc(p.nome)}" loading="lazy">` : `<span class="av ${cls}" aria-hidden="true">${esc(p.nome.trim()[0])}</span>`;

  R.playersTable = el => {
    let key = 'pj', dir = -1, q = '';
    el.innerHTML = `<div class="table__tools"><b>Toque no nome para abrir o perfil</b><input type="search" placeholder="Buscar atleta ou posição" aria-label="Buscar atleta ou posição"></div><div class="scroll"><table><thead><tr></tr></thead><tbody></tbody></table></div>`;
    const cols = [['nome', 'Atleta'], ['pj', 'Jogos'], ['gm', 'Gols'], ['ast', 'Assist.']];
    const draw = () => {
      $('thead tr', el).innerHTML = cols.map(([k, l]) => `<th ${k === key ? `aria-sort="${dir > 0 ? 'ascending' : 'descending'}"` : ''}><button type="button" data-k="${k}">${l}</button></th>`).join('');
      const l = D.jogadores.filter(p => `${p.nome} ${p.pos}`.toLowerCase().includes(q))
        .sort((a, b) => key === 'nome' ? a.nome.localeCompare(b.nome) * dir : (a[key] - b[key]) * dir || a.nome.localeCompare(b.nome));
      $('tbody', el).innerHTML = l.map(p => `<tr><td><a class="more" href="${pg('jogador')}?id=${p.slug}">${esc(p.nome)}</a><small>${esc(p.pos)}</small></td><td>${p.pj}</td><td>${p.gm}</td><td>${p.ast}</td></tr>`).join('') || '<tr><td colspan="4">Nenhum atleta com esse nome ou posição.</td></tr>';
    };
    el.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; if (k === key) dir *= -1; else { key = k; dir = k === 'nome' ? 1 : -1; } draw(); $(`[data-k="${k}"]`, el).focus(); });
    $('input', el).addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); draw(); });
    draw();
  };

  R.player = el => {
    const p = D.jogadores.find(x => x.slug === new URLSearchParams(location.search).get('id'));
    if (!p) { $('#plName').textContent = 'Atleta não encontrado'; el.innerHTML = `<a class="more" href="${pg('estatisticas')}">Ver todos os atletas</a>`; return; }
    document.title = `${p.nome} | RCA`;
    $('#plName').textContent = p.nome; $('#plPos').textContent = p.pos + (p.num != null ? `, camisa ${p.num}` : '');
    const rank = k => 1 + D.jogadores.filter(q => q[k] > p[k]).length;
    el.innerHTML = `<div class="split split--top"><div>${avatar(p, 'av--xl')}</div><div>
      <div class="stats">${[['pj', 'jogos'], ['gm', 'gols'], ['ast', 'assistências']].map(([k, l]) => `<div class="stat"><b>${p[k]}</b><span>${l}, ${rank(k)}º no clube</span></div>`).join('')}</div>
      <p class="intro">${p.bio ? esc(p.bio) : `Este perfil ainda não tem ${p.foto ? '' : 'foto nem '}história. É você, ${esc(p.nome)}? Mande pra gente.`}</p><br>
      ${(D.galeria || []).some(g => [...(g.emPe || []), ...(g.agachados || [])].includes(p.nome)) ? `<p><a class="more" href="${pg('estatisticas')}#a=${slug(p.nome)}">Ver as fotos e competições de ${esc(p.nome)}</a></p><br>` : ''}
      <div class="row">${p.bio ? '' : `<a class="btn btn--orange btn--sm" href="${wa(`Olá! Sou ${p.nome} e quero completar meu perfil no site do RCA.`)}" ${ext}>Completar meu perfil</a>`}<button class="btn btn--line btn--sm" type="button" data-copy>Copiar link do perfil</button></div>
      </div></div>`;
  };

  R.compsTable = el => {
    el.innerHTML = `<div class="scroll"><table><thead><tr><th>Competição</th><th>Jogos</th><th>Vitórias</th><th>Resultado</th></tr></thead><tbody>${D.competicoes.map(c =>
      `<tr><td>${esc(c.nome)}</td><td>${c.pj}</td><td>${c.vit}</td><td>${c.ouro ? '<b>Campeão</b>' : c.prata ? 'Vice' : c.bronze ? 'Semifinal' : '–'}</td></tr>`).join('')}</tbody></table></div>`;
  };
  R.records = el => { el.innerHTML = D.recordes.map(r => `<div><span class="k">${esc(r.v)}</span><div><b>${esc(r.k)}</b><small>${esc(r.d)}</small></div></div>`).join(''); };
  R.titles = el => { el.innerHTML = D.titulos.map(t => `<div><span class="k">${t.ano}</span><div><b>${esc(t.nome)}</b><small>${esc(t.cat)}, ${esc(t.org)}</small></div><span class="sc">Campeão</span></div>`).join(''); };
  R.timeline = el => { el.innerHTML = D.timeline.map(t => `<div><span class="k">${esc(t.ano)}</span><div><b>${esc(t.titulo)}</b><small>${esc(t.texto)}</small></div></div>`).join(''); };
  R.board = el => {
    const all = Object.values(D.diretoria).flat(), filled = all.filter(p => p.nome), open = all.filter(p => !p.nome);
    el.innerHTML = `<div class="players">${filled.map(p => `<div class="pcard">${avatar(p)}<div><b>${esc(p.nome)}</b><small>${esc(p.cargo)}</small></div></div>`).join('')}</div>
      ${open.length ? `<p class="intro" style="margin-top:24px">Vagas abertas na diretoria: ${open.map(p => esc(p.cargo)).join('; ')}.</p><p style="margin-top:12px"><a class="more" href="${wa('Olá! Quero ajudar na diretoria do RCA.')}" ${ext}>Quero ajudar a gerir o clube</a></p>` : ''}`;
  };

  R.standings = el => {
    const list = D.classificacao || [];
    if (!list.length) { el.innerHTML = empty('Tabela ainda não disponível', `A classificação e os artilheiros aparecem aqui quando o RCA entrar em campeonato.`, `<a class="btn btn--line btn--sm" href="${pg('estatisticas')}">Ver campanhas anteriores</a>`); return; }
    el.innerHTML = `<div class="tabs">${chips(list.map(c => c.competicao))}</div><div></div>`;
    const draw = name => {
      const c = list.find(x => x.competicao === name);
      const rows = c.tabela.map(t => ({ ...t, sg: t.gp - t.gc, pts: t.v * 3 + t.e })).sort((a, b) => b.pts - a.pts || b.v - a.v || b.sg - a.sg || b.gp - a.gp);
      el.lastElementChild.innerHTML = `<div class="table"><div class="scroll"><table><thead><tr>${['#', 'Time', 'Pts', 'J', 'V', 'E', 'D', 'SG'].map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((t, i) =>
        `<tr class="${/rca|real clube/i.test(t.time) ? 'is-me' : ''}"><td>${i + 1}</td><td>${esc(t.time)}</td><td><b>${t.pts}</b></td><td>${t.v + t.e + t.d}</td><td>${t.v}</td><td>${t.e}</td><td>${t.d}</td><td>${t.sg}</td></tr>`).join('')}</tbody></table></div></div>
        ${c.artilheiros?.length ? `<h3 style="margin:28px 0 10px">Artilheiros</h3><div class="list">${[...c.artilheiros].sort((a, b) => b.gols - a.gols).map(a => `<div><span class="k">${a.gols}</span><div><b>${esc(a.nome)}</b><small>${esc(a.time || '')}</small></div></div>`).join('')}</div>` : ''}
        ${c.atualizado ? `<p class="note">Atualizado em ${date(c.atualizado)}.</p>` : ''}`;
    };
    el.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { pressed(el, b); draw(b.dataset.v); } });
    draw(list[0].competicao);
  };

  R.governance = el => {
    el.innerHTML = D.governanca.map((g, i) => `<details ${i ? '' : 'open'}><summary>${esc(g.grupo)}</summary><div class="list">${g.docs.map(d =>
      `<div><div><b>${esc(d.t)}</b><small>${esc(d.d)}</small></div>${d.arquivo ? `<a class="more" href="${esc(d.arquivo)}" download>Baixar PDF</a>` : '<small>Em preparação</small>'}</div>`).join('')}</div></details>`).join('');
  };

  /* quem aparece em cada foto, da esquerda para a direita */
  const who = g => {
    if (!g.comp) return '';
    const group = (t, l, link) => l.length ? `<p><b>${t}:</b> ${l.map(n => link ? `<a href="${pg('estatisticas')}#a=${slug(n)}">${esc(n)}</a>` : esc(n)).join(', ')}</p>` : '';
    return `<h2>${esc(g.legenda)}</h2>${group('Em pé', g.emPe, true)}${group('Agachados', g.agachados, true)}${group('Comissão', g.comissao)}<p class="note">Nomes da esquerda para a direita. Quem falta ainda não foi identificado.</p>`;
  };

  R.gallery = el => {
    el.innerHTML = `<div class="gallery">${D.galeria.map((g, i) => `<figure><button type="button" data-i="${i}" aria-label="Ampliar foto"><img class="photo" src="${asset(g.src)}" alt="${esc(g.legenda)}" loading="lazy"></button><figcaption>${esc(g.legenda)}</figcaption></figure>`).join('')}</div>
      <dialog><button class="btn btn--light btn--sm" type="button">Fechar</button><img alt=""><div class="quem"></div></dialog>`;
    const dlg = $('dialog', el);
    el.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { const g = D.galeria[b.dataset.i]; $('img', dlg).src = asset(g.src); $('img', dlg).alt = g.legenda; $('.quem', dlg).innerHTML = who(g); dlg.showModal(); } });
    dlg.addEventListener('click', e => { if (!e.target.closest('.quem')) dlg.close(); });
    const hash = location.hash.slice(1);
    if (hash) $(`[data-i="${D.galeria.findIndex(g => g.src.endsWith('/' + hash))}"]`, el)?.click();
  };

  R.tiers = el => {
    el.innerHTML = (D.cotas || []).map(c => `<article class="tier ${c.destaque ? 'tier--hl' : ''}"><h3>Cota ${esc(c.nome)}</h3><p class="note">${c.valor ? esc(c.valor) + ' ' + esc(c.periodo || '') : 'Valor sob consulta'}</p>
      <ul>${c.beneficios.map(b => `<li>${esc(b)}</li>`).join('')}</ul><a class="btn ${c.destaque ? 'btn--orange' : 'btn--navy'} btn--sm" href="${wa(`Olá! Tenho interesse na cota ${c.nome} de patrocínio do RCA.`)}" ${ext}>Quero a cota ${esc(c.nome)}</a></article>`).join('');
  };

  /* loja: carrinho salvo no navegador, pedido pelo WhatsApp */
  R.shop = el => {
    const prods = (D.loja?.produtos || []).filter(p => p.ativo !== false);
    if (!prods.length) { el.innerHTML = empty('Loja em preparação', 'Uniformes e acessórios do RCA chegam em breve. Entre na lista abaixo para saber quando os pedidos abrirem.', follow()); return; }
    const find = id => prods.find(p => p.id === id);
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem('rca_cart')) || []; } catch { /* sem armazenamento */ }
    cart = (Array.isArray(cart) ? cart : []).filter(c => c && find(c.id) && c.qty > 0);
    el.innerHTML = `<div class="shop">${prods.map(p => `<article class="prod" data-id="${esc(p.id)}">${p.imagem ? `<img src="${asset(p.imagem)}" alt="${esc(p.nome)}" loading="lazy">` : ''}<h3>${esc(p.nome)}</h3><p>${esc(p.descricao || '')}</p><span class="price">${p.preco != null ? brl(p.preco) : 'Consulte'}</span>
      ${p.tamanhos?.length ? `<div class="row" role="group" aria-label="Tamanho">${p.tamanhos.map(t => `<button type="button" class="chip" data-size="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join('')}</div><p class="err" role="alert" hidden>Escolha um tamanho.</p>` : ''}
      <button type="button" class="btn btn--navy btn--sm" data-add ${p.esgotado ? 'disabled' : ''}>${p.esgotado ? 'Esgotado' : 'Adicionar ao pedido'}</button></article>`).join('')}</div>
      <button type="button" class="btn btn--orange cartbtn"></button><dialog class="drawer" aria-label="Seu pedido"></dialog>`;
    const btn = $('.cartbtn', el), dlg = $('.drawer', el);
    const total = () => cart.reduce((s, c) => s + (find(c.id).preco || 0) * c.qty, 0);
    const save = () => { try { localStorage.setItem('rca_cart', JSON.stringify(cart)); } catch { /* segue sem salvar */ } btn.innerHTML = `${icon('bag')} Pedido (${cart.reduce((s, c) => s + c.qty, 0)})`; btn.hidden = !cart.length; };
    const draw = () => {
      dlg.innerHTML = `<button type="button" class="btn btn--line btn--sm" data-close>Fechar</button><h2>Seu pedido</h2>${cart.map((c, i) => `<div class="citem"><div><b>${esc(find(c.id).nome)}</b><br><small>${c.size ? 'Tamanho ' + esc(c.size) : ''}</small></div><div class="row"><button type="button" data-i="${i}" data-d="-1" aria-label="Diminuir">−</button><span>${c.qty}</span><button type="button" data-i="${i}" data-d="1" aria-label="Aumentar">+</button></div></div>`).join('') || '<p>Seu pedido está vazio.</p>'}
        <p class="price">Total: ${brl(total())}${cart.some(c => find(c.id).preco == null) ? ' mais itens a consultar' : ''}</p>
        <form class="form"><div class="field"><label for="cn">Seu nome</label><input id="cn" required autocomplete="name"></div><button class="btn btn--orange" ${cart.length ? '' : 'disabled'}>${icon('whatsapp')} Enviar pedido pelo WhatsApp</button><p class="note">Pagamento e entrega são combinados com o clube.</p></form>`;
    };
    el.addEventListener('click', e => {
      const size = e.target.closest('[data-size]');
      if (size) { const a = size.closest('.prod'); pressed(a, size); $('.err', a).hidden = true; return; }
      const add = e.target.closest('[data-add]');
      if (add) {
        const a = add.closest('.prod'), p = find(a.dataset.id), s = $('[data-size][aria-pressed="true"]', a)?.dataset.size || '';
        if (p.tamanhos?.length && !s) { $('.err', a).hidden = false; return; }
        const same = cart.find(c => c.id === p.id && c.size === s);
        if (same) same.qty++; else cart.push({ id: p.id, size: s, qty: 1 });
        save(); return;
      }
      if (e.target.closest('.cartbtn')) { draw(); dlg.showModal(); return; }
      if (e.target.closest('[data-close]')) return dlg.close();
      const q = e.target.closest('[data-d]');
      if (q) { cart[q.dataset.i].qty += +q.dataset.d; cart = cart.filter(c => c.qty > 0); save(); draw(); }
    });
    dlg.addEventListener('submit', e => {
      e.preventDefault();
      const lines = cart.map(c => `• ${c.qty}x ${find(c.id).nome}${c.size ? ' (Tam. ' + c.size + ')' : ''}`);
      window.open(wa(`Olá! Quero fazer um pedido na loja do RCA:\n\n${lines.join('\n')}\n\nTotal: ${brl(total())}\nNome: ${$('#cn', dlg).value.trim()}`), '_blank', 'noopener');
    });
    save();
  };

  /* capa: troca sozinha; dá para pausar, clicar nos traços ou arrastar */
  function slides() {
    const list = $$('.slide'), dots = $$('.dots button'), hero = $('.hero');
    if (!hero || list.length < 2) return;
    const TEMPO = 6000;
    let atual = 0, timer = 0, pausado = false, foco = false, x = null;
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'dots__pausa';
    $('.dots .wrap').append(btn);
    const agendar = () => {
      clearTimeout(timer);
      if (!pausado && !foco && !document.hidden) timer = setTimeout(() => ir(atual + 1), TEMPO);
    };
    const ir = i => {
      atual = (i + list.length) % list.length;
      list.forEach((s, k) => s.classList.toggle('on', k === atual));
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === atual)));
      agendar();
    };
    const rotulo = () => {
      btn.setAttribute('aria-label', pausado ? 'Retomar a troca de destaques' : 'Pausar a troca de destaques');
      btn.classList.toggle('parado', pausado);
    };
    dots.forEach((d, i) => d.addEventListener('click', () => ir(i)));
    btn.addEventListener('click', () => { pausado = !pausado; foco = false; rotulo(); agendar(); });
    // quem navega por teclado não perde o botão que está lendo
    hero.addEventListener('focusin', e => { if (e.target !== btn && e.target.matches(':focus-visible')) { foco = true; agendar(); } });
    hero.addEventListener('focusout', e => { if (!hero.contains(e.relatedTarget)) { foco = false; agendar(); } });
    hero.addEventListener('touchstart', e => { x = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', e => {
      const d = x === null ? 0 : e.changedTouches[0].clientX - x; x = null;
      if (Math.abs(d) > 50) ir(atual + (d < 0 ? 1 : -1));
    }, { passive: true });
    document.addEventListener('visibilitychange', agendar);
    rotulo(); agendar();
  }

  /* formulários que abrem o WhatsApp com a mensagem pronta */
  function forms() {
    const q = new URLSearchParams(location.search);
    ['modalidade', 'naipe'].forEach(k => { const s = $(`select[name="${k}"]`); if (s && q.get(k)) s.value = q.get(k); });
    const age = $('#s-idade'), guard = $('#responsavel');
    if (age) age.addEventListener('input', () => {
      const minor = age.value !== '' && +age.value < 18;
      guard.hidden = guard.disabled = !minor;
    });
    $$('form[data-wa]').forEach(f => f.addEventListener('submit', e => {
      e.preventDefault();
      const lines = [];
      new FormData(f).forEach((v, k) => { if (v) lines.push(`*${f.querySelector(`[name="${k}"]`).dataset.label || k}:* ${v}`); });
      const url = wa(`${f.dataset.wa}\n\n${lines.join('\n')}`);
      window.open(url, '_blank', 'noopener');
      let out = $('.sent', f);
      if (!out) { f.insertAdjacentHTML('beforeend', '<p class="sent" role="status"></p>'); out = $('.sent', f); }
      out.innerHTML = `Falta só apertar enviar no WhatsApp. Não abriu? <a class="more" href="${esc(url)}" ${ext}>Abrir conversa</a>`;
    }));
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    navigator.clipboard?.writeText(location.href).then(() => { b.textContent = 'Link copiado'; }, () => { b.textContent = 'Copie pela barra do navegador'; });
  });

  // um vídeo por vez
  document.addEventListener('play', e => $$('video').forEach(v => { if (v !== e.target) v.pause(); }), true);

  prepPlayers();
  layout();
  $$('[data-render]').forEach(el => R[el.dataset.render]?.(el));
  slides();
  forms();
  // o conteúdo é montado aqui, então a âncora da URL é reposicionada depois
  if (location.hash) document.getElementById(location.hash.slice(1).replace(/-feminino$/, ''))?.scrollIntoView();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register(ROOT + 'sw.js').catch(() => {});
})();
