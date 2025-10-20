// js/formulario.js
document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll("form");

  forms.forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();

      const inputs = form.querySelectorAll("input[required]");
      let valido = true;

      inputs.forEach(input => {
        if (!input.value.trim()) {
          valido = false;
          input.style.borderColor = "red";
        } else {
          input.style.borderColor = "green";
        }
      });

      if (valido) {
        // Mostra alerta de sucesso 
        mostrarAlerta("Formulário enviado com sucesso!", "sucesso");
        form.reset();
      } else {
        mostrarAlerta("Por favor, preencha todos os campos.", "erro");
      }
    });
  });
});
