var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");
// Seleccionamos el nuevo elemento de imagen
var lyricImage = document.querySelector("#lyric-image"); 

// Array actualizado con la propiedad 'image' en las líneas que desees
var lyricsData = [
  {text: "SE QUE UNO DE TUS CANTANTES FAVORITOS ES JOJI, POR ESO HICE ESTO PARA TI, MIRALO COMPLETO",time:1},
    { text: "ESPERA...", time: 3},
  { text: "OTRO POQUITO...", time: 5 },
  { text: "YA CASI...", time: 10 },
  { text: "YA MISMITO...", time: 15 },
  { text: "TE AMO CON TODAS MIS FUERZAS SEÑORITA HERMOSA ",time:19 },
  { text: "I don't want a friend", time: 21.5 },
  { text: "I want my life in two", time: 25.5 },

  { text: "Waiting to get there", time: 30.5 },
  { text: "Waiting for you (just one more night)", time: 35.5 },
 
  { text: "When I'm around slow dancing in the dark", time: 45.5 },
  { text: "Don't follow me, you'll end up in my arms", time: 50.5 },
  { text: "You done made up your mind", time: 55.5 },
  { text: "I don't need no more signs", time: 57.5 },
  { text: "Can you?", time: 60.5 },
  { text: "Can you?", time: 64.5 },
  { text: "Give me reasons we should be complete", time: 67.5 },
  { text: "You should be with him, I can't compete", time: 72.5 },
  { text: "You looked at me like I was someone else, oh well", time: 77.5 },
  { text: "Can't you see?", time: 84.5 },
  { text: "I don't wanna slow dance (I don't want to slow dance)", time: 90.5 },
  { text: "In the dark, dark", time: 96.5 },
  { text: "When you gotta run", time: 108.5 },
  { text: "Just hear my voice in you (my voice in you)", time: 111.5 },
  { text: "Shutting me out, you (shutting me out)", time: 116.5 },
  { text: "Doing so great, you (so great, so great)", time: 122.5 },
  { text: "Used to be the one (used to be the one)", time: 130.5 },
  { text: "To hold you when you fall, yeah, yeah, yeah (when you fall, when you fall)", time: 133.5 },
  { text: "I don't fuck with your tone (I don't fuck with your tone)", time: 138.5 },
  { text: "I don't wanna go home (I don't wanna go home)", time: 141.5 },
  { text: "Can it be one night?", time: 144.5 },
  { text: "Can you?", time: 147.5 },
  { text: "Can you?", time: 150.5 },
  { text: "Give me reasons we should be complete", time: 153.5 },
  { text: "You should be with him, I can't compete", time: 158.5 },
  { text: "You looked at me like I was someone else, oh well", time: 164.5 },
  { text: "Can't you see?", time: 189 },
  { text: "I don't wanna slow dance (I don't want to slow dance)", time: 192 },
  { text: "In the dark, dark", time: 198 },
  { text: "In the dark, dark", time: 204 }
];

var lastIndex = -1;

function updateLyrics() {
  var time = audio.currentTime; 

  var currentLineIndex = -1;
  for (var i = 0; i < lyricsData.length; i++) {
    if (time >= lyricsData[i].time) {
      currentLineIndex = i;
    } else {
      break; 
    }
  }

  if (currentLineIndex !== -1) {
    // Si pasaron más de 5 segundos, borramos letra E imagen
    if (time > lyricsData[currentLineIndex].time + 5) {
      lyrics.style.opacity = 0;
      lyrics.innerHTML = "";
      
      // Ocultar imagen
      if (lyricImage) lyricImage.style.display = "none"; 
      
      lastIndex = -1;
    } 
    // Si cambiamos de línea, actualizamos texto e imagen
    else if (currentLineIndex !== lastIndex) {
      lyrics.innerHTML = lyricsData[currentLineIndex].text;
      lyrics.style.opacity = 1;
      
      // CONTROL DE LA IMAGEN
      if (lyricImage) {
        if (lyricsData[currentLineIndex].image) {
          lyricImage.src = lyricsData[currentLineIndex].image;
          lyricImage.style.display = "block"; // Muestra la imagen si existe
        } else {
          lyricImage.style.display = "none"; // La oculta si esta línea no tiene imagen
        }
      }

      lastIndex = currentLineIndex;
    }
  } else {
    // Al inicio de la canción, limpiar todo
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
    if (lyricImage) lyricImage.style.display = "none";
    lastIndex = -1;
  }
}

// Bucle de sincronización de alta precisión
function syncLoop() {
  updateLyrics();
  requestAnimationFrame(syncLoop);
}

// Iniciamos el bucle
requestAnimationFrame(syncLoop);
