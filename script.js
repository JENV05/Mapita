// Mostrar nombre en botón
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("nombreBtn").innerText = config.nombre;
});

// Intento de abrir
function intentarAbrir() {
    const nombre = prompt("¿Cómo te dicen?");

    if (!nombre) return;

    if (nombre.toLowerCase() === config.nombre.toLowerCase()) {
        iniciarAnimacion();
    } else {
        alert("Mmm... creo que esta carta no era para ti");
    }
}

// Mostrar sobre
function iniciarAnimacion() {
    document.querySelector(".start-btn").style.display = "none";

    const envelope = document.getElementById("envelope");
    envelope.classList.add("show");

    setTimeout(() => {
        abrirCarta();
    }, 800);
}

// Abrir carta
function abrirCarta() {
    const envelope = document.getElementById("envelope");
    envelope.classList.add("open");

    document.getElementById("titulo").innerText = config.titulo;
    document.getElementById("imagen").src = config.imagen;

    escribirTexto(config.mensaje);

    // música
    const audio = document.getElementById("musica");
    audio.src = config.musica;
    audio.play().catch(()=>{});

    crearCorazones();
}

// Máquina de escribir
function escribirTexto(texto) {
    let i = 0;
    const el = document.getElementById("mensaje");
    el.innerHTML = "";

    const intervalo = setInterval(() => {
        if (i < texto.length) {
            el.innerHTML += texto[i] === "\n" ? "<br>" : texto[i];
            i++;
        } else {
            clearInterval(intervalo);
        }
    }, config.velocidadTexto);
}

// Corazones fondo
function crearCorazones() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");

        const emojis = ["💖","💘","💕","💗"];
        heart.innerText = emojis[Math.floor(Math.random()*emojis.length)];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (Math.random() * 20 + 10) + "px";
        heart.style.animationDuration = (Math.random() * 3 + 2) + "s";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 5000);
    }, 250);
}