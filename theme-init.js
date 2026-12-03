// apply saved theme and language before first paint
(function () {
  try {
    var d = document.documentElement;
    var t = localStorage.getItem('vb.theme');
    if (t === 'light' || t === 'dark') d.setAttribute('data-theme', t);
    if (localStorage.getItem('vb.lang') === 'hi') d.lang = 'hi';
  } catch (e) {}
})();
// an interrupted page-to-page transition rejects its promises; that is harmless
addEventListener('pagereveal', function (e) {
  var vt = e.viewTransition;
  if (vt) {
    if (vt.ready) vt.ready.catch(function () {});
    if (vt.finished) vt.finished.catch(function () {});
    if (vt.updateCallbackDone) vt.updateCallbackDone.catch(function () {});
  }
});
addEventListener('pageswap', function (e) {
  var vt = e.viewTransition;
  if (vt && vt.finished) vt.finished.catch(function () {});
  if (vt && vt.ready) vt.ready.catch(function () {});
});
