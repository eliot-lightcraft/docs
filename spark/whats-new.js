// What's new: "Show fewer" at the end of a long list closes it and scrolls back to its "Show all" button (LCPA-43, Agreement 16).
// Mintlify runs this on every page, so it acts only on a click on a .wn-less link. Without it, the link still jumps to the list heading.
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.wn-less');
    var list = a && a.closest('details.wn-more');
    if (!list) return;
    e.preventDefault();
    e.stopPropagation();
    list.open = false;
    var button = list.querySelector('summary');
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    button.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' });
    button.focus({ preventScroll: true });
  }, true);
})();
