/* ==========================================================
   BELLA VISTA – app.js
   1 Config & data · 2 Utilities · 3 Loader · 4 Navigation
   5 Menu · 6 Gallery stats · 7 Forms · 8 Animations · 9 Init
   ========================================================== */
(() => {
  'use strict';

  /* ---------- 1. CONFIG & DATA ---------- */
  const TRANSITION_MS = 900;
  const SWIPE_MIN = 60;
  const IMAGE_DIR = 'assets/';   // folder that holds the menu photos (each file is named after its dish, e.g. "Wagyu Steak.jpg")
  const DISHES = {
    starters: [
      ['Seared Scallops', 'Cauliflower purée, caper brown butter.', 32],
      ['Beef Carpaccio', 'Aged parmesan, rocket, truffle oil.', 28],
      ['Burrata Tower', 'Heirloom tomato, basil, balsamic pearls.', 26],
      ['Lobster Bisque', 'Cognac cream, chive oil, brioche.', 30]],
    mains: [
      ['Wagyu Steak', 'Grilled wagyu with truffle butter sauce.', 68],
      ['Atlantic Salmon', 'Lemon herb butter and spring vegetables.', 54],
      ['Truffle Pasta', 'Handmade pasta, creamy black truffle.', 47],
      ['Rack of Lamb', 'Herb crust, rosemary jus, pommes purée.', 59]],
    desserts: [
      ['Chocolate Lava Cake', 'Molten centre, vanilla bean ice cream.', 22],
      ['Crème Brûlée', 'Madagascan vanilla, caramelised sugar.', 18],
      ['Tiramisu Classico', 'Espresso-soaked savoiardi, mascarpone.', 19],
      ['Gold Leaf Soufflé', 'Warm Grand Marnier soufflé, edible gold.', 26]],
    drinks: [
      ['Bella Martini', 'Gin, dry vermouth, olive and gold dust.', 24],
      ['Smoked Old Fashioned', 'Bourbon, cherry-wood smoke, orange.', 26],
      ['Champagne Flight', 'Three prestige cuvées, chef pairing.', 48],
      ['Emerald Spritz', 'Basil, elderflower, sparkling wine.', 20]]
  };

  /* ---------- 2. UTILITIES ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

  /* ---------- 3. LOADER ---------- */
  const Loader = {
    async run() {
      const bar = $('.loader__line span'), count = $('.loader__count');
      for (let p = 0; p <= 100; p += 4) {
        bar.style.transform = `scaleX(${p / 100})`;
        count.textContent = ` ${p}%`;
        await wait(40);
      }
      await wait(300);
      $('#loader').classList.add('is-done');
    }
  };

  /* ---------- 4. NAVIGATION ---------- */
  const Nav = {
    pages: $$('.page'), index: 0, busy: false,
    dock: $('#dock'), prev: $('#prevBtn'), next: $('#nextBtn'),

    init() {
      this.buildDock();
      this.pages.forEach(p => $$('[data-reveal]', p).forEach((el, i) => el.style.setProperty('--i', i)));
      const start = this.pages.findIndex(p => '#' + p.id === location.hash);
      this.show(start > 0 ? start : 0, true);

      this.prev.addEventListener('click', () => this.step(-1));
      this.next.addEventListener('click', () => this.step(1));
      $$('[data-go]').forEach(b => b.addEventListener('click', () => this.go(b.dataset.go)));
      document.addEventListener('keydown', e => {
        if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
        if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key)) this.step(1);
        if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) this.step(-1);
      });
      this.bindSwipe();
      this.bindWheel();
      window.addEventListener('hashchange', () => this.go(location.hash.slice(1)));
    },

    buildDock() {
      this.dock.innerHTML = this.pages.map((p, i) => p.dataset.icon
        ? `<button class="dock__item" data-i="${i}" aria-label="${p.dataset.label}"><i class="fa-solid ${p.dataset.icon}"></i><span>${p.dataset.label}</span></button>` : '').join('');
      this.dock.addEventListener('click', e => {
        const b = e.target.closest('.dock__item');
        if (b) this.show(+b.dataset.i);
      });
    },

    go(id) { const i = this.pages.findIndex(p => p.id === id); if (i > -1) this.show(i); },
    step(dir) { this.show(this.index + dir); },

    async show(i, instant = false) {
      i = clamp(i, 0, this.pages.length - 1);
      if (this.busy || (i === this.index && !instant)) return;
      this.busy = true;
      const from = this.pages[this.index], to = this.pages[i];
      document.body.dataset.dir = i < this.index ? 'back' : 'fwd';

      if (!instant && from !== to) {
        from.classList.remove('is-active'); from.classList.add('is-leaving');
        setTimeout(() => from.classList.remove('is-leaving'), TRANSITION_MS);
      }
      to.classList.add('is-active'); to.scrollTop = 0;
      this.index = i;
      this.sync(to);
      await wait(instant ? 0 : TRANSITION_MS * .7);
      this.busy = false;
    },

    sync(page) {
      history.replaceState(null, '', '#' + page.id);
      $$('.dock__item').forEach(b => b.classList.toggle('is-active', +b.dataset.i === this.index));
      this.dock.classList.toggle('is-visible', page.id !== 'welcome');
      this.prev.hidden = this.index === 0;
      this.next.hidden = this.index === this.pages.length - 1;
      $('.progress span').style.transform = `scaleX(${this.index / (this.pages.length - 1)})`;
      Gallery.toggle(page.id === 'gallery');
    },

    bindSwipe() {
      let x = 0, y = 0;
      const stage = $('#stage');
      stage.addEventListener('touchstart', e => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
      stage.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
        if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.4) this.step(dx < 0 ? 1 : -1);
      }, { passive: true });
    },

    bindWheel() {
      let last = 0;
      window.addEventListener('wheel', e => {
        const page = this.pages[this.index];
        const scrollable = page.scrollHeight > page.clientHeight + 4;
        if (scrollable || Math.abs(e.deltaY) < 40 || Date.now() - last < 1400) return;
        last = Date.now();
        this.step(e.deltaY > 0 ? 1 : -1);
      }, { passive: true });
    }
  };

  /* ---------- 5. MENU ---------- */
  const Menu = {
    grid: $('#menuGrid'),
    init() {
      $$('.tab').forEach(t => t.addEventListener('click', () => {
        $$('.tab').forEach(x => { x.classList.toggle('is-active', x === t); x.setAttribute('aria-selected', x === t); });
        this.render(t.dataset.cat);
      }));
      this.render('starters');
    },
    render(cat) {
      this.grid.classList.remove('is-swapping');
      this.grid.innerHTML = DISHES[cat].map(([name, desc, price, image = `${name}.jpg`], i) => `
        <article class="card dish" style="--i:${i}">
          <figure class="ph"><img src="${IMAGE_DIR}${encodeURI(image)}" alt="${name}" loading="lazy"></figure>
          <div class="card__body">
            <div class="dish__top"><h3>${name}</h3><span class="dish__price">$${price}</span></div>
            <p>${desc}</p>
          </div>
        </article>`).join('');
      void this.grid.offsetWidth;            // restart animation
      this.grid.classList.add('is-swapping');
      Media.guardImages(this.grid);
    }
  };

  /* ---------- 6. GALLERY ---------- */
  const Gallery = {
    done: false,
    toggle(active) {
      if (!active || this.done) return;
      this.done = true;
      $$('[data-count]').forEach(el => {
        const end = parseFloat(el.dataset.count), dec = el.dataset.count.includes('.') ? 1 : 0, t0 = performance.now();
        const tick = now => {
          const p = Math.min((now - t0) / 1600, 1), eased = 1 - Math.pow(1 - p, 4);
          el.textContent = (end * eased).toFixed(dec) + (p === 1 ? el.dataset.suffix : '');
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }
  };

  /* ---------- 7. FORMS (reservation + contact) ---------- */
  const Forms = {
    messages: {
      reservation: 'Thank you, your table request has been received. We will confirm by email.',
      contact: 'Message sent. Our team will be in touch shortly.'
    },
    init() {
      const date = $('#rDate');
      if (date) date.min = new Date().toISOString().split('T')[0];
      $$('form[data-form]').forEach(form => form.addEventListener('submit', e => {
        e.preventDefault();
        const status = $('.form__status', form);
        let valid = true;
        $$('[required]', form).forEach(f => {
          const ok = f.value.trim() && f.checkValidity();
          f.closest('.field').classList.toggle('is-invalid', !ok);
          valid = valid && ok;
        });
        status.textContent = valid ? this.messages[form.dataset.form] : 'Please complete the highlighted fields.';
        if (valid) form.reset();
      }));
    }
  };

  /* ---------- 8. ANIMATIONS & MEDIA ---------- */
  const Media = {
    guardImages(root = document) {                       // hide broken images, keep luxury placeholder
      $$('img', root).forEach(img => {
        const hide = () => { img.style.display = 'none'; };
        img.addEventListener('error', hide, { once: true });
        if (img.complete && !img.naturalWidth) hide();
      });
    },
    pauseHiddenVideos() {                                // performance: only play the visible video
      const obs = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
        const page = target.closest('.page');
        isIntersecting && page.classList.contains('is-active') ? target.play().catch(() => {}) : target.pause();
      }));
      $$('.bg-video').forEach(v => obs.observe(v));
      new MutationObserver(() => $$('.bg-video').forEach(v => {
        v.closest('.page').classList.contains('is-active') ? v.play().catch(() => {}) : v.pause();
      })).observe($('#stage'), { subtree: true, attributes: true, attributeFilter: ['class'] });
    }
  };

  const Cursor = {
    init() {
      if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const c = $('.cursor');
      let x = 0, y = 0, cx = 0, cy = 0;
      window.addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; c.classList.add('is-visible'); });
      document.addEventListener('mouseover', e => c.classList.toggle('is-hover', !!e.target.closest('a, button, .card, .ph, input, select, textarea')));
      (function loop() { cx += (x - cx) * .18; cy += (y - cy) * .18; c.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
    }
  };

  /* ---------- 9. INIT ---------- */
  document.addEventListener('DOMContentLoaded', async () => {
    Media.guardImages();
    Media.pauseHiddenVideos();
    Menu.init();
    Forms.init();
    Cursor.init();
    Nav.init();
    await Loader.run();
  });
})();