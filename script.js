(() => {
  'use strict';

  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============================================================
     PROJECT DATA
     ============================================================ */
  const PROJECTS = {
    structure: {
      title: 'Load-Bearing Study',
      code: '01',
      images: [
        { src: 'images/project-01-main.jpg', markers: [
          { x: 30, y: 45, label: 'STRUCTURE' },
          { x: 68, y: 30, label: 'LIGHTING' } ] },
        { src: 'images/project-01-02.jpg', markers: [
          { x: 50, y: 60, label: 'DETAIL' } ] },
        { src: 'images/project-01-03.jpg', markers: [
          { x: 40, y: 40, label: 'COMPOSITION' } ] }
      ],
      preview: 'A residential shell testing a repeated column rhythm.'
    },
    interior: {
      title: 'Occupied Rooms',
      code: '02',
      images: [
        { src: 'images/project-02-main.jpg', markers: [{ x: 55, y: 50, label: 'LIGHTING' }] },
        { src: 'images/project-02-02.jpg', markers: [{ x: 35, y: 35, label: 'DETAIL' }] }
      ],
      preview: 'Interior lighting studies — when a set becomes a room.'
    },
    facility: {
      title: 'Working Ground',
      code: '03',
      images: [
        { src: 'images/project-03-main.jpg', markers: [{ x: 60, y: 55, label: 'STRUCTURE' }] },
        { src: 'images/project-03-02.jpg', markers: [{ x: 45, y: 40, label: 'COMPOSITION' }] }
      ],
      preview: 'An industrial block carried by circulation and signage.'
    },
    environment: {
      title: 'Terrain Pass',
      code: '04',
      images: [
        { src: 'images/project-04-main.jpg', markers: [{ x: 50, y: 65, label: 'LIGHTING' }] },
        { src: 'images/project-04-02.jpg', markers: [{ x: 30, y: 30, label: 'DETAIL' }] }
      ],
      preview: 'Landscape work built around a single weather condition.'
    },
    detail: {
      title: 'Close Reading',
      code: '05',
      images: [
        { src: 'images/project-05-main.jpg', markers: [{ x: 50, y: 50, label: 'DETAIL' }] }
      ],
      preview: 'Trim, hardware, wear — a study in believable surfaces.'
    }
  };

  /* ============================================================
     INTRO SEQUENCE
     ============================================================ */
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

  /* ============================================================
     CUSTOM CURSOR
     ============================================================ */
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
      if (e.target.closest('.project-view-btn, .project-media')) { setCursorState('VIEW'); return; }
      if (e.target.closest('a, button')) { setCursorState('OPEN'); return; }
      setCursorState(null);
    });
  }

  /* ============================================================
     NAV
     ============================================================ */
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

  /* ============================================================
     HERO PARALLAX + BLUEPRINT NODES
     ============================================================ */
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
    const data = PROJECTS[id];
    if (!data) return;

    function showPreview(e){
      preview.classList.add('is-visible');
      previewImg.style.backgroundImage = `url(${data.images[0].src})`;
      previewText.textContent = `${data.code} / ${data.title.toUpperCase()}`;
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

    node.addEventListener('click', () => openProjectFromNode(id, node));
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProjectFromNode(id, node); }
    });
  });

  /* ============================================================
     DOOR TRANSITION — blueprint node -> project section
     ============================================================ */
  const door = document.getElementById('door');
  const doorPanel = document.getElementById('doorPanel');

  function openProjectFromNode(id, nodeEl){
    const data = PROJECTS[id];
    const target = document.getElementById('project-' + id);
    if (!data || !target) return;

    // find the node's screen position from its circle
    const circle = nodeEl.querySelector('.node-halo');
    const svg = document.getElementById('blueprint');
    const pt = svg.createSVGPoint();
    const bbox = circle.getBBox();
    pt.x = bbox.x + bbox.width / 2;
    pt.y = bbox.y + bbox.height / 2;
    const screenPt = pt.matrixTransform(svg.getScreenCTM());

    doorPanel.style.backgroundImage = `url(${data.images[0].src})`;
    doorPanel.style.left = screenPt.x + 'px';
    doorPanel.style.top = screenPt.y + 'px';
    doorPanel.style.width = '10px';
    doorPanel.style.height = '10px';
    doorPanel.style.transform = 'translate(-50%,-50%) scale(1)';
    doorPanel.style.transition = 'none';
    door.classList.add('is-animating');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        doorPanel.style.transition = `width .7s var(--ease), height .7s var(--ease), left .7s var(--ease), top .7s var(--ease), opacity .7s var(--ease)`;
        doorPanel.style.left = '50%';
        doorPanel.style.top = '50%';
        doorPanel.style.width = '100vw';
        doorPanel.style.height = '100vh';
      });
    });

    setTimeout(() => {
      target.scrollIntoView({ behavior: 'auto', block: 'center' });
      target.classList.add('is-entered');
    }, 680);

    setTimeout(() => {
      doorPanel.style.transition = 'opacity .5s var(--ease)';
      doorPanel.style.opacity = '0';
    }, 760);

    setTimeout(() => {
      door.classList.remove('is-animating');
      doorPanel.style.opacity = '';
      doorPanel.style.width = '10px';
      doorPanel.style.height = '10px';
    }, 1300);
  }

  /* ============================================================
     PUZZLE MARKERS
     ============================================================ */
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

  /* ============================================================
     CONSTRUCTION SEQUENCE (scroll-driven)
     ============================================================ */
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

  /* ============================================================
     REVEAL ON SCROLL (light touch — headings/copy blocks only)
     ============================================================ */
  const revealTargets = document.querySelectorAll('.section-title, .doc-text, .doc-facts, .capability-index, .access-title');
  revealTargets.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.2 });
  revealTargets.forEach(el => io.observe(el));

  /* ============================================================
     IMAGE VIEWER
     ============================================================ */
  const viewer = document.getElementById('viewer');
  const viewerImg = document.getElementById('viewerImg');
  const viewerCount = document.getElementById('viewerCount');
  const viewerMarkers = document.getElementById('viewerMarkers');
  const viewerClose = document.getElementById('viewerClose');
  const viewerPrev = document.getElementById('viewerPrev');
  const viewerNext = document.getElementById('viewerNext');

  let currentProject = null, currentIndex = 0;

  function openViewer(projectId, index = 0){
    currentProject = projectId;
    currentIndex = index;
    viewer.classList.add('is-open');
    viewer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    renderViewer();
  }

  function closeViewer(){
    viewer.classList.remove('is-open');
    viewer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderViewer(){
    const data = PROJECTS[currentProject];
    if (!data) return;
    const item = data.images[currentIndex];
    viewerImg.classList.remove('is-shown');
    const swap = () => {
      viewerImg.src = item.src;
      viewerImg.alt = `${data.title} — image ${currentIndex + 1}`;
      viewerCount.textContent = `${String(currentIndex + 1).padStart(2,'0')} / ${String(data.images.length).padStart(2,'0')}`;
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

  document.querySelectorAll('[data-open-viewer]').forEach(btn => {
    btn.addEventListener('click', () => openViewer(btn.getAttribute('data-project'), 0));
  });
  document.querySelectorAll('.project-img').forEach(img => {
    img.addEventListener('click', () => {
      const project = img.closest('.project').getAttribute('data-project');
      openViewer(project, 0);
    });
  });

  viewerClose.addEventListener('click', closeViewer);
  viewer.addEventListener('click', (e) => { if (e.target === viewer) closeViewer(); });
  viewerPrev.addEventListener('click', () => {
    const data = PROJECTS[currentProject];
    currentIndex = (currentIndex - 1 + data.images.length) % data.images.length;
    renderViewer();
  });
  viewerNext.addEventListener('click', () => {
    const data = PROJECTS[currentProject];
    currentIndex = (currentIndex + 1) % data.images.length;
    renderViewer();
  });
  document.addEventListener('keydown', (e) => {
    if (!viewer.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeViewer();
    if (e.key === 'ArrowLeft') viewerPrev.click();
    if (e.key === 'ArrowRight') viewerNext.click();
  });

})();