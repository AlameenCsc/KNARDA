// Toggle mobile navigation
document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');

  navToggle.addEventListener('click', function () {
    nav.classList.toggle('open');
  });

  // Close nav when clicking outside (mobile)
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
      nav.classList.remove('open');
    }
  });
});
