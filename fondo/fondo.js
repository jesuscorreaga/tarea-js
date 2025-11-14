function cambiarColor() {
  // Lista de colores aleatorios
  const colores = ["white", "black", "pink", "purple"];

  // Elegir un color al azar
  const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];

  // Cambiar el fondo de la página
  document.body.style.backgroundColor = colorAleatorio;
}
