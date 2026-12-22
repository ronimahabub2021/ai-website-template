/* Renders the site from config.js (+ admin localStorage overrides).
   Lead form opens WhatsApp/Gmail/mail with a prefilled brief.
   Nothing is sent automatically; the visitor presses send. */
(function () {
  "use strict";
  var OVERRIDE_KEY = "clientSiteConfigOverrideV1";
  var LEADS_KEY = "clientSiteLeadsV1";
  var cfg = window.SITE_CONFIG || {};
  try {
    var raw = localStorage.getItem(OVERRIDE_KEY);
    if (raw) cfg = deepMerge(cfg, JSON.parse(raw));
  } catch (e) { /* ignore broken override */ }

  function deepMerge(base, over) {
    if (Array.isArray(over) || typeof over !== "object" || over === null) return over;
    var out = Array.isArray(base) ? base.slice() : Object.assign({}, base);
    Object.keys(over).forEach(function (k) { out[k] = deepMerge(base ? base[k] : undefined, over[k]); });
    return out;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function el(id) { return document.getElementById(id); }
  var b = cfg.business || {}, hero = cfg.hero || {};

  document.title = (b.name || "Business") + " — " + (b.tagline || "");
  el("demoBar").textContent = b.demoNotice || "";
  el("demoBar").style.display = b.demoNotice ? "" : "none";
  el("logoText").textContent = b.logoText || "•";
  el("bizName").textContent = b.name || "";
  el("heroEyebrow").textContent = hero.eyebrow || "";
  el("heroTitle").textContent = hero.title || "";
  el("heroSubtitle").textContent = hero.subtitle || "";
  el("heroPrimary").textContent = hero.primaryCta || "Start a Project";
  el("heroSecondary").textContent = hero.secondaryCta || "See Services";
  el("heroTrust").textContent = hero.trustLine || "";
  el("footName").textContent = b.name || "";
  el("footTagline").textContent = b.tagline || "";
  el("footMeta").textContent = [b.address, b.hours, b.phoneDisplay, b.email].filter(Boolean).join(" · ");
  el("socialLinks").innerHTML = (cfg.socials || []).map(function (s) {
    return '<a href="' + esc(s.href) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a>";
  }).join(" · ");

  var wa = String(b.whatsapp || "").replace(/\D/g, "");
  function waLink(text) { return "https://wa.me/" + wa + "?text=" + encodeURIComponent(text); }
  el("floatWa").href = waLink("Hello " + (b.name || "") + ", I want to know more about your services.");
  el("contactChips").innerHTML =
    '<a href="' + esc(waLink("Hello, I want a quote.")) + '" target="_blank" rel="noopener">WhatsApp: ' + esc(b.phoneDisplay || wa) + "</a>" +
    '<a href="mailto:' + esc(b.email || "") + '">Email: ' + esc(b.email || "") + "</a>";

  el("servicesGrid").innerHTML = (cfg.services || []).map(function (s) {
    return '<article class="card"><div class="icon">' + esc(s.icon) + "</div><h3>" + esc(s.title) + "</h3><p class=\"muted\">" +
      esc(s.text) + "</p><ul>" + (s.points || []).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></article>";
  }).join("");

  el("packagesGrid").innerHTML = (cfg.packages || []).map(function (p) {
    return '<article class="card' + (p.featured ? " featured" : "") + '"><h3>' + esc(p.name) + '</h3><p class="price">' + esc(p.price) +
      '</p><p class="muted">' + esc(p.bestFor) + "</p><ul>" +
      (p.features || []).map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") +
      '</ul><a class="btn' + (p.featured ? "" : " btn-ghost") + '" href="#contact" data-package="' + esc(p.name) + '">Choose ' + esc(p.name) + "</a></article>";
  }).join("");

  el("feedbackGrid").innerHTML = (cfg.feedback || []).map(function (f) {
    return '<figure class="card"><blockquote>“' + esc(f.quote) + '”</blockquote><figcaption><strong>' +
      esc(f.name) + "</strong><br>" + esc(f.role) + "</figcaption></figure>";
  }).join("");

  el("processGrid").innerHTML = (cfg.process || []).map(function (p) {
    return '<article class="card"><div class="step">' + esc(p.step) + "</div><h3>" + esc(p.title) +
      '</h3><p class="muted">' + esc(p.text) + "</p></article>";
  }).join("");

  el("faqList").innerHTML = (cfg.faqs || []).map(function (f) {
    return "<details><summary>" + esc(f.q) + '</summary><p class="muted">' + esc(f.a) + "</p></details>";
  }).join("");

  var select = el("serviceSelect");
  select.innerHTML = (cfg.services || []).map(function (s) { return "<option>" + esc(s.title) + "</option>"; }).join("") +
    (cfg.packages || []).map(function (p) { return "<option>Package: " + esc(p.name) + "</option>"; }).join("") +
    "<option>Something else</option>";
  document.querySelectorAll("[data-package]").forEach(function (a) {
    a.addEventListener("click", function () { select.value = "Package: " + a.getAttribute("data-package"); });
  });

  var burger = el("burger"), nav = el("nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function () { nav.classList.remove("open"); });

  var form = el("leadForm"), status = el("formStatus");
  document.querySelectorAll("[data-send]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var d = new FormData(form);
      var name = String(d.get("name") || "").trim();
      var contact = String(d.get("contact") || "").trim();
      var message = String(d.get("message") || "").trim();
      if (!name || !contact || !message) {
        status.textContent = "Please fill name, contact and project details first.";
        return;
      }
      var brief = "New project brief\nName: " + name + "\nContact: " + contact +
        "\nNeed: " + d.get("service") + "\nTimeline: " + d.get("timeline") + "\nDetails: " + message;
      try { // local copy for admin leads list (this device only)
        var leads = JSON.parse(localStorage.getItem(LEADS_KEY) || "[]");
        leads.unshift({ at: new Date().toISOString(), name: name, contact: contact, service: String(d.get("service")), message: message });
        localStorage.setItem(LEADS_KEY, JSON.stringify(leads.slice(0, 100)));
      } catch (e) { /* storage unavailable */ }
      var mode = btn.getAttribute("data-send");
      if (mode === "whatsapp") window.open(waLink(brief), "_blank", "noopener");
      else if (mode === "gmail") window.open("https://mail.google.com/mail/?view=cm&fs=1&to=" +
        encodeURIComponent(b.email || "") + "&su=" + encodeURIComponent("Project brief — " + name) +
        "&body=" + encodeURIComponent(brief), "_blank", "noopener");
      else window.location.href = "mailto:" + (b.email || "") + "?subject=" +
        encodeURIComponent("Project brief — " + name) + "&body=" + encodeURIComponent(brief);
      status.textContent = "Opening your app with the brief filled in — press send there to deliver it.";
    });
  });

  // Optional analytics — loads only when an ID is set in config.js
  var an = cfg.analytics || {};
  if (an.gaMeasurementId) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(an.gaMeasurementId);
    document.head.appendChild(s);
  }
  if (an.plausibleDomain) {
    var p = document.createElement("script");
    p.defer = true;
    p.dataset.domain = an.plausibleDomain;
    p.src = "https://plausible.io/js/script.js";
    document.head.appendChild(p);
  }
})();
