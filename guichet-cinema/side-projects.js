/* =============================================================
   SIDE PROJECTS - rendu des cartes et carrousels
   Les projets vivent dans side-projects-data.js (tableau SIDE_PROJECTS).
   Ce script construit le DOM : un carrousel independant par carte,
   avec images, videos a la demande, fleches, points et compteur.
   ============================================================= */
(function () {
  const grid = document.getElementById("sideProjectsGrid");
  if (!grid || typeof SIDE_PROJECTS === "undefined" || !Array.isArray(SIDE_PROJECTS)) return;

  const pad = (n) => String(n).padStart(2, "0");
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frag = document.createDocumentFragment();

  /* Une seule video a la fois, meme si elle appartient a une autre carte. */
  function pauseOtherVideos(current) {
    const videos = document.querySelectorAll("video[data-side-video]");
    for (let i = 0; i < videos.length; i++) {
      if (videos[i] !== current && !videos[i].paused) videos[i].pause();
    }
  }

  /* Nouvelle structure (media[]) + compatibilite avec l'ancien champ image. */
  function getMedia(project) {
    if (Array.isArray(project.media) && project.media.length) {
      return project.media.filter((m) => m && m.src);
    }
    if (project.image) {
      return [{ type: "image", src: project.image, alt: (project.name || "") + " preview" }];
    }
    return [];
  }

  function makeSlide(item, index, count, name) {
    const slide = document.createElement("div");
    slide.className = "side-slide";
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", `${index + 1} of ${count}`);

    if (item.type === "video") {
      slide.classList.add("side-slide--video");

      const video = document.createElement("video");
      video.className = "side-slide-video";
      video.setAttribute("data-side-video", "");
      video.setAttribute("data-src", item.src);
      video.setAttribute("playsinline", "");
      video.setAttribute("preload", "none");
      video.setAttribute("aria-label", item.alt || `${name} video`);
      if (item.poster) video.setAttribute("poster", item.poster);
      /* Aucun src, aucun autoplay : le fichier n'est telecharge qu'au clic. */
      video.addEventListener("play", () => pauseOtherVideos(video));
      slide.appendChild(video);

      const play = document.createElement("button");
      play.type = "button";
      play.className = "side-play";
      play.setAttribute("aria-label", `Play video: ${item.alt || name}`);
      const glyph = document.createElement("span");
      glyph.setAttribute("aria-hidden", "true");
      glyph.textContent = "\u25B6";
      play.appendChild(glyph);

      let activated = false;
      play.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!activated) {
          activated = true;
          if (!video.src) video.src = video.dataset.src;
          video.controls = true; /* lecture / pause / volume natifs */
          slide.classList.add("side-slide--activated");
        }
        pauseOtherVideos(video);
        const pending = video.play();
        if (pending && typeof pending.catch === "function") pending.catch(() => {});
      });
      slide.appendChild(play);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || (name ? name + " preview" : "");
      img.loading = index === 0 ? "eager" : "lazy";
      img.decoding = "async";
      img.draggable = false;
      slide.appendChild(img);
    }
    return slide;
  }

  function buildCarousel(mediaWrap, media, name) {
    const count = media.length;
    const carousel = document.createElement("div");
    carousel.className = "side-carousel";
    carousel.setAttribute("role", "group");
    carousel.setAttribute("aria-roledescription", "carousel");
    carousel.setAttribute("aria-label", `${name || "Project"} media`);

    const track = document.createElement("div");
    track.className = "side-carousel-track";
    track.tabIndex = 0;
    track.setAttribute("aria-label", "Media strip, use left and right arrow keys");
    const slides = media.map((item, i) => makeSlide(item, i, count, name));
    slides.forEach((slide) => track.appendChild(slide));
    carousel.appendChild(track);

    const controls = document.createElement("div");
    controls.className = "side-carousel-controls";
    if (count < 2) controls.classList.add("side-carousel-controls--single");
    const status = document.createElement("div");
    status.className = "side-carousel-status";

    const counter = document.createElement("span");
    counter.className = "side-carousel-counter";
    counter.setAttribute("aria-live", "polite");
    counter.textContent = `01 / ${pad(count)}`;
    status.appendChild(counter);

    let prev = null;
    let next = null;
    let dots = [];

    if (count > 1) {
      prev = document.createElement("button");
      prev.type = "button";
      prev.className = "side-arrow side-arrow--prev";
      prev.setAttribute("aria-label", "Previous media");
      prev.textContent = "\u2039";

      const dotWrap = document.createElement("div");
      dotWrap.className = "side-carousel-dots";
      dotWrap.setAttribute("role", "group");
      dotWrap.setAttribute("aria-label", "Choose media");
      dots = media.map((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "side-dot";
        dot.setAttribute("aria-label", `Show media ${i + 1}`);
        if (i === 0) dot.setAttribute("aria-current", "true");
        dot.addEventListener("click", () => goTo(i));
        dotWrap.appendChild(dot);
        return dot;
      });
      status.appendChild(dotWrap);

      next = document.createElement("button");
      next.type = "button";
      next.className = "side-arrow side-arrow--next";
      next.setAttribute("aria-label", "Next media");
      next.textContent = "\u203A";

      controls.appendChild(prev);
      controls.appendChild(status);
      controls.appendChild(next);
    } else {
      controls.appendChild(status);
    }

    carousel.appendChild(controls);
    mediaWrap.appendChild(carousel);

    let current = 0;

    function sync() {
      const width = Math.max(1, track.clientWidth);
      const index = clamp(Math.round(track.scrollLeft / width), 0, count - 1);
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === count - 1;
      if (index !== current) {
        current = index;
        counter.textContent = `${pad(current + 1)} / ${pad(count)}`;
        dots.forEach((dot, i) => {
          if (i === current) dot.setAttribute("aria-current", "true");
          else dot.removeAttribute("aria-current");
        });
      }
    }

    function goTo(index, instant) {
      const target = clamp(index, 0, count - 1);
      const left = target * track.clientWidth;
      if (instant || reduceMotion) {
        track.scrollLeft = left;
        sync();
      } else if (track.scrollTo) {
        track.scrollTo({ left, behavior: "smooth" });
      } else {
        track.scrollLeft = left;
        sync();
      }
    }

    if (prev) prev.addEventListener("click", () => goTo(current - 1));
    if (next) next.addEventListener("click", () => goTo(current + 1));

    /* ---- souris : glisser (le tactile utilise le scroll natif) ---- */
    let drag = null;
    track.addEventListener("pointerdown", (e) => {
      if (count < 2 || e.pointerType !== "mouse" || e.button !== 0) return;
      if (e.target.closest && e.target.closest("button, video")) return;
      drag = { id: e.pointerId, x: e.clientX, scroll: track.scrollLeft, moved: false };
      track.style.scrollBehavior = "auto";
      try {
        track.setPointerCapture(e.pointerId);
      } catch (_) {}
    });
    track.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) < 5) return;
      drag.moved = true;
      track.classList.add("is-dragging");
      track.scrollLeft = drag.scroll - dx;
      e.preventDefault();
    });
    const endDrag = (e) => {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      const moved = drag.moved;
      /* On pose le slide CIBLE pendant que le snap est encore desactive :
         le navigateur ne peut pas revenir au slide precedent au moment ou
         on reactivate scroll-snap-type. */
      if (moved) {
        const target = clamp(Math.round(track.scrollLeft / Math.max(1, track.clientWidth)), 0, count - 1);
        track.scrollLeft = target * track.clientWidth;
      }
      drag = null;
      if (e && typeof e.pointerId === "number") {
        try {
          track.releasePointerCapture(e.pointerId);
        } catch (_) {}
      }
      track.classList.remove("is-dragging");
      track.style.scrollBehavior = "";
      sync();
    };
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    track.addEventListener("lostpointercapture", endDrag);

    /* ---- clavier ---- */
    track.addEventListener("keydown", (e) => {
      let target = null;
      if (e.key === "ArrowRight") target = current + 1;
      else if (e.key === "ArrowLeft") target = current - 1;
      else if (e.key === "Home") target = 0;
      else if (e.key === "End") target = count - 1;
      if (target === null) return;
      e.preventDefault();
      e.stopPropagation(); /* ne feuillette pas les tickets derriere le panneau */
      goTo(target);
    });

    /* ---- retour visuel ---- */
    let queued = false;
    track.addEventListener(
      "scroll",
      () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
          queued = false;
          sync();
        });
      },
      { passive: true },
    );
    const keepIndex = () => {
      track.scrollLeft = current * track.clientWidth;
    };
    if (window.ResizeObserver) {
      new ResizeObserver(keepIndex).observe(track);
    } else {
      window.addEventListener("resize", keepIndex);
    }
    sync();
  }

  SIDE_PROJECTS.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "side-card";

    const media = document.createElement("div");
    media.className = "side-card-media";
    const items = getMedia(project);
    if (items.length) {
      buildCarousel(media, items, project.name);
    } else {
      media.classList.add("side-card-media--empty");
      media.setAttribute("aria-hidden", "true");
      const num = document.createElement("span");
      num.className = "side-card-num";
      num.textContent = String(index + 1).padStart(2, "0");
      media.appendChild(num);
    }
    card.appendChild(media);

    const body = document.createElement("div");
    body.className = "side-card-body";

    const kicker = document.createElement("p");
    kicker.className = "side-card-kicker";
    kicker.textContent = "SIDE PROJECT " + pad(index + 1);
    body.appendChild(kicker);

    const title = document.createElement("h3");
    title.textContent = project.name || "Untitled";
    body.appendChild(title);

    const description = document.createElement("p");
    description.className = "side-card-desc";
    description.textContent = project.description || "";
    body.appendChild(description);

    if (Array.isArray(project.tech) && project.tech.length) {
      const tags = document.createElement("div");
      tags.className = "chips side-card-tags";
      project.tech.forEach((tag) => {
        const span = document.createElement("span");
        span.textContent = tag;
        tags.appendChild(span);
      });
      body.appendChild(tags);
    }

    const links = document.createElement("div");
    links.className = "side-card-links";

    if (project.github) {
      const github = document.createElement("a");
      github.className = "btn btn--small magnetic";
      github.href = project.github;
      github.target = "_blank";
      github.rel = "noopener noreferrer";
      github.textContent = "GITHUB ->";
      links.appendChild(github);
    }

    if (project.demo) {
      const demo = document.createElement("a");
      demo.className = "btn btn--small btn--ghost magnetic";
      demo.href = project.demo;
      demo.target = "_blank";
      demo.rel = "noopener noreferrer";
      demo.textContent = "DEMO ->";
      links.appendChild(demo);
    }

    if (links.children.length) body.appendChild(links);
    card.appendChild(body);
    frag.appendChild(card);
  });

  grid.appendChild(frag);
})();
