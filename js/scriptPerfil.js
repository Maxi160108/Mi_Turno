document.addEventListener('DOMContentLoaded', () => {
    // Selecciona los elementos del DOM
    const adBanner = document.getElementById('ad-banner');
    const closeAdBtn = document.getElementById('close-ad-btn');

    // Verifica que ambos elementos existan antes de añadir el evento
    if (closeAdBtn && adBanner) {
        closeAdBtn.addEventListener('click', () => {
            // Añade la clase 'hidden' para activar la animación CSS
            adBanner.classList.add('hidden');
        });
    }
});
