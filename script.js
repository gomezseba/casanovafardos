// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

// Efecto blur al hacer scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== MENU HAMBURGUESA =====
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    
    // Prevenir scroll cuando el menú está abierto
    if (mobileMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
});

// Cerrar menú al hacer click en un link
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Cerrar menú al hacer click fuera
document.addEventListener('click', (e) => {
    if (mobileMenu.classList.contains('active') && 
        !mobileMenu.contains(e.target) && 
        !menuToggle.contains(e.target)) {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ===== SMOOTH SCROLL PARA TODOS LOS LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 70; // Compensar altura del navbar (70px)
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== ANIMACIONES AL HACER SCROLL (OPCIONAL) =====
// Observer para animar elementos cuando entran en viewport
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

// Aplicar animaciones a las tarjetas de marcas, features y badges
const animatedElements = document.querySelectorAll('.brand-item, .feature-card, .badge-card');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== REPRODUCCIÓN INTELIGENTE DE VIDEOS =====
// Observer para reproducir/pausar videos según visibilidad
const videoObserverOptions = {
    threshold: 0.3, // 50% del video debe ser visible
    rootMargin: '0px'
};

const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target;
        
        if (entry.isIntersecting) {
            // Video visible - reproducir
            video.play().catch(err => {
                console.log('Error al reproducir video:', err);
            });
        } else {
            // Video no visible - pausar
            video.pause();
        }
    });
}, videoObserverOptions);

// Observar todos los videos del sitio
const allVideos = document.querySelectorAll('video');
allVideos.forEach(video => {
    // Quitar autoplay del HTML para control manual
    video.removeAttribute('autoplay');
    
    // Observar el video
    videoObserver.observe(video);
    
    // Pausar inicialmente si no está en viewport
    video.pause();
});

// ===== CTA BUTTON INTERACTION =====
const ctaButton = document.querySelector('.cta-button');

ctaButton.addEventListener('click', () => {
    // Redirigir a ubicación
    const ubicacionSection = document.getElementById('ubicacion');
    ubicacionSection.scrollIntoView({ behavior: 'smooth' });
    
    // ALTERNATIVAS (descomenta la que prefieras):
    
    // Opción 1: Abrir WhatsApp
    // window.open('https://wa.me/5491167219665?text=Hola!%20Quiero%20conocer%20más%20sobre%20Casanova%20Fardos', '_blank');
    
    // Opción 2: Abrir Google Maps
    // window.open('https://www.google.com/maps?q=Hilario+de+Almeira+3377,+Isidro+Casanova,+Buenos+Aires', '_blank');
});

// ===== PREVENIR COMPORTAMIENTO POR DEFECTO DE ENLACES SOCIALES =====
const socialButtons = document.querySelectorAll('.social-btn');
socialButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
       // Si es el botón de Facebook, mostrar alerta
        if (btn.classList.contains('facebook')) {
            e.preventDefault();
            alert('¡PRÓXIMAMENTE! 🚀\n\nEstamos trabajando en nuestra página de Facebook.');
        }
        // Instagram se abre normalmente si tiene link
    });
});

// ===== PRELOADER (OPCIONAL) =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== DETECTAR DISPOSITIVO MÓVIL =====
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

if (isMobile) {
    console.log('Usuario en dispositivo móvil');
    // Puedes agregar comportamientos específicos para móvil aquí
}

// ===== HOVER EFFECT ADICIONAL PARA TARJETAS =====
const brandItems = document.querySelectorAll('.brand-item');
brandItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transition = 'all 0.3s ease';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transition = 'all 0.3s ease';
    });
});

console.log('🔥 Casanova Fardos - Script cargado correctamente');