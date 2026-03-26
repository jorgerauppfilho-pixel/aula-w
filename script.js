// Smooth scrolling for anchor links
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

// Form validation and submission behavior
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !phone || !service || !message) {
      alert('Por favor, preencha todos os campos para que possamos entrar em contato.');
      return;
    }

    // Aqui você pode integrar EmailJS, Formspree, Google Apps Script ou outro backend
    alert('Obrigado! Recebemos sua mensagem e entraremos em contato em breve pelo WhatsApp ou e-mail.');

    contactForm.reset();
  });
}

// Header scroll effect
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.style.background = 'rgba(44, 62, 80, 0.95)';
    header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
  } else {
    header.style.background = '#2c3e50';
    header.style.boxShadow = 'none';
  }
});
