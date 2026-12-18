// Menu helper: only one list open at a time, close on a click elsewhere, close with Esc.
(function () {
  var subs = function () { return document.querySelectorAll('details.sub, details.menu'); };
  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (!d.classList || !d.classList.contains('sub') || !d.open) return;
    d.closest('ul').querySelectorAll('details.sub[open]').forEach(function (o) { if (o !== d) o.open = false; });
  }, true);
  document.addEventListener('click', function (e) {
    subs().forEach(function (d) { if (d.open && !d.contains(e.target)) d.open = false; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = document.querySelectorAll('details.sub[open]');
    var d = open.length ? open[open.length - 1] : document.querySelector('details.menu[open]');
    if (!d) return;
    d.open = false;
    d.querySelector('summary').focus();
  });
})();
