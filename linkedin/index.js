(function () {
  'use strict';
  // Все кнопки уже ведут на https://t.me/aidialog (href в разметке).
  // Скрипт — страховка: гарантирует безопасные атрибуты внешних ссылок.
  var URL = 'https://t.me/aidialog';
  var links = document.querySelectorAll('a.btn, a.play');
  for (var i = 0; i < links.length; i++) {
    links[i].setAttribute('href', URL);
    links[i].setAttribute('target', '_blank');
    links[i].setAttribute('rel', 'noopener noreferrer');
  }
})();
