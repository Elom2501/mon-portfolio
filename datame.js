document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contactForm');
  var formMsg = document.getElementById('formMsg');

  if (!form || !formMsg) return;

  form.addEventListener('submit', function(event) {
    event.preventDefault();
    // Ajoutez ici le traitement du formulaire
    formMsg.textContent = 'Formulaire soumis !';
  });
});
