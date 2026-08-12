console.log("SCRIPT CARGADO");
// ===============================
// V4 - REGALO PARA EGLAE ❤️
// ===============================

// ===== ESTRELLAS =====
for (let i = 0; i < 120; i++) {
  const estrella = document.createElement("div");
  estrella.className = "estrella";
  estrella.innerHTML = "✦";

  estrella.style.left = Math.random() * 100 + "vw";
  estrella.style.top = Math.random() * 100 + "vh";
  estrella.style.fontSize = (Math.random() * 12 + 8) + "px";
  estrella.style.animationDuration = (Math.random() * 3 + 1) + "s";

  document.body.appendChild(estrella);
}

// ===== CAPÍTULOS =====
const capitulos = [
  {
    titulo: "Capítulo I\nEl comienzo de nuestra historia",
    imagen: "img/carta1.png",
    duracion: 15000
  },
  {
    titulo: "Capítulo II\nLo que más amo de ti",
    imagen: "img/carta2.png",
    duracion: 15000
  },
  {
    titulo: "Capítulo III\nGracias por existir",
    imagen: "img/carta3.png",
    duracion: 15000
  },
  {
    titulo: "Capítulo IV\nAunque haya distancia...",
    imagen: "img/carta4.png",
    duracion: 15000
  },
  {
    especial: true
  },
  {
    titulo: "Capítulo VI",
    imagen: "img/carta6.png",
    duracion: 15000
  },
  {
    titulo: "Capítulo VII",
    imagen: "img/carta7.png",
    duracion: 15000
  },
  {
    titulo: "Capítulo VIII",
    imagen: "img/carta8.png",
    duracion: 15000
  },
  {
    titulo: "Capítulo IX",
    imagen: "img/carta9.png",
    duracion: 15000
  },
  {
    cumpleanos: true
  }
];

let actual = 0;

// ===== BOTÓN INICIO =====
document.getElementById("empezar").onclick = () => {
  document.getElementById("musica").play();
  document.getElementById("pantallaInicio").style.display = "none";
  document.getElementById("visor").style.display = "flex";

  mostrarCapitulo();
};

// ===============================
// MOSTRAR CAPÍTULOS
// ===============================
function mostrarCapitulo() {
  // Si ya terminaron todos
  if (actual >= capitulos.length) {
    finalizar();
    return;
  }

  // ===== CAPÍTULO ESPECIAL =====
  if (capitulos[actual].especial) {
    mostrarEspecial();
    return;
  }

  // ===== CAPÍTULO CUMPLEAÑOS =====
  if (capitulos[actual].cumpleanos) {
    mostrarCumpleanos();
    return;
  }

  document.getElementById("tituloCapitulo").innerHTML =
    capitulos[actual].titulo.replace("\n", "<br>");

  document.getElementById("imagenCarta").src =
    capitulos[actual].imagen;

  document.getElementById("visor").classList.remove("fade");
  void document.getElementById("visor").offsetWidth;
  document.getElementById("visor").classList.add("fade");

  setTimeout(() => {
    actual++;
    mostrarCapitulo();
  }, capitulos[actual].duracion);
}

// ===============================
// CAPÍTULO ESPECIAL
// ===============================
function mostrarEspecial() {
  document.getElementById("visor").style.display = "none";

  const especial = document.getElementById("especialMexico");
  especial.style.display = "flex";

  const frase = document.getElementById("fraseEspecial");
  frase.style.display = "block";
  frase.innerHTML = "Dicen que Perú y México están muy lejos...";

  document.getElementById("banderasEspecial").style.display = "flex";
  document.getElementById("cartaEspecial").style.display = "none";
  document.getElementById("continuarEspecial").style.display = "none";

  // Segunda frase
  setTimeout(() => {
    frase.innerHTML = "...pero para el corazón no existen fronteras. ❤️";
  }, 4000);

  // Mostrar carta
  setTimeout(() => {
    frase.style.display = "none";
    document.getElementById("cartaEspecial").style.display = "block";
  }, 8000);

  // Continuar automático
  setTimeout(() => {
    volverDelEspecial();
  }, 23000);
}

function volverDelEspecial() {
  document.getElementById("especialMexico").style.display = "none";
  document.getElementById("visor").style.display = "flex";

  actual++;
  mostrarCapitulo();
}

function finalizar() {
  document.getElementById("visor").innerHTML = `
    <h1>Gracias por leer todo esto ❤️</h1>
    <p style="margin-top:25px;font-size:28px;">
      Te amo muchísimo, Eglae.
    </p>
  `;
}

// ===============================
// 🎂 FINAL DE CUMPLEAÑOS
// ===============================
function mostrarCumpleanos() {
  document.getElementById("visor").style.display = "none";
  
  const especial = document.getElementById("especialMexico");
  if (especial) especial.style.display = "none";

  const cumple = document.getElementById("cumpleanosFinal");
  if (cumple) {
    cumple.classList.remove("oculto"); // Quitamos la clase que lo mantenía invisible
    cumple.style.display = "flex";
  }

  const mensaje = document.getElementById("cumpleanosMensaje");
  if (mensaje) {
    mensaje.innerHTML = `
      <p>
        Hoy es un día muy especial porque nació
        una persona que terminó convirtiéndose
        en alguien increíblemente importante para mí. ❤️
      </p>
      <p>
        Espero que este nuevo año de tu vida
        esté lleno de momentos bonitos,
        sueños cumplidos y muchísimas razones
        para sonreír.
      </p>
      <p>
        Feliz cumpleaños, mi niña. 🎂❤️
      </p>
    `;
  }
}

// Botón "Volver a empezar"
const btnVolver = document.getElementById("volverInicio");
if (btnVolver) {
  btnVolver.onclick = () => {
    location.reload(); // Recarga la página limpia desde el inicio
  };
}