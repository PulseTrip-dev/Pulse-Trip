/* Pulse Trip - shared JavaScript (vanilla, no dependencies).
   CONFIG: fill these in ONLY once real, tested business details exist.
   Leave empty strings to keep placeholders. Never invent contact details. */
var CONFIG = {
  whatsappNumber: "", // international format digits only, e.g. "919XXXXXXXXX"
  email: ""           // e.g. "hello@yourdomain.com"
};

(function () {
  "use strict";

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  // Enquiry form: validate, then hand off. Nothing is sent or stored.
  var form = document.getElementById("enquiry-form");
  if (!form) return;
  var box = document.getElementById("handoff");
  var out = document.getElementById("handoff-text");
  var actions = document.getElementById("handoff-actions");
  var note = document.getElementById("handoff-note");

  function setErr(id, msg) {
    var el = document.getElementById(id + "-err");
    var input = document.getElementById(id);
    if (el) el.textContent = msg || "";
    if (input) { if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid"); }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = {
      name: form.name.value.trim(),
      country: form.country.value.trim(),
      method: form.method.value,
      interest: form.interest.value,
      message: form.message.value.trim()
    };
    var ok = true, first = null;
    function check(id, bad, msg) {
      setErr(id, bad ? msg : "");
      if (bad) { ok = false; if (!first) first = document.getElementById(id); }
    }
    check("name", !v.name, "Please enter your name.");
    check("country", !v.country, "Please enter your country.");
    check("method", !v.method, "Please choose a contact method.");
    check("interest", !v.interest, "Please choose an area of interest.");
    check("consent", !form.consent.checked, "Please confirm to continue.");
    if (!ok) { first.focus(); box.hidden = true; return; }

    var text = "Hello Pulse Trip,\n\nName: " + v.name + "\nCountry: " + v.country +
      "\nPreferred contact: " + v.method + "\nArea of interest: " + v.interest +
      (v.message ? "\nMessage: " + v.message : "") +
      "\n\n(I have not included medical records or passport details.)";
    out.textContent = text;
    actions.innerHTML = "";
    var available = false;

    if (CONFIG.whatsappNumber) {
      var wa = document.createElement("a");
      wa.className = "btn"; wa.target = "_blank"; wa.rel = "noopener";
      wa.href = "https://wa.me/" + encodeURIComponent(CONFIG.whatsappNumber) + "?text=" + encodeURIComponent(text);
      wa.textContent = "Open WhatsApp"; actions.appendChild(wa); available = true;
    }
    if (CONFIG.email) {
      var em = document.createElement("a");
      em.className = "btn btn-ghost";
      em.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Enquiry via Pulse Trip website") + "&body=" + encodeURIComponent(text);
      em.textContent = "Open email app"; actions.appendChild(em); available = true;
    }
    var copy = document.createElement("button");
    copy.type = "button"; copy.className = "btn btn-ghost"; copy.textContent = "Copy message";
    copy.addEventListener("click", function () {
      function done(m) { copy.textContent = m; setTimeout(function () { copy.textContent = "Copy message"; }, 2500); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done("Copied"); }, function () { done("Select and copy the text above"); });
      } else { done("Select and copy the text above"); }
    });
    actions.appendChild(copy);

    note.textContent = available
      ? "You must press Send in your own app. Pulse Trip receives nothing until you do."
      : "Pulse Trip's business WhatsApp and email are not published yet, so there is nothing to send to at present. Please check back soon. Nothing has been saved or sent.";
    box.hidden = false;
    box.focus();
  });
})();
