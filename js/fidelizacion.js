// Funcionalidad para el botón de Acceder
document.addEventListener('DOMContentLoaded', function() {
    const accederBtn = document.getElementById('accederBtn');
    
    if (accederBtn) {
        accederBtn.addEventListener('click', function() {
            // Aquí puedes agregar la lógica para redirigir al formulario de registro
            // o mostrar un modal de registro
            alert('Redirigiendo al formulario de registro de Solmar Rewards...');
            // window.location.href = 'url-del-formulario-de-registro';
        });
    }
    
    // Opcional: Animación de entrada para la sección de fidelización
    const fidelizacionSection = document.querySelector('.fidelizacion');
    if (fidelizacionSection) {
        // Agregar clase para animación después de un pequeño retraso
        setTimeout(() => {
            fidelizacionSection.style.opacity = '0';
            fidelizacionSection.style.transform = 'translateY(20px)';
            fidelizacionSection.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            // Forzar reflow para que la transición funcione
            fidelizacionSection.offsetHeight;
            
            fidelizacionSection.style.opacity = '1';
            fidelizacionSection.style.transform = 'translateY(0)';
        }, 100);
    }
});