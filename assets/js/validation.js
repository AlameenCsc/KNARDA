// Simple form validation for any <form class="validate">
(function () {
  function showError(input, message) {
    let error = input.parentElement.querySelector('.error');
    if (!error) {
      error = document.createElement('div');
      error.className = 'error';
      input.parentElement.appendChild(error);
    }
    error.textContent = message;
    input.classList.add('invalid');
  }

  function clearError(input) {
    const error = input.parentElement.querySelector('.error');
    if (error) error.remove();
    input.classList.remove('invalid');
  }

  function validateField(input) {
    clearError(input);

    if (input.hasAttribute('required') && !input.value.trim()) {
      showError(input, 'This field is required');
      return false;
    }

    const pattern = input.getAttribute('pattern');
    if (pattern && input.value.trim()) {
      const regex = new RegExp(pattern);
      if (!regex.test(input.value.trim())) {
        showError(input, 'Invalid format');
        return false;
      }
    }

    return true;
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('form.validate').forEach(form => {
      const inputs = form.querySelectorAll('input, textarea, select');

      // On-the-fly validation
      inputs.forEach(input => {
        input.addEventListener('input', () => validateField(input));
      });

      // On submit
      form.addEventListener('submit', function (e) {
        let valid = true;
        inputs.forEach(input => {
          if (!validateField(input)) valid = false;
        });
        if (!valid) {
          e.preventDefault();
          form.querySelector('.error')?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  });
})();
