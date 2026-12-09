{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // Menu
  const menu = $('menu'), nav = $('nav');
  if (menu) {
    menu.addEventListener('click', () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  }

  // Partner strip
  const B = ['Barking and Dagenham','Barnet','Bromley','Camden','City of London','Croydon','Ealing','Enfield','Greenwich','Hackney','Hammersmith and Fulham','Haringey','Harrow','Havering','Hillingdon','Hounslow','Islington','Kensington and Chelsea','Lambeth','Newham','Redbridge','Richmond','Southwark','Tower Hamlets','Westminster','Waltham Forest'];
  if ($('track')) $('track').innerHTML = [...B, ...B].map(b => `<span>${b}</span>`).join('');
  if ($('boroughs')) $('boroughs').innerHTML = B.map(b => `<span>${b}</span>`).join('');

  // News data (titles and dates from Theori's current News page)
  const POSTS = [
    ['heatwave', 'How to keep cool during a heatwave', '2026-07-13', 'Tenants'],
    ['communities', 'Supporting Local Communities Through Quality Housing', '2026-07-02', 'Community'],
    ['suitable', 'What Makes a Property Suitable for Guaranteed Rent?', '2026-06-15', 'Landlords'],
    ['renters-rights', "The Renters' Rights Act: What Every Landlord Needs to Know", '2026-05-09', 'Landlords'],
    ['protect', 'How We Protect Your Property Throughout the Lease', '2026-04-25', 'Landlords'],
    ['manages', 'How Theori Manages Your Property Through Guaranteed Rent', '2026-04-23', 'Landlords'],
    ['long-term', 'The Benefits of Long-Term Leasing for Landlords', '2026-03-10', 'Landlords'],
    ['cash-flow', 'How Guaranteed Rent Gives Landlords Predictable Cash Flow', '2026-03-05', 'Landlords'],
    ['choosing', 'Why More Landlords Are Choosing Guaranteed Rent', '2026-02-20', 'Landlords'],
    ['register', 'What Happens After You Register Your Property?', '2026-01-28', 'Landlords'],
    ['professional', 'Why Professional Housing Management Matters', '2026-01-17', 'Landlords'],
    ['warm', 'How to keep your property warm in the winter', '2025-12-12', 'Tenants']
  ].map(([slug, title, date, cat], i) => ({ slug, title, date, cat, i }));
  const PAL = { Landlords: ['#2747F5', '#FFD84D'], Tenants: ['#14161B', '#7E93FF'], Community: ['#E8ECFF', '#2747F5'] };
  const SHAPES = [
    (a, b) => `<path d="M90 150 160 92l70 58v70H90z" fill="${b}"/><rect x="146" y="180" width="28" height="40" rx="14" fill="${a}"/>`,
    (a, b) => `<rect x="70" y="170" width="34" height="50" rx="8" fill="${b}" opacity=".5"/><rect x="118" y="140" width="34" height="80" rx="8" fill="${b}" opacity=".7"/><rect x="166" y="110" width="34" height="110" rx="8" fill="${b}" opacity=".85"/><rect x="214" y="80" width="34" height="140" rx="8" fill="${b}"/>`,
    (a, b) => `<circle cx="140" cy="140" r="46" fill="none" stroke="${b}" stroke-width="18"/><path d="M174 172l70 54" stroke="${b}" stroke-width="18" stroke-linecap="round"/>`,
    (a, b) => `<rect x="80" y="90" width="160" height="130" rx="18" fill="${b}"/><g fill="${a}" opacity=".85"><rect x="102" y="140" width="26" height="22" rx="5"/><rect x="138" y="140" width="26" height="22" rx="5"/><rect x="174" y="140" width="26" height="22" rx="5"/><rect x="102" y="172" width="26" height="22" rx="5"/></g>`,
    (a, b) => `<circle cx="160" cy="150" r="62" fill="${b}"/><path d="M120 150a40 40 0 0 1 80 0" fill="none" stroke="${a}" stroke-width="10" stroke-linecap="round"/>`
  ];
  const art = p => { const [a, b] = PAL[p.cat]; return `<svg viewBox="0 0 320 300" preserveAspectRatio="xMidYMid slice"><rect width="320" height="300" fill="${a}"/><circle cx="290" cy="20" r="90" fill="${b}" opacity=".14"/>${SHAPES[p.i % SHAPES.length](a, b)}</svg>`; };
  const fmt = d => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const url = p => `article.html?a=${encodeURIComponent(p.slug)}`;
  const card = p => `<a class="pcard" href="${url(p)}"><span class="art">${art(p)}</span><span class="meta"><i>${esc(p.cat)}</i>${fmt(p.date)}</span><h3>${esc(p.title)}</h3></a>`;

  // Home: featured + list
  if ($('feat')) {
    const [f, ...rest] = POSTS;
    $('feat').innerHTML = `<a class="feat" href="${url(f)}"><span class="art">${art(f)}</span><span class="meta"><i>${esc(f.cat)}</i>${fmt(f.date)}</span><h3>${esc(f.title)}</h3></a>`;
    $('list').innerHTML = rest.slice(0, 4).map(p => `<a class="row" href="${url(p)}"><span class="art">${art(p)}</span><span><span class="meta"><i>${esc(p.cat)}</i>${fmt(p.date)}</span><h3>${esc(p.title)}</h3></span></a>`).join('');
  }

  // News page: filters + grid
  if ($('pgrid')) {
    const CATS = ['All', 'Landlords', 'Tenants', 'Community'];
    let cat = 'All';
    try { cat = localStorage.getItem('theori-cat') || 'All'; } catch (e) {}
    const draw = () => {
      $('filters').innerHTML = CATS.map(c => `<button type="button" data-c="${c}" aria-pressed="${c === cat}">${c}</button>`).join('');
      const items = POSTS.filter(p => cat === 'All' || p.cat === cat);
      $('pgrid').innerHTML = items.length ? items.map(card).join('') : '<p class="lede">No articles in this category yet.</p>';
      $('count').textContent = items.length + (items.length === 1 ? ' article' : ' articles');
    };
    $('filters').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cat = b.dataset.c; try { localStorage.setItem('theori-cat', cat); } catch (er) {} draw(); });
    draw();
  }

  // Article page
  if ($('article')) {
    const slug = new URLSearchParams(location.search).get('a');
    const p = POSTS.find(x => x.slug === slug) || POSTS[0];
    document.title = p.title + ' — Theori';
    $('a-crumb').textContent = p.title;
    $('a-meta').innerHTML = `<i>${esc(p.cat)}</i>${fmt(p.date)}`;
    $('a-title').textContent = p.title;
    $('a-art').innerHTML = art(p);
    $('related').innerHTML = POSTS.filter(x => x !== p && x.cat === p.cat).concat(POSTS.filter(x => x !== p && x.cat !== p.cat)).slice(0, 3).map(card).join('');
  }

  // Contact form (concept: nothing is sent)
  const form = $('cform');
  if (form) {
    const pre = new URLSearchParams(location.search).get('type');
    if (pre === 'landlord' || pre === 'tenant') { const r = form.querySelector(`input[value=${pre}]`); if (r) r.checked = true; }
    form.addEventListener('submit', e => { e.preventDefault(); if (!form.reportValidity()) return; form.classList.add('sent'); form.querySelector('.ok').focus(); });
  }

  // Ask Theori assistant (concept demo: answers from the FAQ on Theori's current site)
  const FAQ = [
    { q: 'Is there a management fee?', k: ['fee', 'fees', 'cost', 'bill', 'bills', 'charge', 'pay', 'commission'], a: "There's no standard management fee. You still cover your own mortgage, buildings insurance, structural repairs and any compliance costs agreed in the lease." },
    { q: 'Does it need furnishing?', k: ['furnish', 'furnished', 'furniture', 'white goods', 'fridge', 'cooker'], a: 'No furnishing needed. The property must be clean, safe and compliant, with white goods such as a cooker and fridge freezer.' },
    { q: 'What if there is damage?', k: ['damage', 'damaged', 'broken', 'protect'], a: 'Malicious damage by occupiers is covered, in line with the lease and inventory. Fair wear and tear, existing defects, structural items and landlord responsibilities are not covered.' },
    { q: 'How long are leases?', k: ['lease', 'long', 'years', 'term', 'length', 'empty'], a: "Leases run from 1 to 5 years, and you're paid even while the property is empty." },
    { q: 'Are pets allowed?', k: ['pet', 'pets', 'dog', 'cat', 'animal'], a: 'Pets are not permitted as standard.' },
    { q: 'Can tenants decorate?', k: ['decorate', 'paint', 'decorating', 'alter'], a: "Tenants can't decorate or alter the property without written permission." },
    { q: 'I have an emergency', k: ['emergency', 'gas', 'leak', 'flood', 'fire', 'urgent'], a: 'If anyone is in danger, call 999. If you smell gas, call the National Gas Emergency number on 0800 111 999. Then contact Theori on 020 8988 1091.' }
  ];
  const body = document.body, launch = $('launch'), panel = $('panel'), log = $('log'), sugg = $('sugg'), q = $('q');
  const open = v => { body.classList.toggle('chat-open', v); launch.setAttribute('aria-expanded', v); panel.setAttribute('aria-hidden', !v); if (v) setTimeout(() => q.focus(), 350); else launch.focus(); };
  launch.addEventListener('click', () => open(true));
  $('close').addEventListener('click', () => open(false));
  $('scrim').addEventListener('click', () => open(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && body.classList.contains('chat-open')) open(false); });
  document.querySelectorAll('[data-ask]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(true); }));
  const say = (who, text) => { const m = document.createElement('div'); m.className = 'msg ' + who; m.textContent = text; log.appendChild(m); log.scrollTop = log.scrollHeight; };
  const answer = text => { const w = text.toLowerCase(); const best = FAQ.map(f => ({ f, s: f.k.filter(k => w.includes(k)).length })).sort((a, b) => b.s - a.s)[0]; return best.s ? best.f.a : "I can't answer that one yet. The team can help on 020 8988 1091 or info@theori.co.uk."; };
  const pick = body.dataset.audience === 'tenant' ? [6, 5, 4, 2] : [0, 1, 2, 3];
  const showSugg = () => { sugg.innerHTML = pick.map(i => `<button type="button" data-i="${i}">${FAQ[i].q}</button>`).join(''); };
  const ask = text => {
    text = text.trim(); if (!text) return;
    say('me', text); sugg.innerHTML = '';
    const t = document.createElement('div'); t.className = 'msg bot typing'; t.innerHTML = '<i></i><i></i><i></i>'; log.appendChild(t); log.scrollTop = log.scrollHeight;
    setTimeout(() => { t.remove(); say('bot', answer(text)); showSugg(); }, 700);
  };
  say('bot', "Hi, I'm Theori's assistant. Ask me anything about guaranteed rent, your tenancy, fees or repairs.");
  showSugg();
  sugg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(FAQ[b.dataset.i].q); });
  $('askf').addEventListener('submit', e => { e.preventDefault(); ask(q.value); q.value = ''; });
}
