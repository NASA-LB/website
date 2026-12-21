/**
 * SPIRIT — comportamento do site
 * - renderiza conteúdo de content.js
 * - controla menu, scroll, reveals, dialog de projetos e canvas de sinal
 */
(() => {
  'use strict';

  const data = window.SITE_CONTENT;
  if (!data) return;

  const $ = (id) => document.getElementById(id);
  const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = () => window.matchMedia('(pointer: fine)').matches;

  /* ---------- Header / nav ---------- */
  const header = $('site-header');
  const toggle = $('menu-toggle');
  const nav = $('site-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));

  function setHeader() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);
  }

  function openNav(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      openNav(!isOpen);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => openNav(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') openNav(false);
  });

  document.addEventListener('click', (e) => {
    if (!nav || !toggle) return;
    const open = toggle.getAttribute('aria-expanded') === 'true';
    if (!open) return;
    if (header && !header.contains(e.target)) openNav(false);
  });

  window.addEventListener('scroll', setHeader, { passive: true });
  setHeader();

  /* ---------- Content binding ---------- */
  function bindContent() {
    const s = data.site;
    const h = data.hero;
    const a = data.about;
    const p = data.projectsIntro;
    const l = data.lab;
    const c = data.contact;
    const f = data.footer;

    if (s) {
      document.title = s.title || document.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && s.description) metaDesc.setAttribute('content', s.description);
      const gh = $('contact-github');
      if (gh && s.github) gh.href = s.github;
    }

    if (h) {
      const eyebrow = $('hero-eyebrow');
      const eyebrowText = eyebrow ? eyebrow.querySelector('.eyebrow-text') : null;
      if (eyebrowText) eyebrowText.textContent = h.eyebrow || 'SPIRIT // LABORATÓRIO PESSOAL';
      const title = $('hero-title');
      if (title) {
        const n = title.querySelector('.hero-name'); if (n) n.textContent = h.title || 'Spirit';
        const a = title.querySelector('.hero-alias'); if (a) a.textContent = h.subtitle || 'Spirit';
      }
      const lead = $('hero-lead');
      if (lead && h.lead) lead.textContent = h.lead;
      const note = $('hero-note');
      if (note && h.note) note.textContent = h.note;
      const cta1 = $('hero-cta-primary');
      if (cta1 && h.primaryCta) { cta1.href = h.primaryCta.href; const s1 = cta1.querySelector('span'); if (s1) s1.textContent = h.primaryCta.label; }
      const cta2 = $('hero-cta-secondary');
      if (cta2 && h.secondaryCta) { cta2.href = h.secondaryCta.href; const s2 = cta2.querySelector('span'); if (s2) s2.textContent = h.secondaryCta.label; }
    }

    if (a) {
      setSectionTitle($('about-title'), a.title, a.titleAccent);
      const p1 = $('about-p1');
      const p2 = $('about-p2');
      if (p1 && a.paragraphs && a.paragraphs[0]) p1.textContent = a.paragraphs[0];
      if (p2 && a.paragraphs && a.paragraphs[1]) p2.textContent = a.paragraphs[1];
      const list = $('interest-list');
      if (list && Array.isArray(a.interests)) {
        list.innerHTML = a.interests.map((item, i) => `
          <li class="interest-item">
            <span class="interest-index">${String(i + 1).padStart(2, '0')}</span>
            <span class="interest-name">${escapeHtml(item)}</span>
          </li>`).join('');
      }
    }

    if (p) {
      setSectionTitle($('projects-title'), p.title, p.titleAccent);
      const desc = $('projects-desc');
      if (desc && p.description) desc.textContent = p.description;
    }

    if (l) {
      setSectionTitle($('lab-title'), l.title, l.titleAccent);
      const desc = $('lab-desc');
      if (desc && l.description) desc.textContent = l.description;
      const note = $('lab-note');
      if (note && l.note) note.innerHTML = '<span class="lab-note-dot" aria-hidden="true"></span>' + escapeHtml(l.note);
    }

    if (c) {
      const desc = $('contact-desc');
      if (desc && c.description) desc.textContent = c.description;
      const gh = $('contact-github');
      if (gh && s && s.github) {
        gh.href = s.github;
        const handle = s.github.replace(/^https?:\/\/(www\.)?github\.com\//i, '@');
        const value = gh.querySelector('.contact-value');
        const hint = gh.querySelector('.contact-hint');
        if (value) value.textContent = handle.startsWith('@') ? handle : '@' + handle;
        if (hint) hint.textContent = s.github.replace(/^https?:\/\//i, '');
      }
      setupDiscord(c, s);
    }

    if (f) {
      const note = $('footer-note');
      if (note && f.note) note.textContent = f.note;
      const back = $('back-top');
      if (back && f.backToTop) { const bs = back.querySelector('span'); if (bs) bs.textContent = f.backToTop; }
    }

    const year = $('footer-year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function setSectionTitle(el, title, accent) {
    if (!el || !title) return;
    el.innerHTML = escapeHtml(title) + (accent ? ' <span class="title-serif">' + escapeHtml(accent) + '</span>' : '');
  }

  function setupDiscord(contact, site) {
    const card = $('contact-discord');
    if (!card) return;
    const url = (site && site.discord) ? String(site.discord).trim() : '';
    const hint = $('discord-hint');
    const handle = $('discord-handle');
    const copyBtn = $('copy-discord');
    const user = (contact && contact.discordUser) ? String(contact.discordUser).trim() : '';
    if (hint && contact.discordPlaceholder) hint.textContent = contact.discordPlaceholder;
    if (handle) handle.textContent = user || 'Em breve';

    if (url) {
      // When a real link exists, make the whole card clickable and keep copy as secondary.
      card.classList.add('contact-card-linked');
      card.addEventListener('click', (e) => {
        if (e.target.closest('#copy-discord')) return;
        window.open(url, '_blank', 'noopener,noreferrer');
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('#copy-discord')) return;
          e.preventDefault(); window.open(url, '_blank', 'noopener,noreferrer');
        }
      });
      card.setAttribute('role', 'link');
      card.setAttribute('tabindex', '0');
      const badge = card.querySelector('.contact-badge');
      if (badge) badge.textContent = 'abrir';
      if (hint) hint.textContent = url.replace(/^https?:\/\//i, '');
    }

    if (copyBtn) {
      const copyLabel = copyBtn.querySelector('#copy-discord-text') || copyBtn;
      const setCopyLabel = (v) => { copyLabel.textContent = v; };
      setCopyLabel(contact.discordCopyLabel || 'Copiar usuário');
      if (!user) {
        copyBtn.classList.add('is-hidden');
        copyBtn.hidden = true;
        copyBtn.setAttribute('aria-hidden', 'true');
        copyBtn.tabIndex = -1;
      } else {
        copyBtn.hidden = false;
        copyBtn.classList.remove('is-hidden');
        copyBtn.removeAttribute('aria-hidden');
        copyBtn.tabIndex = 0;
        copyBtn.addEventListener('click', async (e) => {
          e.preventDefault();
          e.stopPropagation();
          const orig = (copyLabel.textContent || '').trim();
          const showCopied = () => {
            setCopyLabel(contact.discordCopiedLabel || 'Copiado!');
            copyBtn.classList.add('is-copied');
            setTimeout(() => { setCopyLabel(orig || contact.discordCopyLabel || 'Copiar usuário'); copyBtn.classList.remove('is-copied'); }, 1600);
          };
          try {
            await navigator.clipboard.writeText(user);
            showCopied();
          } catch {
            const ta = document.createElement('textarea');
            ta.value = user; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); showCopied(); } catch {}
            document.body.removeChild(ta);
          }
        });
      }
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------- Projects ---------- */
  const projectList = $('projects-list');
  const dialog = $('project-dialog');
  const dialogClose = $('dialog-close');

  function statusClass(status) {
    const s = (status || '').toLowerCase();
    if (s.includes('comunidade')) return 'status-community';
    if (s.includes('experimental')) return 'status-exp';
    if (s.includes('desenvolvimento') || s.includes('andamento')) return 'status-wip';
    return 'status-ongoing';
  }

  function renderProjects() {
    if (!projectList || !Array.isArray(data.projects)) return;
    projectList.innerHTML = data.projects.map((p, i) => {
      const tags = Array.isArray(p.tags) ? p.tags : [];
      return `
      <article class="project-card reveal" data-project-id="${escapeHtml(p.id)}" tabindex="0" role="button" aria-label="Abrir detalhes de ${escapeHtml(p.name)}">
        <div class="project-index">${String(i + 1).padStart(2, '0')}</div>
        <div class="project-body">
          <div class="project-topline">
            <p class="project-category">${escapeHtml(p.category || 'Projeto')}</p>
            <span class="project-status ${statusClass(p.status)}">${escapeHtml(p.status || '')}</span>
          </div>
          <h3 class="project-name">${escapeHtml(p.name)}</h3>
          <p class="project-summary">${escapeHtml(p.short || p.tagline || p.description || '')}</p>
          <div class="project-footer">
            <div class="project-tags">
              ${tags.map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join('')}
            </div>
            <span class="project-cta">
              <span>Ver detalhes</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" stroke-width="1.5"/></svg>
            </span>
          </div>
        </div>
        <div class="project-media">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt || '')}" loading="lazy" width="1200" height="760" />
          <div class="project-media-overlay" aria-hidden="true"></div>
        </div>
      </article>
    `;
    }).join('');

    projectList.querySelectorAll('.project-card').forEach((card) => {
      const open = () => openProject(card.getAttribute('data-project-id'));
      card.addEventListener('click', (e) => {
        // ignore if selection/drag (minimal guard)
        if (e.target.closest('a')) return;
        open();
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function getProject(id) {
    return (data.projects || []).find((p) => p.id === id);
  }

  function openProject(id, updateHash) {
    const p = getProject(id);
    if (!p || !dialog) return;

    $('dialog-eyebrow').textContent = (p.category || 'PROJETO').toUpperCase();
    $('dialog-category').textContent = p.category || '';
    $('dialog-title').textContent = p.name || '';
    $('dialog-tagline').textContent = p.tagline || p.short || '';
    $('dialog-description').textContent = p.longDescription || p.description || '';

    const status = $('dialog-status');
    status.textContent = p.status || '';
    status.className = 'project-status ' + statusClass(p.status);

    const img = $('dialog-image');
    img.onerror = () => { img.onerror = null; img.style.background = '#181818'; };
    img.style.background = '';
    img.src = p.image || '';
    img.alt = p.imageAlt || p.name || '';

    const gallery = $('dialog-gallery');
    if (gallery) {
      const items = Array.isArray(p.gallery) ? p.gallery : [];
      if (!items.length) {
        gallery.innerHTML = '';
        gallery.classList.add('is-empty');
      } else {
        gallery.classList.remove('is-empty');
        gallery.innerHTML = items.map((g, i) => `
          <figure class="gallery-item">
            <button class="gallery-btn" type="button" data-gallery-index="${i}" aria-label="Abrir captura ${i + 1} de ${escapeHtml(p.name)}">
              <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.alt || p.name)}" loading="lazy" width="800" height="450" />
            </button>
            <figcaption>${escapeHtml(g.caption || '')}</figcaption>
          </figure>`).join('');
        gallery.querySelectorAll('.gallery-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const i = Number(btn.dataset.galleryIndex);
            const g = items[i];
            if (g && img) { img.src = g.src; img.alt = g.alt || p.name; const media = img.closest('.dialog-media'); if (media) media.scrollIntoView({block:'nearest', behavior: prefersReduced() ? 'auto':'smooth'}); }
          });
        });
      }
    }

    const highlights = $('dialog-highlights');
    highlights.innerHTML = (p.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join('');

    const tech = $('dialog-tech');
    const techList = Array.isArray(p.technologies) ? p.technologies : (Array.isArray(p.tags) ? p.tags : []);
    tech.innerHTML = techList.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('');

    const links = $('dialog-links');
    const safeLinks = Array.isArray(p.links) ? p.links.filter((l) => l && l.url && l.label) : [];
    if (safeLinks.length) {
      links.innerHTML = safeLinks.map((l) => `
        <a class="dialog-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(l.label)}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" stroke-width="1.5"/></svg>
        </a>`).join('');
    } else {
      links.innerHTML = '<p class="dialog-empty">Links públicos serão adicionados quando disponíveis.</p>';
    }

    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }

    if (updateHash !== false) {
      const hash = '#projeto/' + encodeURIComponent(p.id);
      if (location.hash !== hash) history.pushState(null, '', hash);
    }
  }

  function closeProject(updateHash) {
    if (!dialog) return;
    if (dialog.open) dialog.close();
    if (updateHash !== false && location.hash.startsWith('#projeto/')) {
      history.pushState(null, '', '#projetos');
    }
  }

  if (dialogClose) dialogClose.addEventListener('click', () => closeProject(true));
  if (dialog) {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeProject(true);
    });
    dialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeProject(true);
    });
  }

  function handleHash() {
    const hash = decodeURIComponent(location.hash || '');
    const match = hash.match(/^#projeto\/(.+)$/);
    if (match) {
      openProject(match[1], false);
      return;
    }
    if (dialog && dialog.open) dialog.close();
  }

  window.addEventListener('hashchange', handleHash);

  /* ---------- Lab ---------- */
  function labIcon(name) {
    const icons = {
      bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M13 2 4 14h7l-1 8 10-12h-7z"/></svg>',
      spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 2v5m0 10v5M2 12h5m10 0h5M6.3 6.3l3.6 3.6m4.2 4.2 3.6 3.6m0-11.4-3.6 3.6m-4.2 4.2-3.6 3.6"/><circle cx="12" cy="12" r="2.5"/></svg>',
      phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M10 17h4"/></svg>',
      chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M7 18 3 21V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7Z"/><path d="M7 9h10M7 13h6"/></svg>',
      nodes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="6" cy="6" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7.8 7.2 10.5 16M16.2 8.4 13.5 16M8 6.5l8 .3"/></svg>',
      cube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m12 2 8 4.5v11L12 22l-8-4.5v-11L12 2Z"/><path d="M12 22v-11l8-4.5M12 11 4 6.5"/></svg>',
      game: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M7 8h10a4 4 0 0 1 3.7 5.5l-1 2.4A2 2 0 0 1 17.8 17a2 2 0 0 1-1.7-.9l-.8-1.1h-6.6l-.8 1.1A2 2 0 0 1 6.2 17a2 2 0 0 1-1.9-1.1l-1-2.4A4 4 0 0 1 7 8Z"/><path d="M8 11h3m-1.5-1.5v3M15.5 10.5h.01M17.5 12.5h.01"/></svg>'
    };
    return icons[name] || icons.spark;
  }

  function renderLab() {
    const grid = $('lab-grid');
    if (!grid || !data.lab || !Array.isArray(data.lab.items)) return;
    grid.innerHTML = data.lab.items.map((item, i) => `
      <article class="lab-card reveal" style="transition-delay:${Math.min(i * 40, 240)}ms">
        <div class="lab-icon" aria-hidden="true">${labIcon(item.icon)}</div>
        <h3 class="lab-name">${escapeHtml(item.label || item.name || '')}</h3>
        <p class="lab-desc">${escapeHtml(item.note || item.description || '')}</p>
      </article>
    `).join('');
  }

  /* ---------- Reveal on scroll ---------- */
  function setupReveal() {
    const items = Array.from(document.querySelectorAll('.reveal'));
    if (!items.length) return;
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('visible'));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => obs.observe(el));
  }

  /* ---------- Active nav ---------- */
  function setupActiveNav() {
    const sections = Array.from(document.querySelectorAll('section[id]'));
    if (!sections.length || !('IntersectionObserver' in window)) return;
    const byId = new Map(navLinks.map((a) => [a.getAttribute('href').replace('#', ''), a]));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => a.classList.remove('active'));
          const link = byId.get(entry.target.id);
          if (link) link.classList.add('active');
        }
      });
    }, { rootMargin: '-25% 0px -55% 0px', threshold: 0 });
    sections.forEach((s) => obs.observe(s));
  }

  /* ---------- Signal Canvas ---------- */
  function initSignal() {
    const canvas = $('signal-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 720;
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const W = size;
    const H = size;
    const cx = W / 2;
    const cy = H / 2;
    const points = [];
    const rings = 7;
    const accent = '183,255,106';

    for (let r = 1; r <= rings; r++) {
      const radius = (r / rings) * 280;
      const count = 6 + r * 6;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
        points.push({
          baseX: cx + Math.cos(angle) * radius,
          baseY: cy + Math.sin(angle) * radius,
          x: cx + Math.cos(angle) * radius,
          y: cy + Math.sin(angle) * radius,
          r: r === rings ? 2.2 : 1.5,
          ring: r,
          angle,
          radius,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    // center
    points.push({ baseX: cx, baseY: cy, x: cx, y: cy, r: 2.8, ring: 0, angle: 0, radius: 0, phase: 0 });

    const pointer = { x: cx, y: cy, active: false, tx: cx, ty: cy };
    const pulses = [];
    let raf = null;
    let t = 1.2;
    let visible = true;
    let lastTime = 0;

    function clampCoord(v) {
      return Math.max(0, Math.min(999, Math.round(v)));
    }

    function updateCoord() {
      const coord = $('signal-coord');
      if (!coord) return;
      const nx = clampCoord((pointer.tx / W) * 1000);
      const ny = clampCoord((pointer.ty / H) * 1000);
      coord.textContent = 'X ' + String(nx).padStart(3, '0') + ' / Y ' + String(ny).padStart(3, '0');
    }

    function setPointer(e) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = Math.max(0, Math.min(W, (e.clientX - rect.left) * (W / rect.width)));
      pointer.ty = Math.max(0, Math.min(H, (e.clientY - rect.top) * (H / rect.height)));
      pointer.active = true;
      if (prefersReduced()) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      updateCoord();
      if (prefersReduced()) render(performance.now());
    }

    function clearPointer() {
      pointer.active = false;
      pointer.tx = cx;
      pointer.ty = cy;
      if (prefersReduced()) {
        pointer.x = cx;
        pointer.y = cy;
      }
      updateCoord();
      if (prefersReduced()) render(performance.now());
    }

    function addPulse(e) {
      setPointer(e);
      if (prefersReduced()) return;
      pointer.x = pointer.tx;
      pointer.y = pointer.ty;
      pulses.push({ x: pointer.tx, y: pointer.ty, start: performance.now() });
      if (pulses.length > 6) pulses.shift();
      start();
    }

    canvas.addEventListener('pointermove', setPointer);
    canvas.addEventListener('pointerdown', addPulse);
    canvas.addEventListener('pointerleave', clearPointer);
    canvas.addEventListener('pointercancel', clearPointer);

    function render(now) {
      ctx.clearRect(0, 0, W, H);

      // background glow
      const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, 340);
      bg.addColorStop(0, 'rgba(183,255,106,0.07)');
      bg.addColorStop(0.45, 'rgba(183,255,106,0.02)');
      bg.addColorStop(1, 'rgba(183,255,106,0)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // guide rings
      for (let r = 1; r <= rings; r++) {
        const radius = (r / rings) * 280;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = r % 2 === 0 ? 'rgba(236,234,227,0.055)' : 'rgba(236,234,227,0.035)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // cross lines
      ctx.save();
      ctx.strokeStyle = 'rgba(236,234,227,0.04)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 40, cy + Math.sin(a) * 40);
        ctx.lineTo(cx + Math.cos(a) * 290, cy + Math.sin(a) * 290);
        ctx.stroke();
      }
      ctx.restore();

      // scan sweep (only where supported)
      if (typeof ctx.createConicGradient === 'function') {
        const sweep = (t * 0.55) % (Math.PI * 2);
        const grad = ctx.createConicGradient(sweep - Math.PI / 2, cx, cy);
        grad.addColorStop(0, 'rgba(183,255,106,0.0)');
        grad.addColorStop(0.08, 'rgba(183,255,106,0.055)');
        grad.addColorStop(0.12, 'rgba(183,255,106,0.0)');
        grad.addColorStop(1, 'rgba(183,255,106,0.0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, 292, 0, Math.PI * 2);
        ctx.fill();
      }

      // update points
      for (const p of points) {
        const breathe = Math.sin(t * 1.2 + p.phase + p.ring * 0.35) * (0.8 + p.ring * 0.08);
        let ox = Math.cos(p.angle) * breathe;
        let oy = Math.sin(p.angle) * breathe;

        if (pointer.active) {
          const dx = p.baseX - pointer.x;
          const dy = p.baseY - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const force = Math.max(0, 140 - dist) / 140;
          const push = force * 18;
          ox += (dx / dist) * push;
          oy += (dy / dist) * push;
        } else {
          // gentle idle drift
          ox += Math.cos(t * 0.7 + p.phase) * 1.2;
          oy += Math.sin(t * 0.7 + p.phase) * 1.2;
        }

        p.x = p.baseX + ox;
        p.y = p.baseY + oy;
      }

      // subtle connections along each ring
      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(236,234,227,0.035)';
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        if (a.ring === 0) continue;
        const b = points[i + 1];
        if (!b || b.ring !== a.ring) continue;
        if (Math.hypot(a.x - b.x, a.y - b.y) < 70) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      ctx.restore();

      // connections near pointer
      if (pointer.active) {
        ctx.save();
        for (let i = 0; i < points.length; i++) {
          const a = points[i];
          const da = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (da > 170) continue;
          for (let j = i + 1; j < points.length; j++) {
            const b = points[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            const db = Math.hypot(b.x - pointer.x, b.y - pointer.y);
            if (d < 52 && db < 170) {
              const alpha = (1 - d / 52) * 0.16 * (1 - da / 170);
              ctx.strokeStyle = `rgba(${accent},${alpha.toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }

      // click pulses
      for (const pulse of pulses) {
        const age = Math.max(0, (now - pulse.start) / 900);
        if (age >= 1) continue;
        const ease = 1 - Math.pow(1 - age, 3);
        const radius = 10 + ease * 110;
        const alpha = (1 - age) * 0.55;
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${accent},${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, radius * 0.55, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${accent},${(alpha * 0.5).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // draw points
      for (const p of points) {
        const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        const near = pointer.active ? Math.max(0, 1 - d / 180) : 0;
        const pulse = (Math.sin(t * 1.6 + p.phase) + 1) / 2;
        const radius = p.r + near * 2.2 + pulse * 0.25;

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        if (p.ring === 0) {
          ctx.fillStyle = `rgba(${accent},0.95)`;
        } else if (near > 0.05) {
          ctx.fillStyle = `rgba(${accent},${(0.35 + near * 0.65).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(236,234,227,${(0.18 + (p.ring / rings) * 0.22).toFixed(3)})`;
        }
        ctx.fill();
      }

      // core ring
      const corePulse = 26 + Math.sin(t * 1.4) * 3;
      ctx.beginPath();
      ctx.arc(cx, cy, corePulse, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(183,255,106,0.35)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, corePulse + 10, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(183,255,106,0.12)';
      ctx.stroke();

      // cursor marker
      if (pointer.active) {
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 18, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(183,255,106,0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(pointer.x - 24, pointer.y);
        ctx.lineTo(pointer.x + 24, pointer.y);
        ctx.moveTo(pointer.x, pointer.y - 24);
        ctx.lineTo(pointer.x, pointer.y + 24);
        ctx.strokeStyle = 'rgba(183,255,106,0.16)';
        ctx.stroke();
      }

      // outer label ticks
      ctx.save();
      ctx.strokeStyle = 'rgba(236,234,227,0.18)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 60; i++) {
        const a = (i / 60) * Math.PI * 2;
        const inner = i % 5 === 0 ? 296 : 302;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        ctx.lineTo(cx + Math.cos(a) * 308, cy + Math.sin(a) * 308);
        ctx.stroke();
      }
      ctx.restore();

      // corner marks
      ctx.strokeStyle = 'rgba(183,255,106,0.35)';
      ctx.lineWidth = 1;
      const corners = [[36,36,1,1],[W-36,36,-1,1],[36,H-36,1,-1],[W-36,H-36,-1,-1]];
      corners.forEach(([x,y,sx,sy]) => {
        ctx.beginPath();
        ctx.moveTo(x, y + sy*14); ctx.lineTo(x, y); ctx.lineTo(x + sx*14, y);
        ctx.stroke();
      });
    }

    function step(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000 || 0.016));
      lastTime = now;
      t += dt * 0.48;
      const ease = Math.min(1, dt * 4.8);
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;
      for (let i = pulses.length - 1; i >= 0; i--) {
        if (now - pulses[i].start > 900) pulses.splice(i, 1);
      }
    }

    function frame(now) {
      raf = null;
      step(now);
      render(now);
      if (visible && !prefersReduced() && !document.hidden) {
        raf = window.requestAnimationFrame(frame);
      }
    }

    function start() {
      if (raf !== null || !visible || prefersReduced() || document.hidden) return;
      lastTime = performance.now();
      raf = window.requestAnimationFrame(frame);
    }

    function stop() {
      if (raf !== null) {
        window.cancelAnimationFrame(raf);
        raf = null;
      }
    }

    // Initial state: coordinates 500/500 and a painted first frame (never blank).
    updateCoord();
    render(performance.now());
    if (prefersReduced()) return;

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible) start(); else stop();
      }, { threshold: 0.05 });
      io.observe(canvas);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop(); else start();
    });
    start();
  }

  /* ---------- Init ---------- */
  bindContent();
  renderProjects();
  renderLab();
  setupReveal();
  setupActiveNav();
  initSignal();
  handleHash();
})();
