(function () {
  var box = document.getElementById('article-list');
  if (!box) return;
  var list = window.ARTICLES || [];
  var limit = Number(box.getAttribute('data-limit'));
  if (limit) list = list.filter(function (a) { return a.url; }).slice(0, limit);
  box.innerHTML = list.map(function (a) {
    var tag = a.url ? 'a' : 'div';
    return '<' + tag + (a.url ? ' href="' + a.url + '"' : '') + ' class="article-card" data-category="' + a.category + '">' +
      '<div class="article-thumb ' + a.color + '"><span class="cat">' + a.label + '</span></div>' +
      '<div class="article-body"><div class="article-meta"><span>' + a.info + '</span></div>' +
      '<h3>' + a.title + '</h3><p>' + a.summary + '</p>' +
      '<span class="read-more">' + a.button + '</span></div></' + tag + '>';
  }).join('');
})();
