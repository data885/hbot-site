/* Konfigüratör ara sahnesinden gelindiyse sayfa ilk karede perdenin son hâliyle
   (koyu zemin) açılsın; main.js sahne hazır olunca bu örtüyü yavaşça kaldırır.
   Örtü takılı kalamaz: CSS kendi başına 2,4 sn sonra kaldırır.
   Satır içi script CSP'ye takıldığı için ayrı dosya; <head>'de, senkron. */
(function () {
  try {
    if (sessionStorage.getItem("hbotConfigIntroHandoff") === "1") {
      sessionStorage.removeItem("hbotConfigIntroHandoff");
      document.documentElement.classList.add("ci-handoff");
      return;
    }
    /* 04.12.2026 — doğrudan giriş (yer imi, arama, yenileme): eskiden sayfa
       önce açılıyor, 1,5-2 sn sonra karşılama perdesi tek karede üstüne
       biniyordu (ölçüldü: opaklık 0 -> 0,87 tek karede). Perde gösterilecekse
       sayfa ilk karede perdenin zemini ile açılsın; main.js perdeyi bu zeminin
       üstüne animasyonsuz koyar. */
    var force = /[?&]intro=1(&|$)/.test(location.search);
    if (!force) {
      if (sessionStorage.getItem("hbotConfigIntroSeen")) return;
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    }
    document.documentElement.classList.add("ci-pending");
  } catch (e) { /* depolama kapalı: örtü yok, sayfa normal açılır */ }
})();
