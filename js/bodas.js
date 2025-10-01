// Funcionalidad para la sección de bodas
document.addEventListener('DOMContentLoaded', function() {
    // Animación de entrada para la sección
    const bodasSection = document.querySelector('.bodas');
    if (bodasSection) {
        bodasSection.style.opacity = '0';
        bodasSection.style.transform = 'translateY(30px)';
        bodasSection.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            bodasSection.style.opacity = '1';
            bodasSection.style.transform = 'translateY(0)';
        }, 200);
    }
    
    // Funcionalidad para los items del menú
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remover clase activa de todos los items
            menuItems.forEach(i => i.style.color = '#7f8c8d');
            
            // Aplicar estilo al item clickeado
            this.style.color = '#3498db';
            
            // Aquí puedes agregar la funcionalidad específica para cada item
            const itemText = this.textContent.trim();
            switch(itemText) {
                case 'Golf':
                    alert('Redirigiendo a la sección de Golf...');
                    // window.location.href = 'golf.html';
                    break;
                case 'Blog':
                    alert('Redirigiendo al Blog...');
                    // window.location.href = 'blog.html';
                    break;
            }
        });
    });
    
    // Efecto hover mejorado para los iconos
    const iconos = document.querySelectorAll('.icono-item');
    iconos.forEach(icono => {
        icono.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        icono.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});