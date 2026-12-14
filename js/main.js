(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const waLink = (msg) => `https://wa.me/${HK.whatsapp}?text=${encodeURIComponent(msg)}`;
  const catName = (id) => (CATEGORIAS.find((c) => c.id === id) || {}).nombre || '';
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  // ---------- Contact data ----------
  $$('[data-wa]').forEach((a) => (a.href = waLink(a.dataset.wa)));
  $$('[data-wa-text]').forEach((e) => (e.textContent = HK.whatsappTexto));
  $$('[data-tel]').forEach((e) => (e.textContent = HK.telefono));
  $$('[data-call]').forEach((a) => (a.href = `tel:+${HK.telefonoLlamar}`));
  $$('[data-email]').forEach((e) => (e.textContent = HK.email));
  $$('[data-mail]').forEach((a) => (a.href = `mailto:${HK.email}?subject=${encodeURIComponent('Cotización - HK Inversiones')}`));
  $$('[data-oficina]').forEach((e) => (e.textContent = HK.oficina));
  $$('[data-almacen]').forEach((e) => (e.textContent = HK.almacen));
  $('#year').textContent = new Date().getFullYear();

  // ---------- Product lines ----------
  const portada = { bandejas: 'bandeja-ranurada', 'accesorios-bandeja': 'tee-ranurada', soporteria: 'riel-strut',
    conduit: 'tuberia-imc', galvanizados: 'condulet-lb', cajas: 'cajas-cuadradas' };
  $('#lines').innerHTML = CATEGORIAS.map((c) => {
    const n = PRODUCTOS.filter((p) => p.cat === c.id).length;
    return `<article class="line-card reveal" data-cat="${c.id}" tabindex="0">
      <div class="line-card__ico"><svg class="ico"><use href="#i-${c.icono}"/></svg></div>
      <h3>${c.nombre}</h3><p>${c.desc}</p>
      <span class="line-card__count">${n} productos <svg class="ico"><use href="#i-arrow"/></svg></span>
      <img src="assets/img/${portada[c.id]}.webp" alt="" loading="lazy">
    </article>`;
  }).join('');
  $$('.line-card').forEach((el) => {
    const go = () => { setCat(el.dataset.cat); $('#catalogo').scrollIntoView({ behavior: 'smooth' }); };
    el.addEventListener('click', go);
    el.addEventListener('keydown', (e) => e.key === 'Enter' && go());
  });

  // ---------- Catalog ----------
  let cat = 'todos', query = '';
  const chips = [{ id: 'todos', nombre: 'Todos' }, ...CATEGORIAS];
  $('#chips').innerHTML = chips.map((c) => {
    const n = c.id === 'todos' ? PRODUCTOS.length : PRODUCTOS.filter((p) => p.cat === c.id).length;
    return `<button class="chip" data-cat="${c.id}">${c.nombre}<small>${n}</small></button>`;
  }).join('');
  $$('.chip').forEach((b) => b.addEventListener('click', () => setCat(b.dataset.cat)));
  $('#search').addEventListener('input', (e) => { query = norm(e.target.value.trim()); render(); });

  function setCat(id) {
    cat = id;
    $$('.chip').forEach((b) => b.classList.toggle('is-active', b.dataset.cat === id));
    render();
  }
  function sizesOf(p) {
    if (p.medidas) return p.medidas;
    if (p.tabla && p.tabla.cols[1].includes('Ancho')) return p.tabla.rows.map((r) => r[1] + ' mm');
    return null;
  }
  function render() {
    const list = PRODUCTOS.map((p, i) => ({ ...p, i })).filter((p) =>
      (cat === 'todos' || p.cat === cat) &&
      (!query || norm(`${p.nombre} ${catName(p.cat)} ${(p.medidas || []).join(' ')} ${p.desc}`).includes(query)));
    $('#grid').innerHTML = list.map((p, k) => {
      const s = sizesOf(p);
      const sizes = s ? `<div class="card__sizes">${s.slice(0, 5).map((x) => `<span>${x}</span>`).join('')}${s.length > 5 ? `<span>+${s.length - 5}</span>` : ''}</div>` : '';
      return `<article class="card" data-i="${p.i}" tabindex="0" style="animation-delay:${Math.min(k, 12) * 40}ms">
        <div class="card__media">${p.destacado ? '<span class="card__star">Fabricación propia</span>' : ''}
          <img src="assets/img/${p.img}.webp" alt="${p.nombre}" loading="lazy"></div>
        <div class="card__body"><span class="card__cat">${catName(p.cat)}</span><h3>${p.nombre}</h3>${sizes}
          <span class="card__more">Ver detalles <svg class="ico"><use href="#i-arrow"/></svg></span></div>
      </article>`;
    }).join('');
    $('#empty').hidden = list.length > 0;
    $$('.card').forEach((c) => {
      c.addEventListener('click', () => openModal(PRODUCTOS[c.dataset.i]));
      c.addEventListener('keydown', (e) => e.key === 'Enter' && openModal(PRODUCTOS[c.dataset.i]));
    });
  }
  setCat('todos');

  // ---------- Modal ----------
  const modal = $('#modal');
  let lastFocus = null;
  function openModal(p) {
    lastFocus = document.activeElement;
    $('#mImg').src = `assets/img/${p.img}.webp`;
    $('#mImg').alt = p.nombre;
    $('#mCat').textContent = catName(p.cat);
    $('#mTitle').textContent = p.nombre;
    $('#mDesc').textContent = p.desc || '';
    let specs = '';
    if (p.tabla) {
      specs = `<p class="specs__title">Medidas disponibles</p><div class="table-wrap"><table><thead><tr>${p.tabla.cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead>
        <tbody>${p.tabla.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    } else if (p.medidas) {
      specs = `<p class="specs__title">Medidas disponibles</p><div class="sizes">${p.medidas.map((m) => `<span>${m}</span>`).join('')}</div>`;
    } else {
      specs = `<p class="specs__title">Medidas</p><p>Consúltanos por las medidas y acabados disponibles.</p>`;
    }
    $('#mSpecs').innerHTML = specs;
    $('#mWa').href = waLink(`Hola HK Inversiones, quisiera cotizar: ${p.nombre}. Medida / cantidad: `);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('.modal__close').focus();
  }
  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus && lastFocus.focus();
  }
  $$('[data-close]').forEach((b) => b.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && modal.classList.contains('is-open') && closeModal());

  // ---------- Header, menu, progress, to-top ----------
  const header = $('#header'), nav = $('#nav'), burger = $('#burger'), toTop = $('#toTop');
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle('is-scrolled', y > 30);
    toTop.classList.toggle('is-visible', y > 700);
    $('#progress').style.width = `${(y / h) * 100}%`;
    const bg = $('.hero__bg');
    if (bg && y < innerHeight) bg.style.transform = `scale(1.08) translateY(${y * 0.25}px)`;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
  });
  $$('.nav a').forEach((a) => a.addEventListener('click', () => { nav.classList.remove('is-open'); burger.classList.remove('is-open'); }));

  // Active nav link
  const secs = $$('main section[id]');
  const navObs = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) $$('.nav a, .tabbar__item[href]').forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${en.target.id}`));
  }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((s) => navObs.observe(s));

  // ---------- Reveal & counters ----------
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in');
    io.unobserve(en.target);
  }), { threshold: 0.12 });
  const watchReveal = () => $$('.reveal:not(.is-in)').forEach((el) => io.observe(el));
  watchReveal();

  const countObs = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, end = el.dataset.count === 'auto' ? PRODUCTOS.length : +el.dataset.count, t0 = performance.now(), dur = 1600;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(end * e) + (el.dataset.suffix || '');
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countObs.unobserve(el);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach((el) => countObs.observe(el));

  // WhatsApp tooltip hint
  setTimeout(() => { const w = $('.wa-float'); w.classList.add('show-tip'); setTimeout(() => w.classList.remove('show-tip'), 4500); }, 3500);
})();
