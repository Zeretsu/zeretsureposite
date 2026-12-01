(function () {
  var Z = window.ZERETSU || {};
  var B = Z.business || {};
  var P = Z.products || {};
  function $all(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }

  // business details
  function get(k) {
    if (k.indexOf(".") > -1) { var a = k.split("."); return (Z[a[0]] || {})[a[1]]; }
    return B[k];
  }
  $all("[data-bind]").forEach(function (e) {
    var v = get(e.getAttribute("data-bind"));
    if (v) e.textContent = v;
  });
  $all("[data-if]").forEach(function (e) { if (!B[e.getAttribute("data-if")]) e.hidden = true; });
  $all("[data-mailto]").forEach(function (e) { if (B.email) e.href = "mailto:" + B.email; });

  // announcement bar
  var bar = document.querySelector(".bar");
  if (bar) { if (Z.announcement === "") bar.hidden = true; else if (Z.announcement) bar.querySelector("span").textContent = Z.announcement; }

  // products: pulled live from Stripe (/api/products). Scent pages match by Stripe product name or metadata "slug".
  var soon = document.documentElement.getAttribute("data-soon") || "soon/";
  function money(p) { return "£" + (p % 100 ? (p / 100).toFixed(2) : String(p / 100)); }
  function buy(a, item, original) {
    a.addEventListener("click", function (ev) {
      ev.preventDefault();
      if (a.dataset.busy) return; a.dataset.busy = "1"; a.textContent = "One moment…";
      fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ priceId: item.priceId, quantity: 1 }) })
        .then(function (r) { return r.json(); })
        .then(function (d) { if (d.url) { window.location.href = d.url; } else { throw new Error(d.error || "Couldn't start checkout. Please try again."); } })
        .catch(function (e) { a.textContent = original; delete a.dataset.busy; alert(e.message); });
    });
  }
  window.ZERETSU_PRODUCTS = fetch("/api/products").then(function (r) { return r.json(); }).then(function (d) { return d.products || []; }).catch(function () { return []; });
  window.ZERETSU_PRODUCTS.then(function (list) {
    var by = {}; list.forEach(function (p) { if (p.slug && !by[p.slug]) by[p.slug] = p; });
    $all("[data-cta]").forEach(function (a) {
      var item = by[a.getAttribute("data-cta")]; if (!item) return;
      var kind = a.getAttribute("data-kind"), sub = a.parentNode.querySelector(".sub");
      if (item.soldOut) { a.textContent = "Sold out"; a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); return; }
      a.href = "#";
      a.textContent = (kind === "text" ? "Buy" : "Buy now") + " · " + money(item.amount);
      if (sub) sub.hidden = true;
      buy(a, item, a.textContent);
    });
    $all("[data-price]").forEach(function (e) {
      var item = by[e.getAttribute("data-price")];
      if (item) { e.textContent = money(item.amount); e.hidden = false; }
    });
  });
  $all("[data-ingredients]").forEach(function (e) {
    var p = P[e.getAttribute("data-ingredients")] || {};
    if (p.ingredients) e.textContent = p.ingredients;
  });
  $all("[data-batch]").forEach(function (e) {
    var p = P[e.getAttribute("data-batch")] || {};
    if (!p.batch) { e.hidden = true; return; }
    e.innerHTML = "";
    var s = document.createElement("span"); s.textContent = "Batch " + p.batch; e.appendChild(s);
    if (p.batchSize) { var t = document.createElement("span"); t.textContent = p.batchSize + " bottles made"; e.appendChild(t); }
  });
  $all("[data-summary]").forEach(function (e) {
    var t = Z[e.getAttribute("data-summary")]; if (t) e.textContent = t;
  });

  // flip cards: tap to flip on touch screens
  $all(".flip").forEach(function (f) {
    f.addEventListener("click", function (ev) { if (ev.target.closest("a")) return; f.classList.toggle("on"); });
    f.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); f.classList.toggle("on"); } });
  });

  // forms
  $all("form[data-form]").forEach(function (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var kind = form.getAttribute("data-form");
      var endpoint = kind === "contact" ? Z.contactEndpoint : Z.waitlistEndpoint;
      var msg = form.querySelector(".msg");
      var data = new FormData(form);
      if (data.get("_gotcha")) return;
      function say(t) { if (msg) { msg.textContent = t; msg.classList.add("show"); } }
      if (!endpoint) {
        var body = kind === "contact"
          ? (data.get("message") || "") + "\n\n" + (data.get("name") || "")
          : "Please add me to the Zeretsu waitlist.\n" + (data.get("email") || "");
        var subj = kind === "contact" ? "Message from the Zeretsu site" : "Zeretsu waitlist";
        window.location.href = "mailto:" + (B.email || "") + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(body);
        return;
      }
      var btn = form.querySelector("button"); if (btn) btn.disabled = true;
      fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error("bad");
          form.reset();
          say(kind === "contact" ? "Thank you. We’ll reply as soon as we can." : "You’re on the list.");
        })
        .catch(function () { say("Something went wrong. Please email " + (B.email || "us") + " instead."); })
        .then(function () { if (btn) btn.disabled = false; });
    });
  });

  var y = document.getElementById("y"); if (y) y.textContent = new Date().getFullYear();
})();
