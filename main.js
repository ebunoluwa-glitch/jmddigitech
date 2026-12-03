// JMD DigiTech Global: site behaviour

(function () {
  "use strict";

  // Number used for the WhatsApp quote form (international format, no + or spaces)
  var WHATSAPP_NUMBER = "2347057336778";

  var navbar = document.getElementById("navbar");
  var menuToggle = document.getElementById("menuToggle");
  var navLinks = document.getElementById("navLinks");

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Navbar shadow after scrolling
  function onScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuToggle.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  menuToggle.addEventListener("click", function () {
    setMenu(!navLinks.classList.contains("open"));
  });

  navLinks.addEventListener("click", function (e) {
    if (e.target.tagName === "A") setMenu(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 820) setMenu(false);
  });

  // Contact form: validates, then opens WhatsApp with the message pre-filled
  var form = document.getElementById("contactForm");
  var formMsg = document.getElementById("formMsg");

  function showMsg(text, type) {
    formMsg.textContent = text;
    formMsg.className = "form-msg " + type;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var fields = ["name", "service", "message"];
    var firstBad = null;

    fields.forEach(function (id) {
      var el = document.getElementById(id);
      var bad = !el.value.trim();
      el.classList.toggle("invalid", bad);
      if (bad && !firstBad) firstBad = el;
    });

    var emailEl = document.getElementById("email");
    var emailVal = emailEl.value.trim();
    var emailBad = emailVal !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
    emailEl.classList.toggle("invalid", emailBad);
    if (emailBad && !firstBad) firstBad = emailEl;

    if (firstBad) {
      showMsg("Please fill in the highlighted fields.", "err");
      firstBad.focus();
      return;
    }

    var phone = document.getElementById("phone").value.trim();
    var lines = [
      "Hello JMD DigiTech Global,",
      "",
      "Name: " + document.getElementById("name").value.trim(),
      "Service needed: " + document.getElementById("service").value
    ];
    if (phone) lines.push("Phone: " + phone);
    if (emailVal) lines.push("Email: " + emailVal);
    lines.push("", document.getElementById("message").value.trim());

    var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener");

    showMsg("Opening WhatsApp so you can send your message. We’ll reply with a quote soon.", "ok");
    form.reset();
  });

  // Clear the red border as soon as someone starts fixing a field
  form.addEventListener("input", function (e) {
    e.target.classList.remove("invalid");
  });
})();
