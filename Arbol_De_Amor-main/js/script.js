

//© Zero - Código libre no comercial

// ===============================================
// === FUNCIÓN PARA INICIAR LA MÚSICA (NUEVO CÓDIGO) ===
// ===============================================
let musicStarted = false;

function tryStartMusic() {
    // Si la música ya se inició, salimos
    if (musicStarted) return; 

    const bgMusic = document.getElementById('bg-music');
    
    // Configuramos el volumen y el loop (para que se repita)
    bgMusic.volume = 0.7;
    bgMusic.loop = true; 
    
    // Intenta reproducir la música
    bgMusic.play()
        .then(() => {
            // Si funciona, marcamos que ya inició y removemos los detectores de clic
            musicStarted = true;
            console.log("Música iniciada correctamente.");
            document.removeEventListener('click', tryStartMusic);
            document.removeEventListener('touchstart', tryStartMusic);
        })
        .catch(error => {
            // Si falla (bloqueo del navegador), el usuario debe interactuar de nuevo
            console.error("Autoplay bloqueado.", error);
        });
}

// ===============================================
// === FUNCIÓN PRINCIPAL DE LA SECUENCIA DEL ÁRBOL ===
// ===============================================

// Función que ejecuta la secuencia después de un breve retraso
function startTreeSequence() {
    const container = document.getElementById('tree-container');
    const treeImage = document.getElementById('tree-image');
    
    // 💥 1. PASO CLAVE: Forzar que el contenedor inicie invisible (anula conflictos CSS)
    container.style.opacity = '0'; 

    // 2. Después de una pequeña pausa (simula el tiempo de "dibujo")
    setTimeout(() => {

        // 💥 ESTO ACTIVA EL FADE-IN (TRANSICIÓN DE OPACIDAD)
        container.classList.add('visible'); 

        // Mueve y agranda la imagen del árbol
        container.classList.add('move-and-scale');

        // Mostrar el texto de dedicatoria
        setTimeout(() => {
            showDedicationText();
            startFloatingObjects();
            showCountdown();
        }, 1200); //Tiempo para agrandar la imagen
        
    }, 1500); // 1.5 segundos de "simulación de animación"
}

// Efecto máquina de escribir para el texto de dedicatoria (seguidores)
function getURLParam(name) {
    const url = new URL(window.location.href);
    return url.searchParams.get(name);
}

function showDedicationText() { //seguidores
    let text = getURLParam('text');
    if (!text) {
        text = `Para el amor de mi vida:\n\nSé que has tenido un día agotador, y que la rutina del trabajo a veces te roba hasta la última gota de energía. Descansa. Yo estoy aquí.

Quiero que sepas que cada hora que inviertes, cada obstáculo que superas en tu día, no pasa desapercibido. Eres dueña de una fuerza, una ética y un compromiso que admiro profundamente. Verte tan dedicada a lo tuyo es una de las cosas que más me enamoran de ti.

A veces te miro y me pregunto: ¿Cómo tengo tanta suerte? Me siento el hombre más afortunado del mundo de compartir mi vida con una mujer tan trabajadora, apasionada y real.

Por cierto, si estás leyendo esto con la voz de José José de fondo, no es casualidad. Puse una de sus canciones porque sé que es tu favorita. Nunca pasan desapercibidas las cosas que te hacen feliz, y lo que a ti te alegra, a mí me hace el doble de feliz con el simple hecho de verte sonreír.

Y si en algún momento la duda te asalta, o si esa voz tonta intenta decirte que no eres suficiente, vuelve a leer esto.

Frente a mis ojos, eres la mujer perfecta. No por ser impecable, sino porque eres valiente al mostrar tus grietas, honesta con tus miedos y resiliente en tu esfuerzo. Tu capacidad para seguir adelante, incluso cuando estás cansada, es un acto de amor propio que me inspira cada mañana.

No tienes que demostrarle nada a nadie, y menos a ti misma. Ya eres mi certeza más grande.

Te amo infinitamente`;  } else {
        text = decodeURIComponent(text).replace(/\\n/g, '\n');
    }
    const container = document.getElementById('dedication-text');
    container.classList.add('typing');
    let i = 0;
    function type() {
        if (i <= text.length) {
            container.textContent = text.slice(0, i);
            i++;
            container.scrollTop = container.scrollHeight;

            setTimeout(type, text[i - 2] === '\n' ? 500 : 100);
        } else {
            // Al terminar el typing, mostrar la firma animada
            setTimeout(showSignature, 600);
        }
    }
    type();
}

// Firma manuscrita animada
function showSignature() {
    // Cambia para buscar la firma dentro del contenedor de dedicatoria
    const dedication = document.getElementById('dedication-text');
    let signature = dedication.querySelector('#signature');
    if (!signature) {
        signature = document.createElement('div');
        signature.id = 'signature';
        signature.className = 'signature';
        dedication.appendChild(signature);
    }
    let firma = getURLParam('firma');
    signature.textContent = firma ? decodeURIComponent(firma) : "Con mucho amor, Arthur";
    signature.classList.add('visible');
}



// Controlador de objetos flotantes
function startFloatingObjects() {
    const container = document.getElementById('floating-objects');
    let count = 0;
    function spawn() {
        let el = document.createElement('img');
        el.src = "Img/hello_kitty_lazo.png";
        el.className = 'floating-kitty-lazo';
        // Posición inicial
        el.style.left = `${Math.random() * 90 + 2}%`;
        el.style.top = `${100 + Math.random() * 10}%`;
        el.style.opacity = 0.7 + Math.random() * 0.3;
        container.appendChild(el);

        // Animación flotante
        const duration = 6000 + Math.random() * 4000;
        const drift = (Math.random() - 0.5) * 60;
        setTimeout(() => {
            el.style.transition = `transform ${duration}ms linear, opacity 1.2s`;
            el.style.transform = `translate(${drift}px, -110vh) scale(${0.8 + Math.random() * 0.6}) rotate(${Math.random() * 360}deg)`;
            el.style.opacity = 0.2;
        }, 30);

        // Eliminar después de animar
        setTimeout(() => {
            if (el.parentNode) el.parentNode.removeChild(el);
        }, duration + 2000);

        // Generar más objetos
        if (count++ < 32) setTimeout(spawn, 350 + Math.random() * 500);
        else setTimeout(spawn, 1200 + Math.random() * 1200);
    }
    spawn();
}

// Cuenta regresiva o fecha especial
function showCountdown() {
    const container = document.getElementById('countdown');
    let startParam = getURLParam('start');
    let eventParam = getURLParam('event');
    let startDate = startParam ? new Date(startParam + 'T00:00:00') : new Date('2025-05-20T00:00:00'); 
    let eventDate = eventParam ? new Date(eventParam + 'T00:00:00') : new Date('2026-05-20T00:00:00');

    function update() {
        const now = new Date();
        let diff = now - startDate;
        let days = Math.floor(diff / (1000 * 60 * 60 * 24));
        let eventDiff = eventDate - now;
        let eventDays = Math.max(0, Math.floor(eventDiff / (1000 * 60 * 60 * 24)));
        let eventHours = Math.max(0, Math.floor((eventDiff / (1000 * 60 * 60)) % 24));
        let eventMinutes = Math.max(0, Math.floor((eventDiff / (1000 * 60)) % 60));
        let eventSeconds = Math.max(0, Math.floor((eventDiff / 1000) % 60));

        container.innerHTML =
            `Nuestros corazones se juraron amor hace: <b>${days}</b> días<br>` +
            `Y nuestro amor cumplirá un año en: <b>${eventDays}d ${eventHours}h ${eventMinutes}m ${eventSeconds}s</b>`;
        container.classList.add('visible');
    }
    update();
    setInterval(update, 1000);
}


// Intentar iniciar la secuencia y la música al cargar la página
window.addEventListener('DOMContentLoaded', () => {
    startTreeSequence();
    
    // 💥 AÑADIDO: Detectar el primer clic/toque para iniciar la música
    document.addEventListener('click', tryStartMusic);
    document.addEventListener('touchstart', tryStartMusic);
});