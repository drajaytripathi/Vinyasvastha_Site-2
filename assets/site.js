// Vinyasvastha Site 2 – menu, home slideshow, video players, photo viewer and contact form
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
  }

  // Programmes dropdown: the arrow button opens and closes the list; Escape or a click elsewhere closes it.
  document.querySelectorAll(".sub-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.setAttribute("aria-expanded", btn.getAttribute("aria-expanded") === "true" ? "false" : "true");
    });
  });
  document.addEventListener("click", function (e) {
    document.querySelectorAll('.sub-toggle[aria-expanded="true"]').forEach(function (btn) {
      if (!btn.parentNode.contains(e.target)) btn.setAttribute("aria-expanded", "false");
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") document.querySelectorAll('.sub-toggle[aria-expanded="true"]').forEach(function (btn) {
      btn.setAttribute("aria-expanded", "false"); btn.focus();
    });
  });

  // Home slideshow: starts on its own, changes every 5 seconds, with arrows, dots and a pause button.
  var hero = document.querySelector(".hero-slides");
  if (hero) {
    var slides = hero.querySelectorAll(".hero-slide");
    var dots = hero.querySelectorAll(".slide-dot");
    var pause = hero.querySelector(".slide-pause");
    var at = 0, timer = null;
    var show = function (n) {
      slides[at].classList.remove("is-active");
      dots[at].removeAttribute("aria-current");
      at = (n + slides.length) % slides.length;
      slides[at].classList.add("is-active");
      dots[at].setAttribute("aria-current", "true");
    };
    var stop = function () {
      clearInterval(timer); timer = null;
      pause.textContent = pause.getAttribute("data-play");
      pause.setAttribute("aria-pressed", "true");
    };
    var play = function () {
      clearInterval(timer);
      timer = setInterval(function () { show(at + 1); }, 5000);
      pause.textContent = pause.getAttribute("data-pause");
      pause.setAttribute("aria-pressed", "false");
    };
    pause.addEventListener("click", function () { if (timer) stop(); else play(); });
    dots.forEach(function (d, k) {
      d.addEventListener("click", function () { show(k); if (timer) play(); });
    });
    hero.querySelector(".slide-prev").addEventListener("click", function () { show(at - 1); if (timer) play(); });
    hero.querySelector(".slide-next").addEventListener("click", function () { show(at + 1); if (timer) play(); });
    play();
  }

  // Photo carousels (Legal Awareness page): change every 4 seconds, with arrows, a counter and a pause button.
  document.querySelectorAll(".photo-carousel").forEach(function (pc) {
    var items = pc.querySelectorAll(".pc-slide");
    var count = pc.querySelector(".pc-count");
    var pause = pc.querySelector(".pc-pause");
    var at = 0, timer = null;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var show = function (n) {
      items[at].classList.remove("is-active");
      at = (n + items.length) % items.length;
      items[at].classList.add("is-active");
      count.textContent = (at + 1) + " / " + items.length;
    };
    var stop = function () {
      clearInterval(timer); timer = null;
      pause.textContent = pause.getAttribute("data-play");
      pause.setAttribute("aria-pressed", "true");
    };
    var play = function () {
      clearInterval(timer);
      timer = setInterval(function () { show(at + 1); }, 4000);
      pause.textContent = pause.getAttribute("data-pause");
      pause.setAttribute("aria-pressed", "false");
    };
    pause.addEventListener("click", function () { if (timer) stop(); else play(); });
    pc.querySelector(".pc-prev").addEventListener("click", function () { show(at - 1); if (timer) play(); });
    pc.querySelector(".pc-next").addEventListener("click", function () { show(at + 1); if (timer) play(); });
    if (reduce) stop(); else play();
  });

  // Video players: the main video plays muted while on screen (home page only),
  // the row of video cards below it loads a video into the player, arrows scroll the row.
  document.querySelectorAll(".vplayer").forEach(function (vp) {
    var main = vp.querySelector(".vp-main");
    var sound = vp.querySelector(".vp-sound");
    var title = vp.querySelector(".vp-title");
    var text = vp.querySelector(".vp-text");
    var cards = Array.prototype.slice.call(vp.querySelectorAll(".vcard"));
    var track = vp.querySelector(".vrow-track");
    var prev = vp.querySelector(".vrow-prev");
    var next = vp.querySelector(".vrow-next");
    var at = 0;
    var setSound = function () {
      sound.textContent = main.muted ? sound.getAttribute("data-on") : sound.getAttribute("data-off");
      sound.setAttribute("aria-pressed", main.muted ? "false" : "true");
    };
    var load = function (k, autoplay) {
      at = (k + cards.length) % cards.length;
      var c = cards[at];
      main.src = c.getAttribute("data-src");
      main.poster = c.getAttribute("data-poster");
      main.setAttribute("aria-label", c.getAttribute("data-title"));
      title.textContent = c.getAttribute("data-title");
      text.textContent = c.getAttribute("data-text");
      cards.forEach(function (x, i) { x.setAttribute("aria-pressed", i === at ? "true" : "false"); });
      if (autoplay) { var p = main.play(); if (p && p.catch) p.catch(function () {}); }
    };
    cards.forEach(function (c, k) {
      c.addEventListener("click", function () { load(k, true); });
    });
    // When one video ends, the next one starts.
    main.addEventListener("ended", function () { load(at + 1, true); });
    sound.addEventListener("click", function () {
      main.muted = !main.muted; setSound();
      if (!main.muted && main.paused) { var p = main.play(); if (p && p.catch) p.catch(function () {}); }
    });
    main.addEventListener("volumechange", setSound);
    setSound();
    var arrows = function () {
      prev.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
    };
    prev.addEventListener("click", function () { track.scrollBy({ left: -track.clientWidth * 0.8 }); });
    next.addEventListener("click", function () { track.scrollBy({ left: track.clientWidth * 0.8 }); });
    track.addEventListener("scroll", arrows, { passive: true });
    window.addEventListener("resize", arrows);
    arrows();
    if (main.hasAttribute("data-autoplay") && !reduce && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { var p = main.play(); if (p && p.catch) p.catch(function () {}); }
          else main.pause();
        });
      }, { threshold: 0.4 }).observe(main);
    }
  });

  // Photo viewer: any element with data-full opens the large picture, with previous / next.
  var box = document.querySelector(".lightbox");
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-full]"));
  if (box && box.showModal && items.length) {
    var body = box.querySelector(".lightbox-body");
    var bar = box.querySelector(".lightbox-nav");
    var count = box.querySelector(".lightbox-count");
    var cur = 0;
    var open = function (n) {
      cur = (n + items.length) % items.length;
      var el = items[cur];
      var img = document.createElement("img");
      img.src = el.getAttribute("data-full");
      img.alt = el.querySelector("img") ? el.querySelector("img").alt : "";
      body.replaceChildren(img);
      bar.hidden = items.length < 2;
      count.textContent = (cur + 1) + " / " + items.length;
      if (!box.open) box.showModal();
    };
    items.forEach(function (el, k) { el.addEventListener("click", function () { open(k); }); });
    box.querySelector(".lightbox-prev").addEventListener("click", function () { open(cur - 1); });
    box.querySelector(".lightbox-next").addEventListener("click", function () { open(cur + 1); });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") open(cur - 1);
      if (e.key === "ArrowRight") open(cur + 1);
    });
    box.querySelector(".lightbox-close").addEventListener("click", function () { box.close(); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  }

  // Contact form: opens the visitor's email app with the message ready.
  var form = document.querySelector("form[data-mailto]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var subject = "[" + f.reason.value + "] " + f.name.value;
      var text = f.message.value + "\n\n" + f.name.value + "\n" + f.email.value + (f.phone.value ? "\n" + f.phone.value : "");
      window.location.href = "mailto:" + form.getAttribute("data-mailto") +
        "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
    });
  }
})();
