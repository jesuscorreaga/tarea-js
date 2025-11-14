let numero = 0;
let intervalo = null;

function iniciarContador() {
  if (intervalo !== null) return; // Evita múltiples intervalos

  intervalo = setInterval(() => {
    numero++;
    document.getElementById("contador").textContent = numero;
  }, 1000);
}

function detenerContador() {
  clearInterval(intervalo);
  intervalo = null;
}
