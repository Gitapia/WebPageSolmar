// Funcionalidad del menú móvil
document.querySelector('.menu-toggle').addEventListener('click', function() {
    document.querySelector('nav ul').classList.toggle('show');
});

// Configuración de fechas para el formulario de reserva
const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);

document.getElementById('llegada').valueAsDate = today;
document.getElementById('salida').valueAsDate = tomorrow;

// Validación de fechas
document.getElementById('llegada').addEventListener('change', function() {
    const llegada = new Date(this.value);
    const salida = new Date(document.getElementById('salida').value);
    
    if (llegada >= salida) {
        const nuevaSalida = new Date(llegada);
        nuevaSalida.setDate(nuevaSalida.getDate() + 1);
        document.getElementById('salida').valueAsDate = nuevaSalida;
    }
});

document.getElementById('salida').addEventListener('change', function() {
    const salida = new Date(this.value);
    const llegada = new Date(document.getElementById('llegada').value);
    
    if (salida <= llegada) {
        const nuevaLlegada = new Date(salida);
        nuevaLlegada.setDate(nuevaLlegada.getDate() - 1);
        document.getElementById('llegada').valueAsDate = nuevaLlegada;
    }
});

// Envío del formulario de reserva
document.getElementById('reservaForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const llegada = document.getElementById('llegada').value;
    const salida = document.getElementById('salida').value;
    const adultos = document.getElementById('adultos').value;
    const ninos = document.getElementById('ninos').value;
    const habitaciones = document.getElementById('habitaciones').value;
    
    alert(`¡Reserva realizada con éxito!\n\nDetalles de la reserva:\n- Entrada: ${llegada}\n- Salida: ${salida}\n- Adultos: ${adultos}\n- Niños: ${ninos}\n- Habitaciones: ${habitaciones}`);
});

// Funcionalidad del carrusel
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const controls = document.querySelectorAll('.carousel-control');
const totalSlides = slides.length;

function showSlide(index) {
    // Asegurarse de que el índice esté dentro de los límites
    if (index >= totalSlides) currentSlide = 0;
    else if (index < 0) currentSlide = totalSlides - 1;
    else currentSlide = index;
    
    // Mover el carrusel
    document.querySelector('.carousel-slides').style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Actualizar controles
    controls.forEach((control, i) => {
        control.classList.toggle('active', i === currentSlide);
    });
}

// Eventos para controles de carrusel
document.querySelector('.carousel-arrow.next').addEventListener('click', () => {
    showSlide(currentSlide + 1);
});

document.querySelector('.carousel-arrow.prev').addEventListener('click', () => {
    showSlide(currentSlide - 1);
});

// Eventos para puntos de control
controls.forEach((control, i) => {
    control.addEventListener('click', () => {
        showSlide(i);
    });
});

// Cambio automático de diapositivas
let slideInterval = setInterval(() => {
    showSlide(currentSlide + 1);
}, 5000);

// Pausar el carrusel al pasar el mouse
const carousel = document.querySelector('.carousel');
carousel.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

carousel.addEventListener('mouseleave', () => {
    slideInterval = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 5000);
});

// Envío del formulario de contacto compacto
document.querySelector('.contact-form-compact').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
    this.reset();
});

// Smooth scroll para enlaces del menú
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Cerrar menú móvil si está abierto
            document.querySelector('nav ul').classList.remove('show');
        }
    });
});

// Animación para las tarjetas de beneficios y características al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animación a las tarjetas de beneficios
document.querySelectorAll('.benefit-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Aplicar animación a las características
document.querySelectorAll('.feature').forEach(feature => {
    feature.style.opacity = '0';
    feature.style.transform = 'translateY(20px)';
    feature.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(feature);
});

// Animación para el texto de bienvenida
const welcomeText = document.querySelector('.welcome-text');
welcomeText.style.opacity = '0';
welcomeText.style.transform = 'translateY(20px)';
welcomeText.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

const welcomeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

welcomeObserver.observe(welcomeText);

// Animación para las ofertas especiales
document.querySelectorAll('.offer-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Funcionalidad para botones de reserva en ofertas
document.querySelectorAll('.btn-reserva').forEach(button => {
    button.addEventListener('click', function() {
        const offerTitle = this.closest('.offer-card').querySelector('h3').textContent;
        alert(`¡Excelente elección! Serás redirigido para completar tu reserva de: ${offerTitle}`);
    });
});

// Funcionalidad para botones "Ver más" en ofertas
document.querySelectorAll('.btn-ver-mas').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const offerTitle = this.closest('.offer-card').querySelector('h3').textContent;
        alert(`Próximamente podrás ver todos los detalles de: ${offerTitle}`);
    });
});

// Funcionalidad para "Ver todas las ofertas"
document.querySelector('.btn-ver-todas').addEventListener('click', function(e) {
    e.preventDefault();
    alert('Próximamente podrás ver todas nuestras ofertas especiales disponibles.');
});