document.addEventListener('DOMContentLoaded', function() {
    const acceptTermsCheckbox = document.getElementById('acceptTerms');
    const nextPageBtn = document.getElementById('nextPageBtn');
    const registrationForm = document.getElementById('tutorRegistrationForm');

    // 1. Habilitar/Deshabilitar el botón Siguiente
    acceptTermsCheckbox.addEventListener('change', function() {
        nextPageBtn.disabled = !this.checked;
    });

    // 2. Manejar el envío del formulario (navegación)
    registrationForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Evita el envío estándar del formulario

        // Verificar que el checkbox esté marcado antes de proceder (doble seguridad)
        if (acceptTermsCheckbox.checked) {
            // Aquí iría la lógica para guardar los datos en una base de datos o LocalStorage
            
            // Simulación de navegación a la siguiente pantalla (index3.html)
            window.location.href = 'codigoCrear.html'; 
        } else {
            alert('Debes aceptar los Términos y Condiciones para continuar.');
        }
    });

    // Asegura que el botón esté deshabilitado al cargar la página
    nextPageBtn.disabled = !acceptTermsCheckbox.checked;
});