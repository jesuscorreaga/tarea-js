function contarVocales(){
  let palabra = prompt("Escribe una palabra: ");
  
  if(!palabra){
    document.getElementById("resultado").textContent = "No ingresaste una palabra.";
    return;
  }

  palabra = palabra.toLowerCase();
  let contador = 0;
  vocales = "aeiou";


  for(let i = 0; i < palabra.length; i++){
    if(vocales.includes(palabra[i])) {
      contador++;
    }
  }
  document.getElementById("resultado").textContent = "La palabra " + palabra + " " + " tiene " + contador + " vocal(es)."
}