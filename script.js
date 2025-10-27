// script.js

// Espera a que todo el contenido del DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Manejador del Formulario de Registro ---
    const formRegistro = document.getElementById('form-registro');
    const resultadoDiv = document.getElementById('resultado-registro');

    if (formRegistro) {
        formRegistro.addEventListener('submit', function(e) {
            e.preventDefault(); // Previene el envío real del formulario

            const username = document.getElementById('username').value;
            
            // Limpiamos resultados anteriores
            resultadoDiv.innerHTML = '';
            resultadoDiv.classList.remove('mensaje-exito', 'mensaje-error');

            if (username.trim() === '') {
                // Caso de error
                resultadoDiv.textContent = 'Error: El nombre de usuario no puede estar vacío.';
                resultadoDiv.classList.add('mensaje-error');
            } else {
                // Caso de éxito
                resultadoDiv.textContent = `¡Registro exitoso para ${username}!`;
                resultadoDiv.classList.add('mensaje-exito');
            }
        });
    }

    // --- 2. Manejador del Botón de Alerta ---
    const btnAlerta = document.getElementById('btn-alerta');
    
    if (btnAlerta) {
        btnAlerta.addEventListener('click', function() {
            // Esto generará un pop-up nativo del navegador
            alert('¡Esta es una alerta de prueba para Selenium!');
        });
    }

    // --- 3. Manejador del Botón de Contenido con Retraso ---
    // (Ideal para probar WebDriverWait)
    const btnMostrar = document.getElementById('btn-mostrar-delay');
    const mensajeOculto = document.getElementById('mensaje-oculto');

    if (btnMostrar && mensajeOculto) {
        btnMostrar.addEventListener('click', function() {
            // Deshabilita el botón para evitar múltiples clics
            btnMostrar.disabled = true;
            btnMostrar.textContent = 'Cargando...';

            // Simula una operación de red o cálculo (2000 ms = 2 segundos)
            setTimeout(() => {
                // Muestra el mensaje quitando la clase 'd-none' de Bootstrap
                mensajeOculto.classList.remove('d-none');
                
                // Reactiva el botón (opcional)
                btnMostrar.disabled = false;
                btnMostrar.textContent = 'Mostrar Mensaje (con 2s de retraso)';
            }, 2000); // 2 segundos de retraso
        });
    }

});