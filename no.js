// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
    {text: "HAY mi princesita hermosa",time:1},
  { text: "Lo que quería decirte es que:", time: 4 },
  { text: "Desde que nos conocemos, te has convertido en alguien indispensable para mí.", time: 6 },
  { text: "Eres una de las personas más maravillosas, auténticas y especiales que he conocido.", time: 10 },
  { text: "Por eso mismo, me duele tanto saber que fui yo quien causó este distanciamiento.", time: 16 },
  { text: "Sé que cometí un error, que mis palabras o acciones no fueron las correctas...", time: 24 },
  { text: "...y lamento profundamente haber lastimado tu corazón.", time: 34 },
  { text: "No me gusta ver este silencio entre nosotros, se siente un vacío enorme.", time: 27 },
  { text: "Extraño nuestras pláticas, tus risas y la tranquilidad que me da el saber que estás bien.", time: 32 },
  { text: "Tu confianza y tu bienestar significan el mundo entero para mí.", time: 38 },
  { text: "Sé que las disculpas no borran lo que pasó, ni espero que todo cambie mágicamente...", time: 43 },
  { text: "...pero quiero que sepas que mi arrepentimiento es completamente real y sincero.", time: 48 },
  { text: "Eres alguien que solo merece cuidado, respeto y momentos felices.", time: 53 },
  { text: "Prometo aprender de esto para no volver a fallarte de esta manera.", time: 58 },
  { text: "Gracias por tener la paciencia de leer esto, a pesar de todo.", time: 63 },
  { text: "De todo corazón, lo siento muchísimo. ¿Me perdonas?", time: 68 }
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);