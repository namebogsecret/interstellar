// Подсказка «таблица прокручивается вбок» для узких экранов.
// Нет оверфлоу — нет подсказки; пользователь пролистал — подсказка гаснет.
// Текст двуязычный сразу (страницы переключают язык своим кодом, динамически
// вставленный [data-lang] они могут не подхватить).
(function () {
  'use strict';
  var SEL = '.tablewrap, .tscroll';
  var HINT = '⇆ swipe the table · листайте таблицу';
  function hintOf(box) {
    var h = box.previousElementSibling;
    return h && h.classList && h.classList.contains('hscroll-hint') ? h : null;
  }
  function update(box) {
    var overflow = box.scrollWidth > box.clientWidth + 2;
    var h = hintOf(box);
    if (overflow && !h && !box.__hsSeen) {
      h = document.createElement('div');
      h.className = 'hscroll-hint';
      h.setAttribute('aria-hidden', 'true');
      h.textContent = HINT;
      h.style.cssText = 'font-size:11px;color:#7fb3ff;margin:6px 0 3px;letter-spacing:.02em';
      box.parentNode.insertBefore(h, box);
      box.addEventListener('scroll', function () {
        box.__hsSeen = true;
        var x = hintOf(box); if (x) x.remove();
      }, { passive: true, once: true });
    } else if (!overflow && h) {
      h.remove();
    }
  }
  function all() { Array.prototype.forEach.call(document.querySelectorAll(SEL), update); }
  var timer = null;
  function soon() { clearTimeout(timer); timer = setTimeout(all, 120); }
  all();
  window.addEventListener('resize', soon);
  window.addEventListener('load', soon);
  if (window.MutationObserver) {
    new MutationObserver(soon).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }
})();
