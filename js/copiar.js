/**
 * Archivo: copiarTexto.js
 * Función: Copia el texto del elemento 'textoACopiar' al portapapeles
 * mediante la API 'navigator.clipboard.writeText()'.
 */

// 1. Espera a que el DOM esté completamente cargado para asegurar que los elementos existen.
document.addEventListener('DOMContentLoaded', () => {
    // Referencias a los elementos del DOM
    const botonCopiar = document.getElementById('botonCopiar');
    const textoACopiar = document.getElementById('textoACopiar');
    const mensajeConfirmacion = document.getElementById('mensajeConfirmacion');

    /**
     * Función principal para copiar texto.
     */
    function copiarTextoAlPortapapeles() {
        // Obtiene el valor del área de texto
        const texto = textoACopiar.value;

        // **USO DE LA API DEL PORTAPAPELES (navigator.clipboard)**
        // Es el método moderno y preferido.
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(texto)
                .then(() => {
                    // Éxito: Muestra un mensaje de confirmación
                    mensajeConfirmacion.textContent = '✅ Texto copiado al portapapeles!';
                    
                    // Limpia el mensaje después de 2 segundos
                    setTimeout(() => {
                        mensajeConfirmacion.textContent = '';
                    }, 2000);
                })
                .catch(err => {
                    // Fallo: Registra el error y notifica al usuario
                    console.error('Error al intentar copiar el texto:', err);
                    mensajeConfirmacion.textContent = '❌ Falló la copia. Por favor, inténtelo de nuevo o seleccione el texto manualmente.';
                });
        } else {
            // **MÉTODO DE RESERVA (para navegadores muy antiguos o contextos inseguros)**
            // Este método no es recomendado, pero es un buen fallback.
            try {
                // 1. Selecciona el texto en el área de texto
                textoACopiar.select();
                textoACopiar.setSelectionRange(0, 99999); // Para móviles
                
                // 2. Ejecuta el comando de copiado
                document.execCommand('copy'); 
                
                // Muestra un mensaje de confirmación
                mensajeConfirmacion.textContent = '✅ Texto copiado (Método antiguo)!';
                
                setTimeout(() => {
                    mensajeConfirmacion.textContent = '';
                }, 2000);

            } catch (err) {
                console.error('Error en el método de reserva (execCommand):', err);
                mensajeConfirmacion.textContent = '❌ Falló la copia. Por favor, seleccione el texto manualmente.';
            }
        }
    }

    // 2. Agrega el "event listener" al botón
    if (botonCopiar) {
        botonCopiar.addEventListener('click', copiarTextoAlPortapapeles);
    } else {
        console.error("El botón con ID 'botonCopiar' no fue encontrado.");
    }
});