// Pushpayan — site interactions
(function () {
  "use strict";

  // Shop WhatsApp number (country code + number, no symbols)
  var WA_NUMBER = "917004313323";

  // Mobile menu
  var toggle = document.querySelector(".nav__toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".nav__links a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Current year in footer
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // "Open now" status in the top bar (shop hours 10am–9pm, all days, IST)
  var status = document.querySelector("[data-open-status]");
  if (status) {
    var now = new Date();
    var istHour = (now.getUTCHours() + 5 + Math.floor((now.getUTCMinutes() + 30) / 60)) % 24;
    status.textContent = istHour >= 10 && istHour < 21 ? "Open now · until 9 pm" : "Closed now · opens 10 am";
  }

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Gallery filter
  var filters = document.querySelectorAll(".filter");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      var cat = btn.dataset.filter;
      document.querySelectorAll(".gallery figure").forEach(function (fig) {
        fig.classList.toggle("is-hidden", cat !== "all" && fig.dataset.cat !== cat);
      });
    });
  });

  // Lightbox
  var lb = document.querySelector(".lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img"), lbCap = lb.querySelector("p");
    document.querySelectorAll(".gallery figure").forEach(function (fig) {
      fig.addEventListener("click", function () {
        var img = fig.querySelector("img");
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt;
        lbCap.textContent = fig.querySelector("figcaption").textContent;
        lb.classList.add("is-open");
      });
    });
    var close = function () { lb.classList.remove("is-open"); };
    lb.querySelector("button").addEventListener("click", close);
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  // Pre-fill occasion from ?occasion= link (e.g. from Services page)
  var params = new URLSearchParams(window.location.search);
  var occ = params.get("occasion");
  var occSelect = document.getElementById("occasion");
  if (occ && occSelect) {
    Array.prototype.forEach.call(occSelect.options, function (o) { if (o.value === occ) occSelect.value = occ; });
  }

  // Order / enquiry form -> validated, then sent to the shop on WhatsApp
  var form = document.getElementById("enquiry-form");
  if (form) {
    var dateInput = document.getElementById("date");
    if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

    var rules = {
      name: function (v) { return v.trim().length >= 2 || "Please enter your name."; },
      phone: function (v) { return /^[6-9]\d{9}$/.test(v.replace(/\D/g, "").slice(-10)) || "Enter a valid 10-digit mobile number."; },
      occasion: function (v) { return v !== "" || "Please choose an occasion."; },
      message: function (v) { return v.trim().length >= 5 || "Tell us a little about what you need."; }
    };

    function check(field) {
      var input = form.elements[field];
      var result = rules[field](input.value);
      var wrap = input.closest(".field");
      wrap.classList.toggle("invalid", result !== true);
      wrap.querySelector(".error").textContent = result === true ? "" : result;
      return result === true;
    }

    Object.keys(rules).forEach(function (f) {
      form.elements[f].addEventListener("blur", function () { check(f); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = Object.keys(rules).map(check).every(Boolean);
      if (!ok) { form.querySelector(".invalid input, .invalid select, .invalid textarea").focus(); return; }

      var d = form.elements;
      var lines = [
        "Namaste Pushpayan! New enquiry from the website:",
        "Name: " + d.name.value.trim(),
        "Phone: " + d.phone.value.trim(),
        "Occasion: " + d.occasion.value,
        d.date.value ? "Needed on: " + d.date.value : "",
        d.delivery.value ? "Pick-up / delivery: " + d.delivery.value : "",
        d.budget.value ? "Budget: " + d.budget.value : "",
        "Details: " + d.message.value.trim()
      ].filter(Boolean);

      var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      document.querySelector(".form__success").classList.add("show");
      window.open(url, "_blank", "noopener");
      form.reset();
    });
  }
})();
