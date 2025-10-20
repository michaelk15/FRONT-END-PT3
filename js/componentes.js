// js/componentes.js
function mostrarAlerta(mensagem, tipo = "info") {
  const alerta = document.createElement("div");
  alerta.textContent = mensagem;
  alerta.className = `alerta ${tipo}`;

  document.body.appendChild(alerta);

  setTimeout(() => alerta.classList.add("visivel"), 10);
  setTimeout(() => alerta.classList.remove("visivel"), 3000);
  setTimeout(() => alerta.remove(), 3500);
}

// ======== ESTILOS INLINE  ========
const estilo = document.createElement("style");
estilo.textContent = `
  .alerta {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%) scale(0.9);
    padding: 14px 24px;
    border-radius: 8px;
    color: #fff;
    font-weight: 600;
    font-family: 'Poppins', sans-serif;
    opacity: 0;
    transition: all 0.4s ease;
    z-index: 9999;
  }
  .alerta.visivel {
    opacity: 1;
    transform: translateX(-50%) scale(1);
  }
  .alerta.sucesso { background-color: #2ecc71; }
  .alerta.erro { background-color: #e74c3c; }
  .alerta.info { background-color: #3498db; }
`;
document.head.appendChild(estilo);
