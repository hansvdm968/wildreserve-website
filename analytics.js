"use strict";
(() => {
  const id = "G-8YMMLZ93NR";
  const key = "wildreserve-analytics-choice-v1";
  const anchors = new Set(["", "#", "#main", "#features", "#fieldwork", "#questions",
    "#download", "#windows-download", "#install", "#contact", "#privacy", "#website-privacy"]);
  const banner = document.getElementById("analytics-choice");
  const manage = document.getElementById("analytics-manage");
  const accept = document.getElementById("analytics-accept");
  const reject = document.getElementById("analytics-reject");
  if (!banner || !manage || !accept || !reject) return;

  let choice = null;
  let loaded = false;
  window["ga-disable-" + id] = true;
  const safePage = () => location.origin === "https://wildreserve.co.za" &&
    (location.pathname === "/" || location.pathname === "/index.html") &&
    !location.search && anchors.has(location.hash);
  try { choice = localStorage.getItem(key); } catch (_) {}
  if (choice !== "granted" && choice !== "denied") choice = null;

  function clearAnalyticsCookies() {
    document.cookie.split(";").map(c => c.trim().split("=")[0])
      .filter(n => n === "_ga" || n.startsWith("_ga_"))
      .forEach(n => {
        for (const domain of ["", "; Domain=wildreserve.co.za", "; Domain=.wildreserve.co.za"]) {
          document.cookie = n + "=; Max-Age=0; Path=/; SameSite=Lax; Secure" + domain;
        }
      });
  }

  function start() {
    if (loaded || choice !== "granted" || !safePage()) return;
    loaded = true;
    window["ga-disable-" + id] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag("consent", "default", {
      analytics_storage: "granted", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied"
    });
    gtag("js", new Date());
    gtag("config", id, {
      send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false, linker: { accept_incoming: false },
      cookie_expires: 15552000, cookie_update: false,
      page_location: "https://wildreserve.co.za/", page_referrer: "",
      page_title: "WildReserve"
    });
    gtag("event", "page_view", {
      page_location: "https://wildreserve.co.za/", page_referrer: "",
      page_title: "WildReserve"
    });
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.appendChild(script);
  }

  function save(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) {}
    banner.hidden = true;
    if (value === "granted") {
      start();
    } else {
      window["ga-disable-" + id] = true;
      clearAnalyticsCookies();
      if (loaded) location.reload();
    }
  }
  accept.addEventListener("click", () => save("granted"));
  reject.addEventListener("click", () => save("denied"));
  manage.addEventListener("click", () => {
    banner.hidden = false;
    reject.focus();
  });
  window.addEventListener("hashchange", () => {
    if (!safePage()) window["ga-disable-" + id] = true;
  });
  window.addEventListener("storage", e => {
    if (e.key === key && e.newValue !== "granted") {
      window["ga-disable-" + id] = true;
      if (loaded) location.reload();
    }
  });
  banner.hidden = choice !== null;
  if (choice === "denied") clearAnalyticsCookies();
  start();
})();

