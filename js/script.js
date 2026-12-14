/* Pulse Trip - shared JavaScript (vanilla, no dependencies).
   CONFIG: fill in ONLY once real, tested details exist. Leave "" to keep a feature off.
   Never invent contact details or links. */
var CONFIG = {
  whatsappNumber: "",   // digits only with country code, e.g. "919XXXXXXXXX"
  email: "",            // e.g. "hello@yourdomain.com"
  sheetEndpoint: "",    // Google Apps Script Web App URL (see google-apps-script/SETUP.md)
  instagramUrl: "",     // e.g. "https://www.instagram.com/yourpage"
  linkedinUrl: "",      // e.g. "https://www.linkedin.com/company/yourpage"
  facebookUrl: ""       // optional
};

(function () {
  "use strict";

  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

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
        nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus();
      }
    });
  }

  // Social links in footer (only those configured)
  var social = document.getElementById("social-links");
  if (social) {
    [["Instagram", CONFIG.instagramUrl], ["LinkedIn", CONFIG.linkedinUrl], ["Facebook", CONFIG.facebookUrl]].forEach(function (p) {
      if (!p[1]) return;
      var li = document.createElement("li"); var a = document.createElement("a");
      a.href = p[1]; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = p[0];
      li.appendChild(a); social.appendChild(li);
    });
    if (social.children.length) social.hidden = false;
  }

  // Floating WhatsApp button (only when a number is configured)
  var wa = document.getElementById("wa-float");
  if (wa && CONFIG.whatsappNumber) {
    wa.href = "https://wa.me/" + encodeURIComponent(CONFIG.whatsappNumber) + "?text=" + encodeURIComponent("Hello Pulse Trip, I have a question.");
    wa.hidden = false;
  }

  // Enquiry form
  var form = document.getElementById("enquiry-form");
  if (!form) return;
  var box = document.getElementById("handoff");
  var out = document.getElementById("handoff-text");
  var actions = document.getElementById("handoff-actions");
  var note = document.getElementById("handoff-note");
  var result = document.getElementById("result");
  var submitBtn = document.getElementById("submit-btn");
  var useSheet = !!CONFIG.sheetEndpoint;

  if (useSheet) {
    document.getElementById("form-notice").innerHTML =
      "<strong>Your enquiry will be sent to Pulse Trip when you press Submit.</strong> The details you enter are stored in a Google Sheet that only Pulse Trip can view (see the <a href=\"privacy-policy.html\">Privacy Policy</a>). You will see a confirmation only if it is received. <strong>Please do not enter medical records, diagnoses, passport details or payment information.</strong>";
    document.getElementById("consent-label").innerHTML =
      "I agree that Pulse Trip may store these details to reply to my enquiry, and I have not included sensitive information. <span aria-hidden=\"true\">*</span>";
    submitBtn.textContent = "Submit enquiry";
  }

  function setErr(id, msg) {
    var el = document.getElementById(id + "-err"); var input = document.getElementById(id);
    if (el) el.textContent = msg || "";
    if (input) { if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid"); }
  }

  function buildHandoff(v, text, showFail) {
    out.textContent = text; actions.innerHTML = ""; var available = false;
    if (CONFIG.whatsappNumber) {
      var wa2 = document.createElement("a"); wa2.className = "btn"; wa2.target = "_blank"; wa2.rel = "noopener";
      wa2.href = "https://wa.me/" + encodeURIComponent(CONFIG.whatsappNumber) + "?text=" + encodeURIComponent(text);
      wa2.textContent = "Open WhatsApp"; actions.appendChild(wa2); available = true;
    }
    if (CONFIG.email) {
      var em = document.createElement("a"); em.className = "btn btn-ghost";
      em.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Enquiry via Pulse Trip website") + "&body=" + encodeURIComponent(text);
      em.textContent = "Open email app"; actions.appendChild(em); available = true;
    }
    var copy = document.createElement("button"); copy.type = "button"; copy.className = "btn btn-ghost"; copy.textContent = "Copy message";
    copy.addEventListener("click", function () {
      function done(m) { copy.textContent = m; setTimeout(function () { copy.textContent = "Copy message"; }, 2500); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done("Copied"); }, function () { done("Select and copy the text above"); });
      } else { done("Select and copy the text above"); }
    });
    actions.appendChild(copy);
    note.textContent = showFail
      ? "Your enquiry could not be submitted, so it has NOT been received. " + (available ? "You can send it yourself using the buttons above." : "Please copy the message and try again later.")
      : (available ? "You must press Send in your own app. Pulse Trip receives nothing until you do."
        : "Pulse Trip's business WhatsApp and email are not published yet, so there is nothing to send to at present. Please check back soon. Nothing has been saved or sent.");
    box.hidden = false; box.focus();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = { name: form.elements["name"].value.trim(), country: form.elements["country"].value.trim(), method: form.elements["method"].value, interest: form.elements["interest"].value, message: form.elements["message"].value.trim() };
    var ok = true, first = null;
    function check(id, bad, msg) { setErr(id, bad ? msg : ""); if (bad) { ok = false; if (!first) first = document.getElementById(id); } }
    check("name", !v.name, "Please enter your name.");
    check("country", !v.country, "Please enter your country.");
    check("method", !v.method, "Please choose a contact method.");
    check("interest", !v.interest, "Please choose an area of interest.");
    check("consent", !form.elements["consent"].checked, "Please confirm to continue.");
    box.hidden = true; result.hidden = true;
    if (!ok) { first.focus(); return; }
    if (form.elements["website"] && form.elements["website"].value) { return; } // spam trap

    var text = "Hello Pulse Trip,\n\nName: " + v.name + "\nCountry: " + v.country + "\nPreferred contact: " + v.method +
      "\nArea of interest: " + v.interest + (v.message ? "\nMessage: " + v.message : "") +
      "\n\n(I have not included medical records or passport details.)";

    if (!useSheet) { buildHandoff(v, text, false); return; }

    submitBtn.disabled = true; submitBtn.textContent = "Submitting...";
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 20000);
    fetch(CONFIG.sheetEndpoint, { method: "POST", body: JSON.stringify(v), signal: controller.signal, redirect: "follow" })
      .then(function (r) { if (!r.ok) throw new Error("http"); return r.json(); })
      .then(function (j) {
        if (!j || j.ok !== true) throw new Error("rejected");
        form.reset();
        result.className = "handoff ok";
        result.innerHTML = "<h3>Enquiry received</h3><p>Thank you. Pulse Trip has received your enquiry and will contact you using your preferred method. This is not medical advice and does not guarantee any service.</p>";
        result.hidden = false; result.focus();
      })
      .catch(function () { buildHandoff(v, text, true); })
      .then(function () { clearTimeout(timer); submitBtn.disabled = false; submitBtn.textContent = "Submit enquiry"; });
  });
})();
