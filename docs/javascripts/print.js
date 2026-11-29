// Printimisel avatakse kõik kokkuvolditud plokid, pärast suletakse need, mis olid kinni.
(function () {
  var avatud = [];
  window.addEventListener('beforeprint', function () {
    avatud = [];
    document.querySelectorAll('details:not([open])').forEach(function (d) { d.open = true; avatud.push(d); });
  });
  window.addEventListener('afterprint', function () {
    avatud.forEach(function (d) { d.open = false; });
  });
})();
