// Carrusel funcional
class Carousel {
    constructor() {
        this.carousel = document.querySelector('.carousel');
        this.slides = document.querySelectorAll('.carousel-slide');
        this.controls = document.querySelectorAll('.carousel-control');
        this.prevBtn = document.querySelector('.carousel-arrow.prev');
        this.nextBtn = document.querySelector('.carousel-arrow.next');
        this.currentSlide = 0;
        this.slideInterval = null;
        this.autoPlayDelay = 5000; // 5 segundos
        
        this.init();
    }
    
    init() {
        // Asegurar que el primer slide esté activo
        this.showSlide(0);
        
        // Inicializar eventos
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Eventos para controles de puntos
        this.controls.forEach((control, index) => {
            control.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Iniciar autoplay
        this.startAutoPlay();
        
        // Pausar autoplay al interactuar
        this.carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.carousel.addEventListener('mouseleave', () => this.startAutoPlay());
        
        // Navegación con teclado
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });
    }
    
    showSlide(index) {
        // Ocultar todos los slides
        this.slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Remover clase active de todos los controles
        this.controls.forEach(control => {
            control.classList.remove('active');
        });
        
        // Actualizar índice actual
        this.currentSlide = index;
        
        // Mostrar nuevo slide y activar control
        this.slides[this.currentSlide].classList.add('active');
        this.controls[this.currentSlide].classList.add('active');
    }
    
    nextSlide() {
        const nextIndex = (this.currentSlide + 1) % this.slides.length;
        this.showSlide(nextIndex);
    }
    
    prevSlide() {
        const prevIndex = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.showSlide(prevIndex);
    }
    
    goToSlide(index) {
        this.showSlide(index);
    }
    
    startAutoPlay() {
        this.stopAutoPlay(); // Limpiar intervalo existente
        this.slideInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }
    
    stopAutoPlay() {
        if (this.slideInterval) {
            clearInterval(this.slideInterval);
            this.slideInterval = null;
        }
    }
}

// Inicializar carrusel cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    new Carousel();
    
    // Verificar que las imágenes se carguen correctamente
    const images = document.querySelectorAll('.carousel-slide img');
    images.forEach((img, index) => {
        img.onerror = function() {
            console.error(`Error cargando imagen ${index + 1}: ${this.src}`);
            // Usar imagen de respaldo si hay error
            this.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80';
        };
        
        img.onload = function() {
            console.log(`Imagen ${index + 1} cargada correctamente`);
        };
    });
});

// Función para debug
function debugCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    console.log('Número de slides:', slides.length);
    
    slides.forEach((slide, index) => {
        const img = slide.querySelector('img');
        console.log(`Slide ${index}:`, {
            src: img.src,
            active: slide.classList.contains('active'),
            opacity: window.getComputedStyle(slide).opacity
        });
    });
}

// Ejecutar debug al cargar
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(debugCarousel, 1000);
});