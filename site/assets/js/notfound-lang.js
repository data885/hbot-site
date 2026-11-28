/* 404 sayfası: dil ve yön adres önekinden okunur. Sitenin güvenlik politikası satır içi betiği engellediği için ayrı dosyada. */
(function(){var m=(location.pathname||"").match(/^\/(en|ru|ar|es|pt|de)(\/|$)/i);var lang=m?m[1].toLowerCase():"tr";document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";})();
