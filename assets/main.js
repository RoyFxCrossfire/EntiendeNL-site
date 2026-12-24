// Decoración de Navidad: se apaga sola el 1 de enero de 2027.
// index.html y precios.html repiten esta fecha en su <head> para elegir la foto.
var NAVIDAD_HASTA = new Date(2027, 0, 1);

document.addEventListener('DOMContentLoaded', function () {
if (new Date() >= NAVIDAD_HASTA) return;
var header = document.querySelector('header.site');
if (!header) return;
document.documentElement.classList.add('navidad');
var colors = ['#AE1C28', '#E0A526', '#2E7D4F', '#21468B'];
var i = 0;
var bulbs = '';
var wire = 'M0 4';
for (var x = 0; x < 2560; x += 80) {
wire += ' Q' + (x + 40) + ' 20 ' + (x + 80) + ' 4';
[[x + 20, 15], [x + 60, 15]].forEach(function (p) {
bulbs += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + colors[i++ % 4] + '"/>';
});
}
header.insertAdjacentHTML('afterend',
'<div class="xmas-greeting">🎄 Feliz Navidad y próspero 2027 de parte de EntiendeNL</div>' +
'<svg class="xmas-lights" viewBox="0 0 2560 30" preserveAspectRatio="xMidYMin slice" aria-hidden="true">' +
'<path d="' + wire + '" fill="none" stroke="#15305F" stroke-width="1.5"/>' + bulbs + '</svg>');
});

document.addEventListener('DOMContentLoaded', function () {
var toggle = document.querySelector('.menutoggle');
var links = document.querySelector('.navlinks');
if (toggle && links) {
toggle.addEventListener('click', function () {
links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
links.style.flexDirection = 'column';
links.style.position = 'absolute';
links.style.top = '64px';
links.style.left = '0';
links.style.right = '0';
links.style.background = 'var(--paper)';
links.style.padding = '16px 24px';
links.style.borderBottom = '1px solid var(--line)';
links.style.gap = '14px';
});
}
});

function categoryLabel(cat) {
var map = { nederland: 'Países Bajos', europa: 'Europa', regulacion: 'Regulación', trabajo: 'Trabajo y derechos', curacao: 'Curazao' };
return map[cat] || cat;
}

function renderNewsItem(article, compact) {
var div = document.createElement('div');
div.className = compact ? 'card' : 'newsitem';
var tagHtml = '<span class="tag' + (article.category === 'regulacion' ? ' stamped' : '') + '">' + categoryLabel(article.category) + '</span>';
var titleTag = compact ? 'h3' : 'h3';
div.innerHTML =
tagHtml +
'<' + titleTag + '>' + article.title + '</' + titleTag + '>' +
'<p>' + article.summary + '</p>' +
'<a class="source' + (compact ? ' readmore' : '') + '" href="' + article.source_url + '" target="_blank" rel="noopener">Leer en ' + article.source + ' \u2192</a>' +
'<div class="news-meta">' + article.date + '</div>';
return div;
}

function loadNews(targetId, opts) {
opts = opts || {};
var target = document.getElementById(targetId);
if (!target) return;
fetch('assets/news_data.json')
.then(function (r) { return r.json(); })
.then(function (data) {
var articles = data.articles || [];
if (opts.limit) articles = articles.slice(0, opts.limit);
renderList(articles, target, opts.compact);
if (opts.filterable) setupFilters(data.articles || [], target);
})
.catch(function () {
target.innerHTML = '<p style="color:var(--ink-soft)">No se pudo cargar el resumen de noticias en este momento.</p>';
});
}

function renderList(articles, target, compact) {
target.innerHTML = '';
var empty = document.getElementById('news-empty');
if (!articles.length) {
if (empty) empty.style.display = 'block';
return;
}
if (empty) empty.style.display = 'none';
articles.forEach(function (a) { target.appendChild(renderNewsItem(a, compact)); });
}

function setupFilters(allArticles, target) {
var buttons = document.querySelectorAll('.filterbtn');
buttons.forEach(function (btn) {
btn.addEventListener('click', function () {
buttons.forEach(function (b) { b.classList.remove('active'); });
btn.classList.add('active');
var cat = btn.getAttribute('data-cat');
var filtered = cat === 'todas' ? allArticles : allArticles.filter(function (a) { return a.category === cat; });
renderList(filtered, target, false);
});
});
}
