/* Google etiketleri (GA4 + Ads) başlatma — CSP script-src 'self' uyumu için
   satır-içi yerine harici dosya (satır-içi script CSP'de yasak ve bloklanıyordu).

   ÖNEMLİ: Consent Mode v2 varsayılanı "denied". Ziyaretçi çerez bandından
   onay verene kadar GA4 ve Ads hiçbir çerez yazmaz, kimlik verisi göndermez.
   Onay durumu localStorage'da tutulur; main.js içindeki çerez bandı
   (initCookieConsent) bu anahtarı yazar ve gtag'e "update" gönderir. */

window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }

window.HBOT_CONSENT_KEY = "hbot_cookie_consent_v1";

(function () {
  var stored = null;
  try { stored = localStorage.getItem(window.HBOT_CONSENT_KEY); } catch (e) { stored = null; }
  window.HBOT_CONSENT_STATE = stored === "granted" || stored === "denied" ? stored : null;

  /* Varsayılan: zorunlu olmayan her şey reddedilmiş. */
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    functionality_storage: "granted",
    security_storage: "granted",
    wait_for_update: 500
  });

  /* Daha önce onay verilmişse hemen yükselt (sayfa yüklenirken, banner beklemeden). */
  if (window.HBOT_CONSENT_STATE === "granted") {
    gtag("consent", "update", {
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
      analytics_storage: "granted"
    });
  }
})();

gtag("js", new Date());
gtag("config", "G-C4BP4KX9FC");
gtag("config", "G-KZ5Y39XS2F");
gtag("config", "AW-18410338370");

(function () {
  function fire(name, params) {
    try {
      if (typeof window.gtag === "function") window.gtag("event", name, params || {});
    } catch (e) {}
  }
  window.hbotTrackEvent = fire;

  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a") : null;
    if (!a) return;
    var href = (a.getAttribute("href") || "").toLowerCase();
    if (href.indexOf("wa.me") > -1 || href.indexOf("whatsapp") > -1) {
      fire("whatsapp_click", { link_url: href });
    } else if (href.endsWith(".pdf") || a.hasAttribute("download")) {
      fire("catalog_download", { link_url: href });
    } else if (href.indexOf("tel:") === 0) {
      fire("phone_click", { link_url: href });
    }
  });

  document.addEventListener("submit", function (ev) {
    var form = ev.target;
    if (!form || !form.tagName) return;
    if (form.id === "configuratorForm" || location.pathname.indexOf("konfigurator") > -1) {
      fire("configurator_submit", { page: location.pathname });
    } else if (form.id !== "roiCalcForm") {
      fire("generate_lead", { page: location.pathname });
    }
  });
})();
