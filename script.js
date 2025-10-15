// 💞 Partículas flotando
function crearParticula() {
  const particula = document.createElement("div");
  particula.classList.add("particula");
  const emojis = ["💖", "💘", "💜", "🎀", "🦄", "✨", "🌸", "💐"];
  particula.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
  particula.style.left = Math.random() * 100 + "vw";
  particula.style.animationDuration = (Math.random() * 3 + 5) + "s";
  document.body.appendChild(particula);
  setTimeout(() => particula.remove(), 8000);
}
setInterval(crearParticula, 600);

// 🎁 Mensaje sorpresa
function mostrarMensaje() {
  const mensaje = document.getElementById("secreto");
  if (mensaje) {
    mensaje.style.display = "block";
    setTimeout(() => {
      mensaje.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  }
}

// 🖼️ Modal de galería
function abrirModal(elemento) {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modal-img");
  const img = elemento.querySelector("img");
  
  if (modal && modalImg && img) {
    modal.classList.add("active");
    modalImg.src = img.src;
  }
}

function cerrarModal() {
  const modal = document.getElementById("modal");
  if (modal) {
    modal.classList.remove("active");
  }
}

// Cerrar modal con tecla ESC
document.