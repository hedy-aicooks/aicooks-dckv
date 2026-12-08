(function () {
  var bar = document.getElementById('project-filter');
  var rows = document.querySelectorAll('#project-table tbody tr');
  if (!bar || !rows.length) return;
  bar.addEventListener('click', function (event) {
    var btn = event.target.closest('.filter-btn');
    if (!btn) return;
    var filter = btn.getAttribute('data-filter');
    bar.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
    rows.forEach(function (row) {
      var match = filter === 'all' || row.getAttribute('data-cat') === filter;
      row.style.display = match ? '' : 'none';
    });
  });
})();
