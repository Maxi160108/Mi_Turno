// Contenido de los consejos (datos de la imagen 1)
const consejosData = {
    1: {
        title: "¡Tu Rol es Clave!",
        icon: '<i class="fas fa-house-chimney-crack fa-3x" style="color: #65b89a;"></i>',
        text: "<p>Cada tarea que haces ayuda a que la casa funcione mejor para todos. Eres un miembro importante del equipo del hogar.</p><p><strong>¡El esfuerzo de uno es el beneficio de todos!</strong></p>",
        buttonText: "Entendido",
        buttonClass: "green"
    },
    2: {
        title: "Pequeños Pasos, Grandes Logros",
        icon: '<i class="fas fa-seedling fa-3x" style="color: #5da0c3;"></i>',
        text: "<p>No te abrumes. Divide tu tarea en pasos pequeños. Ejemplo: si es 'ordenar tu habitación', empieza por la ropa, luego los libros, etc.</p>",
        buttonText: "Lo intentaré",
        buttonClass: "blue"
    },
    3: {
        title: "La Recompensa de Colaborar",
        icon: '<i class="fas fa-clock-rotate-left fa-3x" style="color: #dc6c7a;"></i>',
        text: "<p>Cuando colaboramos y hacemos las tareas a tiempo, queda tiempo libre para disfrutar juntos: ¡juegos, películas, paseos...!</p><p><strong>La diversión es el premio.</strong></p>",
        buttonText: "¡A disfrutar!",
        buttonClass: "red"
    },
    4: {
        title: "¡Maestro/a de Cama!",
        icon: '<i class="fas fa-bed fa-3x" style="color: #65b89a;"></i>',
        text: "<p>1. Estira bien la sábana de abajo.</p><p>2. Coloca el edredón recto.</p><p>3. Pon las almohadas en su lugar. ¡Listo!</p>",
        buttonText: "¡A intentarlo!",
        buttonClass: "blue"
    },
    5: {
        title: "¡Felicidades, Héroe del Hogar!",
        icon: '<i class="fas fa-medal fa-3x" style="color: #65b89a;"></i>',
        text: "<p>¡Excelente trabajo! Acabas de contribuir a un hogar más ordenado y feliz. ¡Tu esfuerzo se nota!</p>",
        buttonText: "Siguiente",
        buttonClass: "green"
    },
    6: {
        title: "Aprendiendo para la Vida",
        icon: '<i class="fas fa-book-open fa-3x" style="color: #dc6c7a;"></i>',
        text: "<p>Hacer tareas no es solo por hoy. Estás aprendiendo a ser responsable y a cuidar de ti mismo/a, ¡habilidades que usarás siempre!</p>",
        buttonText: "¡Soy Capaz!",
        buttonClass: "green"
    }
};

const cards = document.querySelectorAll('.card');
const modalContainer = document.getElementById('modal-container');
const modalBody = document.querySelector('.modal-body');
const closeBtn = document.querySelector('.close-btn');

/**
 * Muestra el modal con el contenido de la tarjeta seleccionada.
 * @param {Event} e - El evento de clic.
 */
function displayCardContent(e) {
    const cardElement = e.currentTarget;
    const cardId = cardElement.dataset.cardId;
    const consejo = consejosData[cardId];

    if (!consejo) return;

    // 1. Construye el HTML del modal con los datos del consejo
    // Se añade la clase 'modal-action-btn' para identificar el botón fácilmente
    modalBody.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px;">
            ${consejo.icon}
        </div>
        <h2 style="text-align: center;">${consejo.title}</h2>
        ${consejo.text}
        <div class="consejo-accion">
            <button class="modal-action-btn ${consejo.buttonClass}">${consejo.buttonText}</button>
        </div>
    `;

    // 2. Muestra el modal
    modalContainer.style.display = 'flex';
    
    // 3. Asigna el evento al nuevo botón de acción del modal para cerrarlo
    const actionButton = modalBody.querySelector('.modal-action-btn');
    if (actionButton) {
        actionButton.addEventListener('click', closeModal);
    }
}

/**
 * Oculta el modal, devolviendo a la pantalla de inicio.
 */
function closeModal() {
    modalContainer.style.display = 'none';
}

// ----------------------------------------
// ASIGNACIÓN DE EVENTOS
// ----------------------------------------

// Asigna el evento de clic a cada tarjeta
cards.forEach(card => {
    card.addEventListener('click', displayCardContent);
});

// Cierra el modal con el botón 'x'
closeBtn.addEventListener('click', closeModal);

// Cierra el modal haciendo clic fuera de la caja de contenido
window.addEventListener('click', (event) => {
    if (event.target === modalContainer) {
        closeModal();
    }
});