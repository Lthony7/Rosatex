// ===== INTERACTIVIDAD PARA TALLER DE COSTURA =====
document.addEventListener('DOMContentLoaded', () => {
  // --- Menú hamburguesa móvil ---
  const menuBtn = document.querySelector('.menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // --- Efecto scroll en el header ---
  const header = document.querySelector('header');

  if (header) {
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > lastScroll && currentScroll > 100) {
        // Scroll hacia abajo - ocultar header
        header.style.transform = 'translateY(-100%)';
      } else {
        // Scroll hacia arriba - mostrar header
        header.style.transform = 'translateY(0)';
      }

      lastScroll = currentScroll <= 0 ? 0 : currentScroll;
    });
  }

  // --- Lazy Loading para imágenes de galería ---
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('.galeria-item img');

    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
  }

  // --- Formulario de contacto (simulación) ---
  const form = document.querySelector('form[action*="formspree"]') || 
               document.querySelector('form') || 
               null;

  if (form) {
    form.addEventListener('submit', (e) => {
      // En entorno real, Formspree o servicio similar manejaría el envío
      // Aquí solo evitamos recarga y mostramos mensaje
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.textContent = 'Mensaje enviado!';
        setTimeout(() => btn.textContent = 'Enviar', 3000);
      }
    });
  }

  // --- Scroll suave para anclas ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});