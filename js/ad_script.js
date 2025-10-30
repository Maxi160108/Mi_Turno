document.addEventListener('DOMContentLoaded', function() {
    // Seleccionamos los elementos del DOM
    const adBanner = document.getElementById('ad-banner');
    const closeAdBtn = document.getElementById('close-ad');
    const gridContainer = document.getElementById('grid-container');

    // Verificamos que el botón de cerrar exista
    if (closeAdBtn) {
        // Añadimos un evento de clic al botón
        closeAdBtn.addEventListener('click', function() {
            // Ocultamos el banner de publicidad
            if (adBanner) {
                adBanner.style.display = 'none';
            }
            
            // Opcional: reducimos el padding inferior del grid para recuperar el espacio
            if(gridContainer) {
                gridContainer.style.paddingBottom = '80px'; 
            }
        });
    }
});