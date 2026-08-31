/* ==========================================================================
   ANDUTZS — INTERACTIVE ARCHIVE SCRIPT
   Plain JS, no dependencies. Organized in labeled sections.
   ========================================================================== */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  var root = document.documentElement;
  root.classList.add("js-ready");
  if (reducedMotion) root.classList.add("reduced-motion");
  if (isTouch) root.classList.add("has-touch");

  /* ======================================================================
     DATA — PROJECTS
     ----------------------------------------------------------------------
     HOW TO ADD A PROJECT: copy an object, change "id"/"index" to the next
     number, edit the text fields, point the image paths at files you add
     to /images. The site rebuilds the list and project pages automatically.

     HOW TO ADD MORE IMAGES TO A PROJECT: add more strings to "details".
     ====================================================================== */
  var PROJECTS = [
    {
      id: "01", index: "01", indexLabel: "FACILITY",
      name: "PROJECT NAME", category: "ENVIRONMENT / ARCHITECTURE",
      role: "BUILDER", tools: "ROBLOX STUDIO", type: "FACILITY", status: "IN PROGRESS",
      summary: "Add a short description of this project here.",
      description: "Add a longer overview of this project here — what the space is, what problem it solves, what you were going for.",
      images: {
        main: "images/project-01-main.jpg",
        details: ["images/project-01-detail-01.jpg", "images/project-01-detail-02.jpg", "images/project-01-detail-03.jpg"],
        process: "images/project-01-process.jpg",
        final: "images/project-01-final.jpg"
      }
    },
    {
      id: "02", index: "02", indexLabel: "INTERIOR",
      name: "PROJECT NAME", category: "INTERIOR / DETAILING",
      role: "BUILDER", tools: "ROBLOX STUDIO", type: "INTERIOR", status: "COMPLETED",
      summary: "Add a short description of this project here.",
      description: "Add a longer overview of this project here — what the space is, what problem it solves, what you were going for.",
      images: {
        main: "images/project-02-main.jpg",
        details: ["images/project-02-detail-01.jpg", "images/project-02-detail-02.jpg", "images/project-02-detail-03.jpg"],
        process: "images/project-02-process.jpg",
        final: "images/project-02-final.jpg"
      }
    },
    {
      id: "03", index: "03", indexLabel: "ENVIRONMENT",
      name: "PROJECT NAME", category: "ENVIRONMENT / WORLD BUILDING",
      role: "BUILDER", tools: "ROBLOX STUDIO", type: "ENVIRONMENT", status: "IN PROGRESS",
      summary: "Add a short description of this project here.",
      description: "Add a longer overview of this project here — what the space is, what problem it solves, what you were going for.",
      images: {
        main: "images/project-03-main.jpg",
        details: ["images/project-03-detail-01.jpg", "images/project-03-detail-02.jpg", "images/project-03-detail-03.jpg"],
        process: "images/project-03-process.jpg",
        final: "images/project-03-final.jpg"
      }
    },
    {
      id: "04", index: "04", indexLabel: "LANDSCAPE",
      name: "PROJECT NAME", category: "LANDSCAPE / ATMOSPHERE",
      role: "BUILDER", tools: "ROBLOX STUDIO", type: "LANDSCAPE", status: "IN PROGRESS",
      summary: "Add a short description of this project here.",
      description: "Add a longer overview of this project here — what the space is, what problem it solves, what you were going for.",
      images: {
        main: "images/project-04-main.jpg",
        details: ["images/project-04-detail-01.jpg", "images/project-04-detail-02.jpg", "images/project-04-detail-03.jpg"],
        process: "images/project-04-process.jpg",
        final: "images/project-04-final.jpg"
      }
    }
  ];

  // decorative annotation labels cycled across a project's images — not claims, just captions
  var PV_TAGS = ["DETAIL STUDY", "STRUCTURE", "LIGHTING", "COMPOSITION"];

  /* ======================================================================
     DATA — TECHNICAL INDEX (capabilities)
     EDIT: add/remove disciplines here. "img" is optional — point it at a
     file in /images to show a diagram/photo when this item is hovered.
     ====================================================================== */
  var CAPABILITIES = [
    { name: "ENVIRONMENT", img: "images/index-environment.jpg" },
    { name: "ARCHITECTURE", img: "images/index-architecture.jpg" },
    { name: "FACILITY DESIGN", img: "images/index-facility.jpg" },
    { name: "INTERIOR DESIGN", img: "images/index-interior.jpg" },
    { name: "LANDSCAPE", img: "images/index-landscape.jpg" },
    { name: "DETAILING", img: "images/index-detailing.jpg" },
    { name: "LIGHTING", img: "images/index-lighting.jpg" },
    { name: "COMPOSITION", img: "images/index-composition.jpg" }
  ];

  /* ======================================================================
     DATA — CONSTRUCTION (process)
     ====================================================================== */
  var STEPS = [
    { name: "REFERENCE", text: "Study architecture, references, proportions and atmosphere before placing anything." },
    { name: "BLOCKOUT", text: "Establish scale, proportions and composition with rough geometry." },
    { name: "STRUCTURE", text: "Build the main architecture and the environment's supporting geometry." },
    { name: "DETAIL", text: "Add materials, props, small structures and believable imperfections." },
    { name: "ATMOSPHERE", text: "Lighting, composition and environmental storytelling tie the space together." },
    { name: "POLISH", text: "Final visual cleanup, optimization and presentation." }
  ];

  /* ======================================================================
     DATA — FIELD STUDIES (horizontal moment)
     EDIT: point these at reference / mood images.
     ====================================================================== */
  var STUDIES = [
    { img: "images/study-01.jpg", cap: "STUDY / MATERIAL" },
    { img: "images/study-02.jpg", cap: "STUDY / LIGHT" },
    { img: "images/study-03.jpg", cap: "STUDY / SCALE" },
    { img: "images/study-04.jpg", cap: "STUDY / STRUCTURE" },
    { img: "images/study-05.jpg", cap: "STUDY / ATMOSPHERE" }
  ];

  /* ======================================================================
     HELPERS
     ====================================================================== */
  function el(tag, className, html) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function lerp(a, b, n) { return a + (b - a) * n; }

  function buildMedia(src, alt, fallbackLabel) {
    var wrap = el("div", "media");
    wrap.setAttribute("data-fallback", fallbackLabel);
    var img = el("img");
    img.src = src; img.alt = alt; img.loading = "lazy"; img.decoding = "async";
    img.addEventListener("error", function () { wrap.classList.add("media--missing"); });
    wrap.appendChild(img);
    return wrap;
  }

  /* ======================================================================
     CINEMATIC INTRO
     ====================================================================== */
  var intro = document.getElementById("intro");
  var introSkip = document.getElementById("introSkip");
  var introTimers = [];
  var line1 = intro.querySelector('[data-stage="1"]');
  var line2 = intro.querySelector('[data-stage="2"]');
  var quote = intro.querySelector('[data-stage="3"]');

  function endIntro() {
    introTimers.forEach(clearTimeout);
    intro.classList.add("is-hidden");
    document.body.style.overflow = "";
    setTimeout(function () { intro.setAttribute("aria-hidden", "true"); intro.style.display = "none"; }, 1500);
  }

  function runIntro() {
    document.body.style.overflow = "hidden";
    if (reducedMotion) {
      line1.classList.add("is-on"); line2.classList.add("is-on"); quote.classList.add("is-on");
      intro.classList.add("is-grid");
      introTimers.push(setTimeout(endIntro, 1600));
      return;
    }
    introTimers.push(setTimeout(function () { line1.classList.add("is-on"); }, 200));
    introTimers.push(setTimeout(function () { line1.classList.add("is-off"); line2.classList.add("is-on"); }, 1500));
    introTimers.push(setTimeout(function () { line2.classList.add("is-off"); intro.classList.add("is-grid"); quote.classList.add("is-on"); }, 2600));
    introTimers.push(setTimeout(endIntro, 6200));
  }
  introSkip.addEventListener("click", endIntro);
  runIntro();

  /* ======================================================================
     NAV — scroll shading, mobile toggle, magnetic links
     ====================================================================== */
  var nav = document.getElementById("nav");
  var navToggle = document.getElementById("navToggle");

  window.addEventListener("scroll", function () {
    nav.style.background = window.scrollY > 40 ? "rgba(5,5,5,0.92)" : "linear-gradient(to bottom, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0) 100%)";
  }, { passive: true });

  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.querySelectorAll(".nav__index a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("is-open"); navToggle.setAttribute("aria-expanded", "false"); });
  });

  if (!isTouch && !reducedMotion) {
    document.querySelectorAll("[data-magnetic]").forEach(function (m) {
      m.addEventListener("mousemove", function (e) {
        var r = m.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.28;
        var y = (e.clientY - r.top - r.height / 2) * 0.28;
        m.style.transform = "translate(" + x + "px," + y + "px)";
      });
      m.addEventListener("mouseleave", function () { m.style.transform = ""; });
    });
  }

  /* ======================================================================
     SCROLL REVEAL
     ====================================================================== */
  if ("IntersectionObserver" in window && !reducedMotion) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealIO.unobserve(entry.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (elm) { revealIO.observe(elm); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (elm) { elm.classList.add("is-visible"); });
  }

  /* ======================================================================
     CUSTOM CURSOR
     ====================================================================== */
  var cursor = document.querySelector(".cursor");
  var cursorDot = document.querySelector(".cursor__dot");
  var cursorRing = document.querySelector(".cursor__ring");
  var cursorLabel = document.querySelector(".cursor__label");
  var mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2, ringX = mouseX, ringY = mouseY;

  if (!isTouch && !reducedMotion) {
    window.addEventListener("mousemove", function (e) {
      mouseX = e.clientX; mouseY = e.clientY;
      cursor.classList.add("is-active");
      cursorDot.style.transform = "translate(" + mouseX + "px," + mouseY + "px)";
    });
    (function cursorLoop() {
      ringX = lerp(ringX, mouseX, 0.18);
      ringY = lerp(ringY, mouseY, 0.18);
      cursorRing.style.transform = "translate(" + ringX + "px," + ringY + "px)";
      requestAnimationFrame(cursorLoop);
    })();

    document.querySelectorAll(".media").forEach(function (m) {
      m.addEventListener("mouseenter", function () { cursor.classList.add("is-view"); cursorLabel.textContent = "VIEW"; });
      m.addEventListener("mouseleave", function () { cursor.classList.remove("is-view"); });
    });
    document.addEventListener("mouseover", function (e) {
      var row = e.target.closest(".project-row");
      if (row) { cursor.classList.add("is-open"); cursorLabel.textContent = "OPEN"; }
    });
    document.addEventListener("mouseout", function (e) {
      var row = e.target.closest(".project-row");
      if (row) { cursor.classList.remove("is-open"); }
    });
  }

  /* ======================================================================
     HERO — mouse parallax layers + crosshair
     ====================================================================== */
  var hero = document.getElementById("hero");
  var heroGrid = document.getElementById("heroGrid");
  var heroWord = document.getElementById("heroWord");
  var heroCrosshair = document.getElementById("heroCrosshair");
  var heroAnnotations = document.querySelectorAll(".hero__annotation");

  if (!isTouch && !reducedMotion) {
    var hx = 0.5, hy = 0.5, cx = mouseX, cy = mouseY, gx = 0, gy = 0, wx = 0, wy = 0;
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      hx = (e.clientX - r.left) / r.width;
      hy = (e.clientY - r.top) / r.height;
      cx = e.clientX - r.left; cy = e.clientY - r.top;
    });
    (function heroLoop() {
      var dx = (hx - 0.5), dy = (hy - 0.5);
      gx = lerp(gx, dx * -34, 0.06); gy = lerp(gy, dy * -34, 0.06);
      wx = lerp(wx, dx * -14, 0.06); wy = lerp(wy, dy * -10, 0.06);
      heroGrid.style.transform = "translate(" + gx + "px," + gy + "px)";
      heroWord.style.transform = "translate(" + wx + "px," + wy + "px)";
      heroCrosshair.style.transform = "translate(" + cx + "px," + cy + "px)";
      heroAnnotations.forEach(function (a, i) {
        var f = 10 + i * 4;
        a.style.transform = "translate(" + (dx * f) + "px," + (dy * f) + "px)";
      });
      requestAnimationFrame(heroLoop);
    })();
  }

  /* ======================================================================
     HERO CLOCK
     ====================================================================== */
  var heroClock = document.getElementById("heroClock");
  function tickClock() {
    var now = new Date();
    heroClock.textContent = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
  }
  tickClock(); setInterval(tickClock, 15000);

  /* ======================================================================
     SELECTED WORK — interactive list + floating preview
     ====================================================================== */
  var workList = document.getElementById("workList");
  var workPreview = document.getElementById("workPreview");
  var workPreviewMedia = document.getElementById("workPreviewMedia");
  var previewBuilt = {};
  var pvX = 0, pvY = 0, pvTX = 0, pvTY = 0;

  PROJECTS.forEach(function (project) {
    var row = el("div", "project-row");
    row.setAttribute("data-id", project.id);
    row.tabIndex = 0;
    row.setAttribute("role", "button");
    row.setAttribute("aria-label", "Open project " + project.name);

    var top = el("div", "project-row__top");
    top.appendChild(el("span", "project-row__index mono", project.index + " — " + project.indexLabel));
    top.appendChild(el("span", "project-row__category", project.category));

    var name = el("h2", "project-row__name", project.name);

    var mobileMedia = el("div", "project-row__mobile-media");
    mobileMedia.appendChild(buildMedia(project.images.main, project.name, "IMAGE / PROJECT " + project.id));

    row.appendChild(top);
    row.appendChild(name);
    row.appendChild(mobileMedia);
    workList.appendChild(row);

    row.addEventListener("mouseenter", function () {
      if (isTouch) return;
      if (!previewBuilt[project.id]) {
        workPreviewMedia.innerHTML = "";
        workPreviewMedia.appendChild(buildMedia(project.images.main, project.name, "IMAGE / PROJECT " + project.id));
        previewBuilt[project.id] = true;
      } else {
        workPreviewMedia.innerHTML = "";
        workPreviewMedia.appendChild(buildMedia(project.images.main, project.name, "IMAGE / PROJECT " + project.id));
      }
      workPreview.classList.add("is-active");
      row.classList.add("is-active");
    });
    row.addEventListener("mouseleave", function () { workPreview.classList.remove("is-active"); row.classList.remove("is-active"); });

    row.addEventListener("click", function () { openProject(project, row); });
    row.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProject(project, row); }
    });
  });

  document.addEventListener("mousemove", function (e) { pvTX = e.clientX; pvTY = e.clientY; });
  (function previewLoop() {
    pvX = lerp(pvX, pvTX, 0.16); pvY = lerp(pvY, pvTY, 0.16);
    workPreview.style.transform = "translate(" + (pvX + 28) + "px," + (pvY - 28) + "px)";
    requestAnimationFrame(previewLoop);
  })();

  /* ======================================================================
     PROJECT TRANSITION (FLIP) + PROJECT VIEW
     ====================================================================== */
  var transitionImage = document.getElementById("transitionImage");
  var projectView = document.getElementById("projectView");
  var projectContent = document.getElementById("projectContent");
  var projectScroll = document.getElementById("projectScroll");
  var projectClose = document.getElementById("projectClose");
  var projectIndexLabel = document.getElementById("projectIndexLabel");
  var lastFocused = null;
  var currentProjectImages = [];

  function openProject(project, originRow) {
    lastFocused = originRow;

    // FLIP: fly the floating preview image (or a synthesized rect) to fill the viewport
    var originRect = (!isTouch && workPreview.classList.contains("is-active"))
      ? workPreview.getBoundingClientRect()
      : originRow.getBoundingClientRect();

    transitionImage.innerHTML = "";
    var img = document.createElement("img");
    img.src = project.images.main;
    img.alt = "";
    transitionImage.appendChild(img);
    transitionImage.style.top = originRect.top + "px";
    transitionImage.style.left = originRect.left + "px";
    transitionImage.style.width = originRect.width + "px";
    transitionImage.style.height = originRect.height + "px";
    transitionImage.classList.add("is-flying");
    workPreview.classList.remove("is-active");

    // force reflow, then animate to fullscreen
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        transitionImage.style.top = "0px";
        transitionImage.style.left = "0px";
        transitionImage.style.width = "100vw";
        transitionImage.style.height = "100vh";
      });
    });

    var delay = reducedMotion ? 0 : 720;
    setTimeout(function () { renderProject(project); showProjectView(); }, delay);
    setTimeout(function () { transitionImage.classList.remove("is-flying"); }, delay + 350);
  }

  function renderProject(project) {
    projectContent.innerHTML = "";
    projectIndexLabel.textContent = "PROJECT " + project.id + " / " + PROJECTS.length;
    currentProjectImages = [project.images.main].concat(project.images.details, [project.images.process, project.images.final]);

    projectContent.appendChild(el("p", "pv__eyebrow", "PROJECT " + project.id + " — " + project.category));
    projectContent.appendChild(el("h1", "pv__title", project.name));

    var specs = el("div", "pv__specs");
    specs.innerHTML = "<div>ROLE<span>" + project.role + "</span></div><div>TOOLS<span>" + project.tools + "</span></div><div>TYPE<span>" + project.type + "</span></div><div>STATUS<span>" + project.status + "</span></div>";
    projectContent.appendChild(specs);
    projectContent.appendChild(el("p", "pv__desc", project.description));

    // OVERVIEW
    var overview = el("div", "pv__block");
    overview.appendChild(el("p", "pv__block-label", "OVERVIEW"));
    var mainWrap = el("div", "pv-media pv__media-main");
    mainWrap.appendChild(buildMedia(project.images.main, project.name, "IMAGE / " + project.id + " — MAIN"));
    mainWrap.appendChild(el("span", "pv-media__tag mono", PV_TAGS[3]));
    attachLightbox(mainWrap, 0);
    overview.appendChild(mainWrap);

    var grid = el("div", "pv__media-grid");
    project.images.details.forEach(function (src, i) {
      var w = el("div", "pv-media");
      w.appendChild(buildMedia(src, project.name + " detail " + (i + 1), "IMAGE / " + project.id + " — DETAIL " + (i + 1)));
      w.appendChild(el("span", "pv-media__tag mono", PV_TAGS[i % PV_TAGS.length]));
      attachLightbox(w, i + 1);
      grid.appendChild(w);
    });
    overview.appendChild(grid);
    projectContent.appendChild(overview);

    // PROCESS
    var process = el("div", "pv__block");
    process.appendChild(el("p", "pv__block-label", "PROCESS"));
    var procWrap = el("div", "pv-media pv__media-main");
    procWrap.appendChild(buildMedia(project.images.process, project.name + " process", "IMAGE / " + project.id + " — PROCESS"));
    procWrap.appendChild(el("span", "pv-media__tag mono", "STRUCTURE"));
    attachLightbox(procWrap, 4);
    process.appendChild(procWrap);
    projectContent.appendChild(process);

    // FINAL RESULT
    var final = el("div", "pv__block");
    final.appendChild(el("p", "pv__block-label", "FINAL RESULT"));
    var finalWrap = el("div", "pv-media pv__media-main");
    finalWrap.appendChild(buildMedia(project.images.final, project.name + " final", "IMAGE / " + project.id + " — FINAL"));
    finalWrap.appendChild(el("span", "pv-media__tag mono", "COMPOSITION"));
    attachLightbox(finalWrap, 5);
    final.appendChild(finalWrap);
    projectContent.appendChild(final);
  }

  function attachLightbox(wrap, imgIndex) {
    wrap.addEventListener("click", function () { openLightbox(imgIndex); });
  }

  function showProjectView() {
    projectView.classList.add("is-open");
    projectView.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    projectScroll.scrollTop = 0;
    projectClose.focus();
  }
  function closeProject() {
    projectView.classList.remove("is-open");
    projectView.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }
  projectClose.addEventListener("click", closeProject);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && projectView.classList.contains("is-open") && !lightbox.classList.contains("is-open")) closeProject();
  });

  /* ======================================================================
     LIGHTBOX
     ====================================================================== */
  var lightbox = document.getElementById("lightbox");
  var lightboxImage = document.getElementById("lightboxImage");
  var lightboxCounter = document.getElementById("lightboxCounter");
  var lightboxClose = document.getElementById("lightboxClose");
  var lightboxPrev = document.getElementById("lightboxPrev");
  var lightboxNext = document.getElementById("lightboxNext");
  var lbIndex = 0;

  function openLightbox(i) {
    lbIndex = i;
    updateLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  }
  function updateLightbox() {
    var total = currentProjectImages.length;
    lbIndex = (lbIndex + total) % total;
    lightboxImage.src = currentProjectImages[lbIndex];
    lightboxCounter.textContent = String(lbIndex + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
  }
  function closeLightbox() { lightbox.classList.remove("is-open"); lightbox.setAttribute("aria-hidden", "true"); }

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", function () { lbIndex--; updateLightbox(); });
  lightboxNext.addEventListener("click", function () { lbIndex++; updateLightbox(); });
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") { lbIndex--; updateLightbox(); }
    if (e.key === "ArrowRight") { lbIndex++; updateLightbox(); }
  });

  /* ======================================================================
     FIELD STUDIES — horizontal scroll moment (pinned + translated)
     ====================================================================== */
  var studiesSection = document.getElementById("studies");
  var studiesTrack = document.getElementById("studiesTrack");

  STUDIES.forEach(function (s) {
    var item = el("div", "studies__item");
    item.appendChild(buildMedia(s.img, s.cap, "IMAGE / " + s.cap));
    item.appendChild(el("p", "studies__cap", s.cap));
    studiesTrack.appendChild(item);
  });

  if (!isTouch) {
    function updateStudies() {
      var rect = studiesSection.getBoundingClientRect();
      var total = studiesSection.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      var progress = Math.min(Math.max(-rect.top / total, 0), 1);
      var maxTranslate = Math.max(studiesTrack.scrollWidth - window.innerWidth + 112, 0);
      studiesTrack.style.transform = "translateX(-" + (progress * maxTranslate) + "px)";
    }
    window.addEventListener("scroll", function () { requestAnimationFrame(updateStudies); }, { passive: true });
    window.addEventListener("resize", updateStudies);
    updateStudies();
  }

  /* ======================================================================
     TECHNICAL INDEX — interactive capabilities
     ====================================================================== */
  var indexList = document.getElementById("indexList");
  var indexPreviewMedia = document.getElementById("indexPreviewMedia");

  CAPABILITIES.forEach(function (cap, i) {
    var li = el("li");
    var btn = el("button", "index-item", '<span class="index-item__num mono">' + String(i + 1).padStart(2, "0") + "</span>" + cap.name);
    btn.type = "button";
    li.appendChild(btn);
    indexList.appendChild(li);

    function activate() {
      indexList.querySelectorAll(".index-item").forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      indexPreviewMedia.innerHTML = "";
      indexPreviewMedia.replaceWith((function () {
        var m = buildMedia(cap.img, cap.name, "DIAGRAM / " + cap.name);
        m.id = "indexPreviewMedia";
        indexPreviewMedia = m;
        return m;
      })());
    }
    btn.addEventListener("mouseenter", activate);
    btn.addEventListener("focus", activate);
    btn.addEventListener("click", activate);
    if (i === 0) activate();
  });

  /* ======================================================================
     CONSTRUCTION — process built on scroll
     ====================================================================== */
  var constructionList = document.getElementById("constructionList");
  STEPS.forEach(function (step, i) {
    var li = el("li", "construction__step");
    li.appendChild(el("h3", "", String(i + 1).padStart(2, "0") + " — " + step.name));
    li.appendChild(el("p", "", step.text));
    constructionList.appendChild(li);
  });

  if ("IntersectionObserver" in window) {
    var stepIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-built"); stepIO.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll(".construction__step").forEach(function (s) { stepIO.observe(s); });
  } else {
    document.querySelectorAll(".construction__step").forEach(function (s) { s.classList.add("is-built"); });
  }

  /* ======================================================================
     ACCESS — staged final reveal
     ====================================================================== */
  var access = document.getElementById("access");
  if ("IntersectionObserver" in window) {
    var accessIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          access.classList.add("is-active");
          setTimeout(function () { access.classList.add("is-revealed"); }, reducedMotion ? 200 : 1500);
          accessIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    accessIO.observe(access);
  } else {
    access.classList.add("is-active", "is-revealed");
  }

})();