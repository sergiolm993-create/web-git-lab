const msg = document.getElementById("msg");
const cta = document.getElementById("cta");
const year = document.getElementById("year");
const form = document.getElementById("form");
const formStatus = document.getElementById("formStatus");

year.textContent = new Date().getFullYear();

cta.addEventListener("click", () => {
  msg.textContent = "✅ ¡Botón funcionando! Ahora toca versionarlo con Git.";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  formStatus.textContent = "📨 Formulario simulado: mensaje enviado.";
});