(() => {
  'use strict';

  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============================================================================
     PROJECT DATA
     ------------------------------------------------------------------------
     To add a new project: copy one whole object below (from the opening { to
     the closing },) and edit its fields. Nothing else in this file needs to
     change — the blueprint hover-preview, the door transition, the project
     index list, and the case-study panel are all built from this array.

     FIELDS
       id           unique slug, no spaces — used internally
       number       display number, e.g. "01"
       title        project name
       role         YOUR role — do not leave invented, edit this per project
       category     one of: STRUCTURE / INTERIOR / FACILITY / ENVIRONMENT / DETAIL
                    (or your own — it's just a label)
       year         e.g. "2026"
       description  1–3 sentence summary
       cover        path to the main/cover image, shown in previews
       images       array of image paths for the full gallery (cover is usually
                    images[0], but doesn't have to be)
       link         optional — external URL (Roblox game link, etc). Set to
                    null to hide the LINK row entirely.
       collaborators optional — string, e.g. "Built with @otherbuilder". null to hide.
       notes        optional — a short italic note under the description. null to hide.
       featured     true = also appears as a hotspot node on the homepage blueprint
                    (keep this to 5 or fewer so the blueprint stays uncluttered)
       node         only needed if featured: true — {x, y} position matching an
                    existing <g class="bp-node"> in index.html
     ============================================================================ */

  const PROJECTS = [

    // =============================
    // PROJECT 01
    // =============================
    {
      id: 'structure', number: '01', title: 'Load-Bearing Study',
      role: '[ROLE — EDIT ME]', category: 'STRUCTURE', year: '[YEAR]',
      description: 'A residential shell built to test how far a repeated column rhythm can carry a facade before it reads as decoration instead of structure.',
      cover: 'images/p01-1.jpg',
      images: ['images/p01-1.jpg','images/p01-2.jpg','images/p01-3.jpg','images/p01-4.jpg','images/p01-5.jpg'],
      link: null, collaborators: null, notes: null,
      featured: true
    },

    // =============================
    // PROJECT 02
    // =============================
    {
      id: 'interior', number: '02', title: 'Occupied Rooms',
      role: '[ROLE — EDIT ME]', category: 'INTERIOR', year: '[YEAR]',
      description: 'Interior lighting studies focused on the moment a space stops feeling like a set piece and starts feeling inhabited.',
      cover: 'images/p02-1.jpg',
      images: ['images/p02-1.jpg','images/p02-2.jpg','images/p02-3.jpg','images/p02-4.jpg','images/p02-5.jpg'],
      link: null, collaborators: null, notes: null,
      featured: true
    },

    // =============================
    // PROJECT 03
    // =============================
    {
      id: 'facility', number: '03', title: 'Working Ground',
      role: '[ROLE — EDIT ME]', category: 'FACILITY', year: '[YEAR]',
      description: 'An industrial facility block — circulation and signage carrying most of the design weight instead of ornament.',
      cover: 'images/p03-1.jpg',
      images: ['images/p03-1.jpg','images/p03-2.jpg','images/p03-3.jpg','images/p03-4.jpg','images/p03-5.jpg'],
      link: null, collaborators: null, notes: null,
      featured: true
    },

    // =============================
    // PROJECT 04
    // =============================
    {
      id: 'environment', number: '04', title: 'Terrain Pass',
      role: '[ROLE — EDIT ME]', category: 'ENVIRONMENT', year: '[YEAR]',
      description: 'Landscape and atmosphere work built around a single weather condition, to see how much mood a terrain can hold on its own.',
      cover: 'images/p04-1.jpg',
      images: ['images/p04-1.jpg','images/p04-2.jpg','images/p04-3.jpg','images/p04-4.jpg','images/p04-5.jpg'],
      link: null, collaborators: null, notes: null,
      featured: true
    },

    // =============================
    // PROJECT 05
    // =============================
    {
      id: 'detail', number: '05', title: 'Close Reading',
      role: '[ROLE — EDIT ME]', category: 'DETAIL', year: '[YEAR]',
      description: 'Detail crops from earlier builds — trim, hardware, wear — collected as a study in what makes a surface believable up close.',
      cover: 'images/p05-1.jpg',
      images: ['images/p05-1.jpg','images/p05-2.jpg','images/p05-3.jpg','images/p05-4.jpg','images/p05-5.jpg'],
      link: null, collaborators: null, notes: null,
      featured: true
    },

    // =============================
    // PROJECT 06 — not on the blueprint, index-only. Duplicate this pattern
    // for anything you don't want cluttering the homepage.
    // =============================
    {
      id: 'project-06', number: '06', title: '[PROJECT TITLE]',
      role: '[ROLE — EDIT ME]', category: 'STRUCTURE', year: '[YEAR]',
      description: '[Short description of the project goes here.]',
      cover: 'images/p06-1.jpg',
      images: ['images/p06-1.jpg','images/p06-2.jpg','images/p06-3.jpg','images/p06-4.jpg','images/p06-5.jpg'],
      link: null, collaborators: null, notes: null,
      featured: false
    },

    // =============================
    // PROJECT 07
    // =============================
    {
      id: 'project-07', number: '07', title: '[PROJECT TITLE]',
      role: '[ROLE — EDIT ME]', category: 'INTERIOR', year: '[YEAR]',
      description: '[Short description of the project goes here.]',
      cover: 'images/p07-1.jpg',
      images: ['images/p07-1.jpg','images/p07-2.jpg','images/p07-3.jpg','images/p07-4.jpg','images/p07-5.jpg'],
      link: null, collaborators: null, notes: null,
      featured: false
    },

    // =============================
    // PROJECT 08
    // =============================
    {
      id: 'project-08', number: '08', title: '[PROJECT TITLE]',
      role: '[ROLE — EDIT ME]', category: 'FACILITY', year: '[YEAR]',
      description: '[Short description of the project goes here.]',
      cover: 'images/p08-1.jpg',
      images: ['images/p08-1.jpg','images/p08-2.jpg','images/p08-3.jpg','images/p08-4.jpg','images/p08-5.jpg'],
      link: null, collaborators: null, notes: null,
      featured: false
    },

    // =============================
    // PROJECT 09
    // =============================
    {
      id: 'project-09', number: '09', title: '[PROJECT TITLE]',
      role: '[ROLE — EDIT ME]', category: 'ENVIRONMENT', year: '[YEAR]',
      description: '[Short description of the project goes here.]',
      cover: 'images/p09-1.jpg',
      images: ['images/p09-1.jpg','images/p09-2.jpg','images/p09-3.jpg','images/p09-4.jpg','images/p09-5.jpg'],
      link: null, collaborators: null, notes: null,
      featured: false
    },

    // =============================
    // PROJECT 10
    // =============================
    {
      id: 'project-10', number: '10', title: '[PROJECT TITLE]',
      role: '[ROLE — EDIT ME]', category: 'DETAIL', year: '[YEAR]',
      description: '[Short description of the project goes here.]',
      cover: 'images/p10-1.jpg',
      images: ['images/p10-1.jpg','images/p10-2.jpg','images/p10-3.jpg','images/p10-4.jpg','images/p10-5.jpg'],
      link: null, collaborators: null, notes: null,
      featured: false
    }

    // To add PROJECT 11: copy the block above (including the comma before it),
    // paste it here, bump the numbers, and swap in your images. That's it —
    // it will appear in the project index automatically.
  ];

  const PROJECTS_BY_ID = Object.fromEntries(PROJECTS.map(p => [p.id, p]));

  /* ============================================================================
     SNAPSHOT DATA
     ------------------------------------------------------------------------
     Quick visual moments — not full case studies. To add one, copy a line
     and edit the src/caption. The grid and the viewer are both built from
     this array automatically.
     ============================================================================ */

  const SNAPSHOTS = [
    { src: 'images/snap-1.jpg',  caption: 'SNAPSHOT 001' },
    { src: 'images/snap-2.jpg',  caption: 'SNAPSHOT 002' },
    { src: 'images/snap-3.jpg',  caption: 'SNAPSHOT 003' },
    { src: 'images/snap-4.jpg',  caption: 'SNAPSHOT 004' },
    { src: 'images/snap-5.jpg',  caption: 'SNAPSHOT 005' },
    { src: 'images/snap-6.jpg',  caption: 'SNAPSHOT 006' },
    { src: 'images/snap-7.jpg',  caption: 'SNAPSHOT 007' },
    { src: 'images/snap-8.jpg',  caption: 'SNAPSHOT 008' },
    { src: 'images/snap-9.jpg',  caption: 'SNAPSHOT 009' },
    { src: 'images/snap-10.jpg', caption: 'SNAPSHOT 010' },
    { src: 'images/snap-11.jpg', caption: 'SNAPSHOT 011' },
    { src: 'images/snap-12.jpg', caption: 'SNAPSHOT 012' },
    { src: 'images/snap-13.jpg', caption: 'SNAPSHOT 013' },
    { src: 'images/snap-14.jpg', caption: 'SNAPSHOT 014' },
    { src: 'images/snap-15.jpg', caption: 'SNAPSHOT 015' },
    { src: 'images/snap-16.jpg', caption: 'SNAPSHOT 016' },
    { src: 'images/snap-17.jpg', caption: 'SNAPSHOT 017' },
    { src: 'images/snap-18.jpg', caption: 'SNAPSHOT 018' },
    { src: 'images/snap-19.jpg', caption: 'SNAPSHOT 019' },
    { src: 'images/snap-20.jpg', caption: 'SNAPSHOT 020' },
    { src: 'images/snap-21.jpg', caption: 'SNAPSHOT 021' },
    { src: 'images/snap-22.jpg', caption: 'SNAPSHOT 022' },
    { src: 'images/snap-23.jpg', caption: 'SNAPSHOT 023' },
    { src: 'images/snap-24.jpg', caption: 'SNAPSHOT 024' }
    // add more lines here — the grid has no fixed limit
  ];

  /* ============================================================================
     INTRO SEQUENCE
     ============================================================================ */
  const intro = document.getElementById('intro');
  const introBar = document.getElementById('introBar');
  const introSkip = document.getElementById('introSkip');
  const INTRO_MS = prefersReduced ? 400 : 3200;

  function endIntro(){
    intro.classList.add('is-hidden');
    document.body.style.overflow = '';
    setTimeout(() => { intro.style.display = 'none'; }, 950);
  }

  document.body.style.overflow = 'hidden';
  introBar.style.transitionDuration = INTRO_MS + 'ms';
  requestAnimationFrame(() => { introBar.style.width = '100%'; });
  const introTimer = setTimeout(endIntro, INTRO_MS);
  introSkip.addEventListener('click', () => { clearTimeout(introTimer); endIntro(); });

  /* ============================================================================
     CUSTOM CURSOR
     ============================================================================ */
  const cursor = document.getElementById('cursor');
  const cursorLabel = document.getElementById('cursorLabel');

  if (!isTouch) {
    document.body.classList.add('has-cursor');
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let cx = mx, cy = my;

    window.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });

    function tickCursor(){
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(tickCursor);
    }
    tickCursor();

    function setCursorState(label){
      if (label) {
        cursor.classList.add('is-active');
        cursorLabel.textContent = label;
      } else {
        cursor.classList.remove('is-active');
        cursorLabel.textContent = '';
      }
    }

    document.addEventListener('mouseover', (e) => {
      const t = e.target.closest('[data-cursor]');
      if (t) { setCursorState(t.getAttribute('data-cursor')); return; }
      if (e.target.closest('.bp-node')) { setCursorState('EXPLORE'); return; }
      if (e.target.closest('.project-row')) { setCursorState('OPEN'); return; }
      if (e.target.closest('.snapshot-tile')) { setCursorState('VIEW'); return; }
      if (e.target.closest('.case-gallery img')) { setCursorState('VIEW'); return; }
      if (e.target.closest('a, button')) { setCursorState('OPEN'); return; }
      setCursorState(null);
    });
  }

  /* ============================================================================
     NAV
     ============================================================================ */
  const navToggle = document.getElementById('navToggle');
  const navIndex = document.getElementById('navIndex');
  navToggle.addEventListener('click', () => {
    const open = navIndex.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navIndex.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navIndex.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }));

  // easter egg: click the ANDUTZS nav mark 3 times
  let markClicks = 0, markTimer = null;
  document.querySelector('.nav-mark').addEventListener('click', (e) => {
    e.preventDefault();
    markClicks++;
    clearTimeout(markTimer);
    markTimer = setTimeout(() => { markClicks = 0; }, 1200);
    if (markClicks >= 3) {
      markClicks = 0;
      showUnlock('SIGNAL RECEIVED // THANKS FOR LOOKING CLOSELY');
    }
  });

  /* ============================================================================
     HERO PARALLAX + BLUEPRINT NODES (featured projects only)
     ============================================================================ */
  const heroStage = document.getElementById('heroStage');
  const bpFar = document.querySelector('.bp-far');
  const bpMid = document.querySelector('.bp-mid');
  const bpFore = document.querySelector('.bp-fore');
  const preview = document.getElementById('heroPreview');
  const previewImg = document.getElementById('heroPreviewImg');
  const previewText = document.getElementById('heroPreviewText');

  if (!isTouch && !prefersReduced) {
    let px = 0, py = 0, tpx = 0, tpy = 0;
    heroStage.addEventListener('mousemove', (e) => {
      const r = heroStage.getBoundingClientRect();
      tpx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      tpy = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    function tickParallax(){
      px += (tpx - px) * 0.06;
      py += (tpy - py) * 0.06;
      if (bpFar)  bpFar.style.transform  = `translate3d(${px * 6}px, ${py * 6}px, 0)`;
      if (bpMid)  bpMid.style.transform  = `translate3d(${px * 14}px, ${py * 14}px, 0)`;
      if (bpFore) bpFore.style.transform = `translate3d(${px * -10}px, ${py * -10}px, 0)`;
      requestAnimationFrame(tickParallax);
    }
    tickParallax();
  }

  document.querySelectorAll('.bp-node').forEach(node => {
    const id = node.getAttribute('data-node');
    const data = PROJECTS_BY_ID[id];
    if (!data) return;

    function showPreview(e){
      preview.classList.add('is-visible');
      previewImg.style.backgroundImage = `url(${data.cover})`;
      previewText.textContent = `${data.number} / ${data.title.toUpperCase()}`;
      movePreview(e);
    }
    function movePreview(e){
      const evt = e.touches ? e.touches[0] : e;
      const x = Math.min(window.innerWidth - 240, evt.clientX + 24);
      const y = Math.min(window.innerHeight - 180, evt.clientY + 24);
      preview.style.left = x + 'px';
      preview.style.top = y + 'px';
    }
    function hidePreview(){ preview.classList.remove('is-visible'); }

    node.addEventListener('mouseenter', showPreview);
    node.addEventListener('mousemove', movePreview);
    node.addEventListener('mouseleave', hidePreview);
    node.addEventListener('focus', showPreview);
    node.addEventListener('blur', hidePreview);

    node.addEventListener('click', () => openProjectFromPoint(id, screenPointForNode(node)));
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProjectFromPoint(id, screenPointForNode(node)); }
    });
  });

  function screenPointForNode(nodeEl){
    const circle = nodeEl.querySelector('.node-halo');
    const svg = document.getElementById('blueprint');
    const pt = svg.createSVGPoint();
    const bbox = circle.getBBox();
    pt.x = bbox.x + bbox.width / 2;
    pt.y = bbox.y + bbox.height / 2;
    return pt.matrixTransform(svg.getScreenCTM());
  }

  /* ============================================================================
     DOOR TRANSITION — expands from a screen point into a full-bleed image,
     then opens the project case-study panel underneath it.
     ============================================================================ */
  const door = document.getElementById('door');
  const doorPanel = document.getElementById('doorPanel');

  function openProjectFromPoint(id, screenPt){
    const data = PROJECTS_BY_ID[id];
    if (!data) return;

    if (prefersReduced) { openCasePanel(id); return; }

    doorPanel.style.backgroundImage = `url(${data.cover})`;
    doorPanel.style.left = screenPt.x + 'px';
    doorPanel.style.top = screenPt.y + 'px';
    doorPanel.style.width = '10px';
    doorPanel.style.height = '10px';
    doorPanel.style.transform = 'translate(-50%,-50%)';
    doorPanel.style.transition = 'none';
    doorPanel.style.opacity = '1';
    door.classList.add('is-animating');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        doorPanel.style.transition = `width .7s var(--ease), height .7s var(--ease), left .7s var(--ease), top .7s var(--ease)`;
        doorPanel.style.left = '50%';
        doorPanel.style.top = '50%';
        doorPanel.style.width = '100vw';
        doorPanel.style.height = '100vh';
      });
    });

    setTimeout(() => { openCasePanel(id); }, 680);

    setTimeout(() => {
      doorPanel.style.transition = 'opacity .4s var(--ease)';
      doorPanel.style.opacity = '0';
    }, 780);

    setTimeout(() => {
      door.classList.remove('is-animating');
      doorPanel.style.width = '10px';
      doorPanel.style.height = '10px';
    }, 1250);
  }

  /* ============================================================================
     PUZZLE MARKERS
     ============================================================================ */
  const found = new Set();
  const unlockToast = document.getElementById('unlockToast');
  let toastTimer = null;

  function showUnlock(msg){
    unlockToast.textContent = msg;
    unlockToast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => unlockToast.classList.remove('is-shown'), 4200);
  }

  document.querySelectorAll('.marker').forEach(m => {
    function trigger(){
      const id = m.getAttribute('data-marker');
      if (found.has(id)) return;
      found.add(id);
      m.classList.add('is-found');
      if (found.size < 3) {
        showUnlock(`ARCHIVE MARKER ${found.size} / 3 FOUND`);
      } else {
        showUnlock('ARCHIVE NODE // UNLOCKED');
        revealSecret();
      }
    }
    m.addEventListener('click', trigger);
    m.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); } });
  });

  function revealSecret(){
    if (document.getElementById('secretNote')) return;
    const note = document.createElement('div');
    note.id = 'secretNote';
    note.className = 'access-links';
    note.style.marginTop = '18px';
    note.innerHTML = '<span style="font-family:var(--font-mono);font-size:11px;letter-spacing:.15em;color:var(--accent);">ARCHIVE NOTE — you looked closer than most people do. that\'s most of the job.</span>';
    document.querySelector('.access').appendChild(note);
  }

  /* ============================================================================
     PROJECT INDEX (renders the full PROJECTS list)
     ============================================================================ */
  const projectIndexEl = document.getElementById('projectIndex');
  const rowPreview = document.createElement('div');
  rowPreview.className = 'row-preview';
  rowPreview.innerHTML = '<div class="row-preview-img"></div>';
  document.body.appendChild(rowPreview);
  const rowPreviewImg = rowPreview.querySelector('.row-preview-img');

  PROJECTS.forEach(p => {
    const row = document.createElement('div');
    row.className = 'project-row';
    row.setAttribute('tabindex', '0');
    row.setAttribute('role', 'button');
    row.setAttribute('aria-label', `Open project ${p.number}: ${p.title}`);
    row.innerHTML = `
      <span class="row-num">${p.number}</span>
      <span class="row-cat">${p.category}</span>
      <span class="row-title">${p.title}</span>
      <span class="row-year">${p.year}</span>
    `;
    row.addEventListener('mouseenter', () => {
      rowPreviewImg.style.backgroundImage = `url(${p.cover})`;
      rowPreview.classList.add('is-visible');
    });
    row.addEventListener('mousemove', (e) => {
      rowPreview.style.left = Math.min(window.innerWidth - 240, e.clientX + 24) + 'px';
      rowPreview.style.top = Math.min(window.innerHeight - 180, e.clientY + 24) + 'px';
    });
    row.addEventListener('mouseleave', () => rowPreview.classList.remove('is-visible'));
    row.addEventListener('click', () => openCasePanel(p.id));
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCasePanel(p.id); }
    });
    projectIndexEl.appendChild(row);
  });

  /* ============================================================================
     PROJECT CASE STUDY PANEL
     ============================================================================ */
  const casePanel = document.getElementById('casePanel');
  const caseClose = document.getElementById('caseClose');
  const caseEyebrow = document.getElementById('caseEyebrow');
  const caseTitle = document.getElementById('caseTitle');
  const caseRole = document.getElementById('caseRole');
  const caseCategory = document.getElementById('caseCategory');
  const caseYear = document.getElementById('caseYear');
  const caseLinkWrap = document.getElementById('caseLinkWrap');
  const caseLink = document.getElementById('caseLink');
  const caseDesc = document.getElementById('caseDesc');
  const caseNotes = document.getElementById('caseNotes');
  const caseCollab = document.getElementById('caseCollab');
  const caseGallery = document.getElementById('caseGallery');
  const caseCount = document.getElementById('caseCount');
  const casePrev = document.getElementById('casePrev');
  const caseNext = document.getElementById('caseNext');

  function openCasePanel(id){
    const p = PROJECTS_BY_ID[id];
    if (!p) return;

    caseEyebrow.textContent = `PROJECT ${p.number}`;
    caseTitle.textContent = p.title;
    caseRole.textContent = p.role;
    caseCategory.textContent = p.category;
    caseYear.textContent = p.year;

    if (p.link) {
      caseLink.href = p.link;
      caseLinkWrap.classList.add('is-shown');
    } else {
      caseLinkWrap.classList.remove('is-shown');
    }

    caseDesc.textContent = p.description;
    caseNotes.textContent = p.notes || '';
    caseCollab.textContent = p.collaborators || '';

    caseGallery.innerHTML = '';
    p.images.forEach((src, i) => {
      const fig = document.createElement('figure');
      const img = document.createElement('img');
      img.src = src;
      img.alt = `${p.title} — image ${i + 1}`;
      img.loading = 'lazy';
      img.addEventListener('click', () => openViewer(p.images.map(s => ({ src: s })), i, p.title));
      fig.appendChild(img);
      caseGallery.appendChild(fig);
    });

    const idx = PROJECTS.findIndex(pp => pp.id === id);
    caseCount.textContent = `${p.number} / ${String(PROJECTS.length).padStart(2, '0')}`;
    casePanel.dataset.index = idx;

    casePanel.classList.add('is-open');
    casePanel.setAttribute('aria-hidden', 'false');
    casePanel.querySelector('.case-scroll').scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }

  function closeCasePanel(){
    casePanel.classList.remove('is-open');
    casePanel.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  caseClose.addEventListener('click', closeCasePanel);
  casePrev.addEventListener('click', () => {
    let idx = Number(casePanel.dataset.index || 0);
    idx = (idx - 1 + PROJECTS.length) % PROJECTS.length;
    openCasePanel(PROJECTS[idx].id);
  });
  caseNext.addEventListener('click', () => {
    let idx = Number(casePanel.dataset.index || 0);
    idx = (idx + 1) % PROJECTS.length;
    openCasePanel(PROJECTS[idx].id);
  });
  document.addEventListener('keydown', (e) => {
    if (!casePanel.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeCasePanel();
  });

  /* ============================================================================
     SNAPSHOTS GRID (renders the full SNAPSHOTS array)
     ============================================================================ */
  const snapshotGridEl = document.getElementById('snapshotGrid');
  SNAPSHOTS.forEach((s, i) => {
    const tile = document.createElement('div');
    tile.className = 'snapshot-tile';
    tile.setAttribute('tabindex', '0');
    tile.setAttribute('role', 'button');
    tile.setAttribute('aria-label', `View ${s.caption}`);
    tile.innerHTML = `<span class="snapshot-num">${String(i + 1).padStart(2, '0')}</span><img src="${s.src}" alt="${s.caption}" loading="lazy">`;
    tile.addEventListener('click', () => openViewer(SNAPSHOTS, i, 'SNAPSHOT'));
    tile.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openViewer(SNAPSHOTS, i, 'SNAPSHOT'); } });
    snapshotGridEl.appendChild(tile);
  });

  /* ============================================================================
     CONSTRUCTION SEQUENCE (scroll-driven)
     ============================================================================ */
  const constructionSection = document.querySelector('.construction');
  const stages = ['reference','blockout','structure','detail','atmosphere','polish'];
  const caption = document.getElementById('constructionCaption');

  function updateConstruction(){
    const rect = constructionSection.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    if (total <= 0) return;
    const progress = Math.min(1, Math.max(0, -rect.top / total));
    const stageIndex = Math.min(stages.length - 1, Math.floor(progress * stages.length));
    stages.forEach((name, i) => {
      const el = document.getElementById('stage-' + name);
      if (!el) return;
      el.classList.toggle('is-on', i <= stageIndex);
    });
    caption.textContent = stages[stageIndex].toUpperCase();
  }
  window.addEventListener('scroll', () => requestAnimationFrame(updateConstruction), { passive: true });
  updateConstruction();

  /* ============================================================================
     REVEAL ON SCROLL (light touch — headings/copy blocks only)
     ============================================================================ */
  const revealTargets = document.querySelectorAll('.section-title, .doc-text, .doc-facts, .capability-index, .access-title');
  revealTargets.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.2 });
  revealTargets.forEach(el => io.observe(el));

  /* ============================================================================
     IMAGE VIEWER — generic full-screen browser.
     openViewer(collection, index, labelPrefix)
       collection: array of { src, markers?: [{x,y,label}] }
       labelPrefix: string shown before the "N / total" count, e.g. a project
                    title or "SNAPSHOT"
     ============================================================================ */
  const viewer = document.getElementById('viewer');
  const viewerImg = document.getElementById('viewerImg');
  const viewerCount = document.getElementById('viewerCount');
  const viewerMarkers = document.getElementById('viewerMarkers');
  const viewerClose = document.getElementById('viewerClose');
  const viewerPrev = document.getElementById('viewerPrev');
  const viewerNext = document.getElementById('viewerNext');

  let currentCollection = null, currentIndex = 0, currentLabel = '';

  function openViewer(collection, index, labelPrefix){
    currentCollection = collection;
    currentIndex = index;
    currentLabel = labelPrefix;
    viewer.classList.add('is-open');
    viewer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    renderViewer();
  }

  function closeViewer(){
    viewer.classList.remove('is-open');
    viewer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = casePanel.classList.contains('is-open') ? 'hidden' : '';
  }

  function renderViewer(){
    if (!currentCollection) return;
    const item = currentCollection[currentIndex];
    viewerImg.classList.remove('is-shown');
    const swap = () => {
      viewerImg.src = item.src;
      viewerImg.alt = item.caption || `${currentLabel} — image ${currentIndex + 1}`;
      viewerCount.textContent = `${currentLabel ? currentLabel + ' — ' : ''}${String(currentIndex + 1).padStart(2,'0')} / ${String(currentCollection.length).padStart(2,'0')}`;
      viewerMarkers.innerHTML = '';
      (item.markers || []).forEach(mk => {
        const dot = document.createElement('div');
        dot.className = 'viewer-marker';
        dot.style.left = mk.x + '%';
        dot.style.top = mk.y + '%';
        dot.innerHTML = `<span class="vm-label">${mk.label}</span>`;
        viewerMarkers.appendChild(dot);
      });
      requestAnimationFrame(() => viewerImg.classList.add('is-shown'));
    };
    setTimeout(swap, 120);
  }

  viewerClose.addEventListener('click', closeViewer);
  viewer.addEventListener('click', (e) => { if (e.target === viewer) closeViewer(); });
  viewerPrev.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + currentCollection.length) % currentCollection.length;
    renderViewer();
  });
  viewerNext.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % currentCollection.length;
    renderViewer();
  });
  document.addEventListener('keydown', (e) => {
    if (!viewer.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeViewer();
    if (e.key === 'ArrowLeft') viewerPrev.click();
    if (e.key === 'ArrowRight') viewerNext.click();
  });

})();