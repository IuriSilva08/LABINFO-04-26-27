//ficheiro de script

//ficheiro de script

(() => {
  'use strict';

  const forms = document.querySelectorAll('.needs-validation');

  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add('was-validated');
    });

    form.addEventListener('reset', () => {
      form.classList.remove('was-validated');
    });
  });
})();