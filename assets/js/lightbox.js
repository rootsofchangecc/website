// Click a photo in an album to see it large. Arrow keys / buttons move between photos, Esc closes.
(function () {
  var links = [], index = 0, box, img, count;
  function build() {
    box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = '<button class="lb-close" aria-label="Close">&times;</button>' +
      '<button class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
      '<img alt=""><button class="lb-next" aria-label="Next photo">&#8250;</button><p class="lb-count"></p>';
    document.body.appendChild(box);
    img = box.querySelector('img'); count = box.querySelector('.lb-count');
    box.querySelector('.lb-close').onclick = close;
    box.querySelector('.lb-prev').onclick = function (e) { e.stopPropagation(); show(index - 1); };
    box.querySelector('.lb-next').onclick = function (e) { e.stopPropagation(); show(index + 1); };
    box.onclick = function (e) { if (e.target === box) close(); };
  }
  function show(i) {
    index = (i + links.length) % links.length;
    img.src = links[index].href;
    img.alt = (links[index].querySelector('img') || {}).alt || '';
    count.textContent = (index + 1) + ' / ' + links.length;
  }
  function close() { box.classList.remove('open'); document.body.style.overflow = ''; }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-lightbox]');
    if (!a) return;
    e.preventDefault();
    if (!box) build();
    links = Array.prototype.slice.call(document.querySelectorAll('a[data-lightbox="' + a.getAttribute('data-lightbox') + '"]'));
    show(links.indexOf(a));
    box.classList.add('open'); document.body.style.overflow = 'hidden';
  });
  document.addEventListener('keydown', function (e) {
    if (!box || !box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
})();
