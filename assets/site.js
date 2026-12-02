// Vinyasvastha Site 2 – menu, photo viewer and contact form
(function () {
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
  }

  // Photo viewer: any element with data-full opens the large picture.
  var box = document.querySelector(".lightbox");
  if (box && box.showModal) {
    var body = box.querySelector(".lightbox-body");
    document.querySelectorAll("[data-full]").forEach(function (el) {
      el.addEventListener("click", function () {
        var img = document.createElement("img");
        img.src = el.getAttribute("data-full");
        img.alt = el.querySelector("img") ? el.querySelector("img").alt : "";
        body.replaceChildren(img);
        box.showModal();
      });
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
