// js/rewards.js - CÓDIGO FINAL CON 4 NIVELES Y FUNCIONALIDAD DE MODALES

document.addEventListener('DOMContentLoaded', (event) => {
    // Selectores de Elementos de Progreso
    const progressBarFill = document.querySelector('.progress-bar-fill');
    const progressTextSpan = document.querySelector('.progress-text');
    const familyChest = document.getElementById('family-chest');
    const chestTitle = familyChest ? familyChest.querySelector('h4') : null;
    const chestProgressText = familyChest ? familyChest.querySelector('p:nth-of-type(2)') : null;

    // Elementos de Modales
    const btnRewards = document.getElementById('btnRewards');
    const btnSanctions = document.getElementById('btnSanctions');
    const historyModal = document.getElementById('historyModal');
    const sanctionModal = document.getElementById('sanctionModal');
    const closeButtons = document.querySelectorAll('.modal-overlay .close-button');


    // Definición de tus niveles y umbrales
    const LEVELS = [
        { threshold: 0, level: 0, name: "¡Oh no, solo hay sanciones! 😞" }, // 0% a 24%
        { threshold: 25, level: 1, name: "Pequeño ayudante 😊" }, // 25% a 49%
        { threshold: 50, level: 2, name: "Buen ayudante 😄" }, // 50% a 74%
        { threshold: 75, level: 3, name: "Ayudante máximo del hogar! 🥳" } // 75% a 100%
    ];

    // Función para mostrar un modal (establece display: flex para el overlay)
    const openModal = (modal) => {
        if (modal) {
            modal.style.display = 'flex'; 
        }
    };

    // Función para ocultar un modal (establece display: none)
    const closeModal = (modal) => {
        if (modal) {
            modal.style.display = 'none';
        }
    };

    /**
     * Carga y muestra el progreso semanal familiar.
     */
    function loadWeeklyProgress() {
        let weeklyProgress = localStorage.getItem('weeklyFamilyProgress');
        let percentage = parseInt(weeklyProgress) || 0;
        percentage = Math.max(0, Math.min(100, percentage)); 
        
        let currentLevel = LEVELS[0]; 
        for (const levelData of LEVELS) {
            if (percentage >= levelData.threshold) {
                currentLevel = levelData;
            }
        }

        let nextLevel = LEVELS.find(l => l.level === currentLevel.level + 1);
        const endProgress = nextLevel ? nextLevel.threshold : 100;
        
        // --- Actualizar la Interfaz de Recompensas ---
        
        // A. Actualizar la barra de progreso
        if (progressBarFill) {
            progressBarFill.style.width = `${percentage}%`;
        }

        // B. Actualizar el título y el texto de progreso en el cofre
        if (chestTitle) {
             chestTitle.textContent = currentLevel.name;
        }

        if (chestProgressText) {
            if (currentLevel.level === 3) {
                chestProgressText.textContent = `¡Recompensa Máxima Desbloqueada!`;
            } else {
                chestProgressText.textContent = `Progreso: ${percentage}% (Próx. Nivel ${currentLevel.level + 1}: ${endProgress}%)`;
            }
        }
        
        // C. Actualizar el texto general
        if (progressTextSpan) {
            progressTextSpan.textContent = `Progreso Semanal: ${percentage}% - Nivel Actual: ${currentLevel.level}`;
        }

        // D. Actualizar el icono del cofre (para CSS)
        if (familyChest) {
            const chestIcon = familyChest.querySelector('.chest-icon');
            if(chestIcon) {
                 chestIcon.classList.remove('level-0', 'level-1', 'level-2', 'level-3');
                 chestIcon.classList.add(`level-${currentLevel.level}`);
            }
        }
    }


    // --- 1. FUNCIONALIDAD DE BOTONES ---

    // Event Listeners para Abrir los modales
    if (btnRewards) {
        btnRewards.addEventListener('click', (e) => {
            e.stopPropagation(); // Previene que el clic se propague al window y active el cierre.
            openModal(historyModal);
        });
    }

    if (btnSanctions) {
        btnSanctions.addEventListener('click', (e) => {
            e.stopPropagation(); // Previene que el clic se propague al window y active el cierre.
            openModal(sanctionModal);
        });
    }

    // Event Listeners para Cerrar (Botones 'x')
    closeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal-overlay');
            closeModal(modal);
        });
    });

    // Event Listeners para Cerrar (Click fuera del contenido del modal)
    window.addEventListener('click', (event) => {
        // La lógica aquí es correcta: si el elemento clickeado es exactamente el overlay, ciérralo.
        if (event.target === historyModal) {
            closeModal(historyModal);
        }
        if (event.target === sanctionModal) {
            closeModal(sanctionModal);
        }
    });
    
    // --- 2. INICIALIZACIÓN ---
    loadWeeklyProgress();

    // Listener para actualizar si la información cambia en otra pestaña/ventana
    window.addEventListener('storage', (e) => {
        if (e.key === 'weeklyFamilyProgress') {
            loadWeeklyProgress();
        }
    });
});