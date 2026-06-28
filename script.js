// ⚙️ TRIVIA PERSONALIZADA: PREGUNTAS, RESPUESTAS Y PISTAS
const triviaData = [
    {
        question: "¿Donde conociste al gordi bombón?",
        answer: "bar",
        clue: "Pista 1: Hay que ponerse cremita para que no nos caiga bronca :)"
    },
    {
        question: "Empieza con la A: ¿Cómo se llama el mejor maridito del mundo mundial?",
        answer: "adrian",
        clue: "Pista 2: Te vas a aburrir del gordi."
    },
    {
        question: "¿En qué mes el gordi te pidió salir?",
        answer: "octubre",
        clue: "Pista 3: Llevate un casco que nos va a hacer falta."
    },
    {
        question: "¿Cómo bautizaste a la primera bici del gordi?",
        answer: "problematica",
        clue: "Pista 4: Piensa unos cuantos outfits pero a mi dejame de rollos :)"
    },
    {
        question: "¿Cómo bautizaste a la segunda bici del gordi?",
        answer: "guarrilla",
        clue: "Pista 5: Ve cogiendo un sitio donde guardar la ropa."
    },
    {
        question: "Qué día de la semana empieza por M, que no sea el miercoles",
        answer: "martes",
        clue: "Pista 6: Salimos un Martes. JIJIJIJI"
    },
    {
        question: "Ummmmmmmmm, me cuesta ponerte más preguntas porque quiero que lo sepas ya. Esta no tiene respuesta. ¡Dale al botón!",
        answer: "", 
        clue: "Pista 7: Hay que pedir una sombrilla y puede que ayuda para pincharla. JAJAJA"
    },
    {
        question: "¿A que huele el gordi cuando se pone guapoo guapooo?",
        answer: "vainilla",
        clue: "Pista 8: Llévate unos cuantos bikinis"
    },
    {
        question: "¿Cuando el gordi se gira de repente es por que escucha una ..... ?",
        answer: "moto",
        clue: "Pista 9: Voy a ser bueno y esta pista te desvela algo importante."
    },
    {
        question: "Te pensabas que te lo iba a decir ya verdad, jajajaja. Que malo soy :). ¡Salta esta pantalla dando al botón!",
        answer: "", 
        clue: "Pista 10: Salimos el día 30 de este mes y volvemos el día 2 de Julio."
    },
    {
        question: "Ya solo te falta el destino si es que no lo sabes ya, jajaja. ¿Estará en Andalucía?",
        answer: "si",
        clue: "Pista 11: 🌊👙☀️⛱️"
    }
];

let currentQuestionIndex = 0;

// Inicializamos al cargar el documento
document.addEventListener("DOMContentLoaded", () => {
    loadQuestion();
});

/**
 * Control del flujo de pantallas
 */
function changeScreen(current, next) {
    document.getElementById(`screen${current}`).classList.remove('active');
    document.getElementById(`screen${next}`).classList.add('active');
}

/**
 * Carga la pregunta activa actualizando la interfaz
 */
function loadQuestion() {
    const currentData = triviaData[currentQuestionIndex];
    const inputEl = document.getElementById('answer-input');
    
    document.getElementById('progress-indicator').innerText = `Pregunta ${currentQuestionIndex + 1} de ${triviaData.length}`;
    document.getElementById('question-text').innerText = currentData.question;
    
    // Si la pregunta no tiene respuesta (""), adaptamos el campo
    if (currentData.answer === "") {
        inputEl.placeholder = "No necesitas escribir nada, ¡pulsa Verificar! 👇";
    } else {
        inputEl.placeholder = "Escribe tu respuesta aquí...";
    }
}

/**
 * Valida la respuesta del input contra el array de datos
 */
function validateAnswer() {
    const inputEl = document.getElementById('answer-input');
    const errorMsg = document.getElementById('error-msg');
    const cleanAnswer = inputEl.value.trim().toLowerCase();
    
    const currentData = triviaData[currentQuestionIndex];

    // Validación lógica (Acierto o pregunta puente sin respuesta requerida)
    if (cleanAnswer === currentData.answer || currentData.answer === "") {
        errorMsg.style.display = 'none';
        unlockClue(currentData.clue);
        
        // Ráfaga pequeña de confeti por cada acierto
        confetti({ particleCount: 35, spread: 50, origin: { y: 0.8 } });

        currentQuestionIndex++;
        inputEl.value = "";

        if (currentQuestionIndex < triviaData.length) {
            loadQuestion();
        } else {
            // Fin de la trivia: Transición al Rasca y Gana
            setTimeout(() => {
                changeScreen(2, 4);
                initScratchCard();
            }, 600);
        }
    } else {
        // Fallo: Activación de feedback visual
        errorMsg.style.display = 'block';
        inputEl.style.borderColor = 'var(--primary-color)';
        setTimeout(() => { inputEl.style.borderColor = '#ddd'; }, 1000);
    }
}

/**
 * Agrega dinámicamente las pistas al DOM y hace scroll automático al final
 */
function unlockClue(clueText) {
    const cluesContainer = document.getElementById('clues-container');
    const cluesList = document.getElementById('clues-list');
    
    cluesContainer.style.display = 'block';
    
    const newClueItem = document.createElement('li');
    newClueItem.innerText = clueText;
    cluesList.appendChild(newClueItem);
    
    // Auto-scroll para que vea siempre la última pista abajo
    cluesList.scrollTop = cluesList.scrollHeight;
}

/**
 * Inicialización y control del elemento Canvas para el Rasca y Gana
 */
function initScratchCard() {
    const canvas = document.getElementById('scratch-canvas');
    const ctx = canvas.getContext('2d');
    let isDrawing = false;

    // Pintado de la máscara sólida
    ctx.fillStyle = '#b0b7bd';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Texto guía sobre la máscara
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px Montserrat';
    ctx.textAlign = 'center';
    ctx.fillText('¡RASCA AQUÍ! 👆', canvas.width / 2, canvas.height / 2 + 5);

    // Configuración del trazo transparente (goma de borrar)
    ctx.lineWidth = 35; 
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.globalCompositeOperation = 'destination-out';

    // Manejo de punteros unificado (Ratón + Táctil)
    canvas.addEventListener('pointerdown', (e) => {
        isDrawing = true;
        scratch(e);
    });

    canvas.addEventListener('pointermove', (e) => {
        if (!isDrawing) return;
        scratch(e);
    });

    window.addEventListener('pointerup', () => {
        if (isDrawing) {
            isDrawing = false;
            checkScratchedPercentage();
        }
    });

    function scratch(e) {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y);
    }

    /**
     * Comprobación del porcentaje de píxeles borrados
     */
    function checkScratchedPercentage() {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData.data;
        let transparentPixels = 0;

        // Comprobamos el canal Alfa (cada 4 posiciones de la matriz de píxeles)
        for (let i = 3; i < pixels.length; i += 4) {
            if (pixels[i] === 0) transparentPixels++;
        }

        const percentage = (transparentPixels / (pixels.length / 4)) * 100;

        // Si se limpia más del 45% se muestra el desenlace
        if (percentage > 45) {
            document.getElementById('btn-finalizar').style.display = 'inline-block';
            canvas.style.transition = 'opacity 0.8s ease';
            canvas.style.opacity = '0';
            setTimeout(() => { canvas.style.display = 'none'; }, 800);
        }
    }
}

/**
 * Efecto final de fuegos artificiales de confeti continuos
 */
function lanzarConfetiFinal() {
    const duration = 5 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 } });
        confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 } });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}