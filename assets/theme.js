(function () {
  try {
    if (localStorage.getItem('gusul-theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();

document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.getElementById('toggle');
  if (!toggle) return;
  toggle.addEventListener('click', function () {
    document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem(
        'gusul-theme',
        document.documentElement.classList.contains('dark') ? 'dark' : 'light'
      );
    } catch (e) {}
  });
});
