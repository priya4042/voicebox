// apply saved theme and language before first paint
(function () {
  try {
    var d = document.documentElement;
    var t = localStorage.getItem('vb.theme');
    if (t === 'light' || t === 'dark') d.setAttribute('data-theme', t);
    if (localStorage.getItem('vb.lang') === 'hi') d.lang = 'hi';
  } catch (e) {}
})();
