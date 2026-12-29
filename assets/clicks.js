/* ============================================================
   The Gathering CTX - Click tracking (Google Analytics 4)
   Loaded by /assets/site.js on every shared-shell page.

   Events sent:
     site_click     any link or button not listed below
     text_click     sms: links          call_click   tel: links
     email_click    mailto: links       directions_click  Google Maps links
     site_form_submit   a form was submitted (an attempt, not a confirmed success)
   Each carries link_text, link_url (no query string) and
   link_id = where on the page it was: header, menu, sticky-bar, footer or body.

   Never reads what a visitor types. Not loaded in the Kids Zone.
   Only the live domain sends data; previews show an on-screen note instead.
   ============================================================ */
(function () {
  "use strict";
  if (window.__gctxClicks) return;
  window.__gctxClicks = true;

  var LIVE = /^(www\.)?gatheringctx\.org$/.test(location.hostname);

  function clean(s) {
    return String(s || "").replace(/\s+/g, " ").trim().slice(0, 100);
  }

  function area(el) {
    if (el.closest(".mob-bar")) return "sticky-bar";
    if (el.closest("#nav-mobile-menu, #mob-menu")) return "menu";
    if (el.closest("#site-header, nav")) return "header";
    if (el.closest("#site-footer, footer")) return "footer";
    return "body";
  }

  function label(el) {
    var img = el.querySelector("img[alt]");
    return clean(el.getAttribute("aria-label") || el.textContent || (img && img.alt) || el.id || "(no label)");
  }

  function send(name, data) {
    if (LIVE) {
      if (typeof window.gtag === "function") window.gtag("event", name, data);
    } else {
      note(name + ": " + data.link_text + " [" + data.link_id + "]");
    }
  }

  function note(text) {
    var n = document.getElementById("click-note");
    if (!n) {
      n = document.createElement("div");
      n.id = "click-note";
      n.style.cssText = "position:fixed;left:12px;bottom:76px;z-index:9999;max-width:80vw;padding:10px 14px;background:#0a0a0a;color:#f5f0e8;border:1px solid #c8a96e;font:14px 'Nunito Sans',sans-serif;pointer-events:none";
      document.body.appendChild(n);
    }
    n.textContent = "Preview only. Would record " + text;
  }

  // Capture phase, so a page script that stops the click cannot hide it.
  document.addEventListener("click", function (e) {
    var el = e.target && e.target.closest && e.target.closest("a[href], button, [role=button]");
    if (!el) return;
    // Submit buttons are counted by the submit listener below.
    if (el.tagName === "BUTTON" && el.form && el.type === "submit") return;

    var href = el.getAttribute("href") || "";
    var url = "", name = "site_click";
    if (/^sms:/i.test(href)) name = "text_click";
    else if (/^tel:/i.test(href)) name = "call_click";
    else if (/^mailto:/i.test(href)) name = "email_click";
    else if (/^https?:\/\/(maps\.google\.|maps\.app\.goo\.gl|(www\.)?google\.[a-z.]+\/maps)/i.test(href)) name = "directions_click";
    if (href) url = (name === "site_click" || name === "directions_click" ? el.href : href).split(/[?#&]/)[0];

    send(name, { link_text: label(el), link_url: url, link_id: area(el) });
  }, true);

  document.addEventListener("submit", function (e) {
    var f = e.target;
    send("site_form_submit", {
      link_text: clean(f.getAttribute("name") || f.getAttribute("id") || "form"),
      link_url: location.origin + location.pathname,
      link_id: area(f)
    });
  }, true);
})();
