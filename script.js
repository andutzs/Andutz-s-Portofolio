/* ==========================================================================
   ANDUTZS — PORTFOLIO SCRIPT
   Plain JS, no dependencies. Organized in clearly labeled sections.
   ========================================================================== */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  if (reducedMotion) document.documentElement.classList.add("reduced-motion");
  if (isTouch) document.documentElement.classList.add("has-touch");

  /* ======================================================================
     PROJECT DATA
     ----------------------------------------------------------------------
     HOW TO ADD A PROJECT:
       1. Copy one object below and paste it into the array.
       2. Change "id" to the next number (e.g. "05").
       3. Update name / category / role / tools / type / status / description.
       4. Update the image paths to match files you add to /images.
          Filenames are just a convention — call them whatever you like,
          as long as the path is correct and relative (no leading "/").
       5. Save. The project appears automatically — no HTML editing needed.

     HOW TO ADD MULTIPLE IMAGES TO A PROJECT:
       Add more strings to that project's "details" array.
     ====================================================================== */
  var PROJECTS = [
    {
      id: "01",
      index: "01 / FACILITY",
      name: "PROJECT NAME",
      category: "ENVIRONMENT / ARCHITECTURE",
      role: "BUILDER",
      tools: "ROBLOX STUDIO",
      type: "FACILITY",
      status: "IN PROGRESS",
      // EDIT: short description shown on the work list
      summary: "Add a short description of this project here.",
      // EDIT: longer description shown on the detail page
      description: "Add a longer overview of this project here — what the space is, what problem it solves, what you were going for.",
      images: {
        main: "images/project-01-main.jpg",
        details: [
          "images/project-01-detail-01.jpg",
          "images/project-01-detail-02.jpg",
          "images/project-01-detail-03.jpg"
        ],
        process: "images/project-01-process.jpg",
        final: "images/project-01-final.jpg"
      }
    },
    {
      id: "02",
      index: "02 / ENVIRONMENT",
      name: "PROJECT NAME",
      category: "ENVIRONMENT / WORLD BUILDING",
      role: "BUILDER",
      tools: "ROBLOX STUDIO",
      type: "ENVIRONMENT",
      status: "IN PROGRESS",
      summary: "Add a short description of this project here.",
      description: "Add a longer overview of this project here — what the space is, what problem it solves, what you were going for.",
      images: {
        main: "images/project-02-main.jpg",
        details: [
          "images/project-02-detail-01.jpg",
          "images/project-02-detail-02.jpg",
          "images/project-02-detail-03.jpg"
        ],
        process: "images/project-02-process.jpg",
        final: "images/project-02-final.jpg"
      }
    },
    {
      id: "03",
      index: "03 / INTERIOR",
      name: "PROJECT NAME",
      category: "INTERIOR / DETAILING",
      role: "BUILDER",
      tools: "ROBLOX STUDIO",
      type: "INTERIOR",
      status: "COMPLETED",
      summary: "Add a short description of this project here.",
      description: "Add a longer overview of this project here — what the space is, what problem it solves, what you were going for.",
      images: {
        main: "images/project-03-main.jpg",
        details: [
          "images/project-03-detail-01.jpg",
          "images/project-03-detail-02.jpg",
          "images/project-03-detail-03.jpg"
        ],
        process: "images/project-03-process.jpg",
        final: "images/project-03-final.jpg"
      }
    },
    {
      id: "04",
      index: "04 / LANDSCAPE",
      name: "PROJECT NAME",
      category: "LANDSCAPE / ATMOSPHERE",
      role: "BUILDER",
      tools: "ROBLOX STUDIO",
      type: "LANDSCAPE",
      status: "IN PROGRESS",
      summary: "Add a short description of this project here.",
      description: "Add a longer overview of this project here — what the space is, what problem it solves, what you were going for.",
      images: {
        main: "images/project-04-main.jpg",
        details: [
          "images/project-04-detail-01.jpg",
          "images/project-04-detail-02.jpg",
          "images/project-04-detail-03.jpg"
        ],
        process: "images/project-04-process.jpg",
        final: "images/project-04-final.jpg"
      }
    }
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

  // Builds a .media block and attaches the elegant placeholder fallback
  // if the referenced file doesn't exist yet.
  function buildMedia(src, alt, fallbackLabel, extraClass) {
    var wrap = el("div", "media" + (extraClass ? " " + extraClass : ""));
    wrap.setAttribute("data-fallback", fallbackLabel);
    var img = el("img");
    img.src = src;
    img.alt = alt;
    img.loading = "lazy";
    img.addEventListener("error", function () {
      wrap.classList.add("media--missing");
    });
    wrap.appendChild(img);
    return wrap;
  }

  /* ======================================================================
     RENDER WORK LIST
     ====================================================================== */
  var workList = document.getElementById("workList");

  PROJECTS.forEach(function (project, i) {
    var item = el("article", "project reveal");
    item.setAttribute("data-project-id", project.id);
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", "Open project: " + project.name);

    var head = el("div", "project__head");
    head.appendChild(el("span", "project__index", project.index));
    head.appendChild(el("span", "project__category", project.category));

    var name = el("h2", "project__name", project.name);

    var body = el("div", "project__body");
    var mediaWrap = el("div", "project__media");
    mediaWrap.appendChild(buildMedia(project.images.main, project.name + " — main view", "IMAGE / PROJECT " + project.id));
    body.appendChild(mediaWrap);

    var specs = el("div", "project__specs");
    specs.innerHTML =
      "<div>ROLE<br><span>" + project.role + "</span></div>" +
      "<div>TOOLS<br><span>" + project.tools + "</span></div>" +
      "<div>TYPE<br><span>" + project.type + "</span></div>" +
      "<div>STATUS<br><span>" + project.status + "</span></div>";
    body.appendChild(specs);
    body.appendChild(el("p", "project__desc", project.summary));

    item.appendChild(head);
    item.appendChild(name);
    item.appendChild(body);
    workList.appendChild(item);

    item.addEventListener("click", function () { openDetail(project); });
    item.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDetail(project); }
    });
  });

  /* ======================================================================
     PROJECT DETAIL VIEW
     ====================================================================== */
  var detail = document.getElementById("detail");
  var detailContent = document.getElementById("detailContent");
  var detailClose = document.getElementById("detailClose");
  var detailScrim = document.getElementById("detailScrim");
  var lastFocused = null;

  function openDetail(project) {
    lastFocused = document.activeElement;
    detailContent.innerHTML = "";

    var eyebrow = el("p", "detail__eyebrow", "PROJECT " + project.id + " — " + project.category);
    var title = el("h1", "detail__title", project.name);

    var specs = el("div", "detail__specs");
    specs.innerHTML =
      "<div>ROLE<span>" + project.role + "</span></div>" +
      "<div>TOOLS<span>" + project.tools + "</span></div>" +
      "<div>TYPE<span>" + project.type + "</span></div>" +
      "<div>STATUS<span>" + project.status + "</span></div>";

    var desc = el("p", "detail__desc", project.description);

    detailContent.appendChild(eyebrow);
    detailContent.appendChild(title);
    detailContent.appendChild(specs);
    detailContent.appendChild(desc);

    // OVERVIEW
    var overview = el("div", "detail__block");
    overview.appendChild(el("p", "detail__block-label", "OVERVIEW"));
    var mainMedia = el("div", "detail__media-main");
    mainMedia.appendChild(buildMedia(project.images.main, project.name + " — overview", "IMAGE / " + project.id + " — MAIN"));
    overview.appendChild(mainMedia);

    var grid = el("div", "detail__media-grid");
    project.images.details.forEach(function (src, i) {
      grid.appendChild(buildMedia(src, project.name + " — detail " + (i + 1), "IMAGE / " + project.id + " — DETAIL " + (i + 1)));
    });
    overview.appendChild(grid);
    detailContent.appendChild(overview);

    // PROCESS
    var process = el("div", "detail__block");
    process.appendChild(el("p", "detail__block-label", "PROCESS"));
    process.appendChild(buildMedia(project.images.process, project.name + " — process", "IMAGE / " + project.id + " — PROCESS"));
    detailContent.appendChild(process);

    // FINAL RESULT
    var final = el("div", "detail__block");
    final.appendChild(el("p", "detail__block-label", "FINAL RESULT"));
    var finalMedia = el("div", "detail__media-main");
    finalMedia.appendChild(buildMedia(project.images.final, project.name + " — final result", "IMAGE / " + project.id + " — FINAL"));
    final.appendChild(finalMedia);
    detailContent.appendChild(final);

    detail.classList.add("is-open");
    detail.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    detail.scrollTop = 0;
    detailContent.parentElement.scrollTop = 0;
    detailClose.focus();
  }

  function closeDetail() {
    detail.classList.remove("is-open");
    detail.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  detailClose.addEventListener("click", closeDetail);
  detailScrim.addEventListener("click", closeDetail);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && detail.classList.contains("is-open")) closeDetail();
  });

  /* ======================================================================
     CINEMATIC INTRO
     ====================================================================== */
  var intro = document.getElementById("intro");
  var introSkip = document.getElementById("introSkip");
  var introTimers = [];

  function endIntro() {
    introTimers.forEach(clearTimeout);
    intro.classList.add("is-hidden");
    document.body.style.overflow = "";
    window.setTimeout(function () {
      intro.setAttribute("aria-hidden", "true");
      intro.style.display = "none";
    }, 1700);
  }

  function runIntro() {
    document.body.style.overflow = "hidden";
    if (reducedMotion) {
      intro.classList.add("is-revealed");
      introTimers.push(setTimeout(endIntro, 1800));
      return;
    }
    introTimers.push(setTimeout(function () { intro.classList.add("is-revealed"); }, 250));
    introTimers.push(setTimeout(endIntro, 4600));
  }

  introSkip.addEventListener("click", endIntro);
  runIntro();

  /* ======================================================================
     NAV — scroll shading + mobile toggle
     ====================================================================== */
  var nav = document.getElementById("nav");
  var navToggle = document.getElementById("navToggle");

  window.addEventListener("scroll", function () {
    nav.style.background = window.scrollY > 40
      ? "rgba(5,5,5,0.92)"
      : "linear-gradient(to bottom, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0) 100%)";
  }, { passive: true });

  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.querySelectorAll(".nav__index a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ======================================================================
     SCROLL REVEAL
     ====================================================================== */
  if ("IntersectionObserver" in window && !reducedMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (elm) { io.observe(elm); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (elm) { elm.classList.add("is-visible"); });
  }

  /* ======================================================================
     CUSTOM CURSOR
     ====================================================================== */
  if (!isTouch && !reducedMotion) {
    var cursor = document.querySelector(".cursor");
    var dot = document.querySelector(".cursor__dot");
    var ring = document.querySelector(".cursor__ring");
    var mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

    window.addEventListener("mousemove", function (e) {
      mouseX = e.clientX; mouseY = e.clientY;
      cursor.classList.add("is-active");
      dot.style.transform = "translate(" + mouseX + "px," + mouseY + "px)";
    });

    function loop() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = "translate(" + ringX + "px," + ringY + "px)";
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    document.querySelectorAll("a, button, .project, .media").forEach(function (elm) {
      elm.addEventListener("mouseenter", function () { cursor.classList.add("is-hovering"); });
      elm.addEventListener("mouseleave", function () { cursor.classList.remove("is-hovering"); });
    });
  }

  /* ======================================================================
     LOCAL TIME READOUT (hero)
     ====================================================================== */
  var heroClock = document.getElementById("heroClock");
  function tickClock() {
    if (!heroClock) return;
    var now = new Date();
    var h = String(now.getHours()).padStart(2, "0");
    var m = String(now.getMinutes()).padStart(2, "0");
    heroClock.textContent = "LOCAL TIME — " + h + ":" + m;
  }
  tickClock();
  window.setInterval(tickClock, 15000);

})();