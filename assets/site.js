// Vinyasvastha Site 2 – menu, home slideshow, video, photo viewer and contact form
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

  // Home slideshow: slow cross-fade every 6 seconds, with dots and a pause button.
  var hero = document.querySelector(".hero-slides");
  if (hero) {
    var slides = hero.querySelectorAll(".hero-photo");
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
      timer = setInterval(function () { show(at + 1); }, 6000);
      pause.textContent = pause.getAttribute("data-pause");
      pause.setAttribute("aria-pressed", "false");
    };
    pause.addEventListener("click", function () { if (timer) stop(); else play(); });
    dots.forEach(function (d, k) {
      d.addEventListener("click", function () { show(k); if (timer) play(); });
    });
    if (reduce) stop(); else play();
  }

  // Home video: plays muted while on screen, pauses when scrolled away.
  var fv = document.querySelector("video[data-autoplay]");
  if (fv && !reduce && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { var p = fv.play(); if (p && p.catch) p.catch(function () {}); }
        else fv.pause();
      });
    }, { threshold: 0.4 }).observe(fv);
  }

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
