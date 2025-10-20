// ======== MENU  INTERATIVO ========

// Seleciona o botão e o menu
const menuToggle = document.getElementById("menu-toggle");
const nav = document.querySelector("nav");

// Alterna a visibilidade ao clicar
menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});


// ======== FORMULÁRIO - Validação e Feedback ========

// Seleciona os dois formulários da página
const formDoador = document.querySelector('form[aria-label="Formulário de doador"]');
const formVoluntario = document.querySelector('form[aria-label="Formulário de voluntário"]');

// Função para validar os campos de um formulário
function validarFormulario(form) {
  const inputs = form.querySelectorAll('input[required]');
  let valido = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      valido = false;
      input.style.borderColor = "red";
      input.classList.add("erro");
    } else {
      input.style.borderColor = "green";
      input.classList.remove("erro");
    }
  });

  return valido;
}

// Função para mostrar mensagens ao usuário
function exibirMensagem(texto, tipo = "sucesso") {
  const msg = document.createElement("div");
  msg.textContent = texto;
  msg.className = tipo === "sucesso" ? "alert-sucesso" : "alert-erro";
  document.body.appendChild(msg);

  setTimeout(() => {
    msg.remove();
  }, 3000);
}

// Estilo visual dos alertas
const estilo = document.createElement("style");
estilo.textContent = `
  .alert-sucesso, .alert-erro {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    padding: 12px 20px;
    color: #fff;
    border-radius: 8px;
    font-weight: 600;
    box-shadow: 0 3px 8px rgba(0,0,0,0.3);
    animation: fadeInOut 3s ease;
  }
  .alert-sucesso { background: #2ecc71; }
  .alert-erro { background: #e74c3c; }

  @keyframes fadeInOut {
    0% { opacity: 0; transform: translate(-50%, 20px); }
    10% { opacity: 1; transform: translate(-50%, 0); }
    90% { opacity: 1; transform: translate(-50%, 0); }
    100% { opacity: 0; transform: translate(-50%, 20px); }
  }
`;
document.head.appendChild(estilo);

// ======== Eventos ========

// Cadastro de doador
formDoador.addEventListener("submit", (e) => {
  e.preventDefault();

  if (validarFormulario(formDoador)) {
    exibirMensagem("Cadastro realizado com sucesso!", "sucesso");
    formDoador.reset();
  } else {
    exibirMensagem("Por favor, preencha todos os campos corretamente.", "erro");
  }
});

// Formulário do voluntário (bloqueado)
formVoluntario.addEventListener("submit", (e) => {
  e.preventDefault();
  exibirMensagem("Formulário de voluntário ainda não disponível.", "erro");
});
