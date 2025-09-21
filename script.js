const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const accordionTriggers = document.querySelectorAll('.process-item__trigger');
accordionTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const currentItem = trigger.closest('.process-item');
    const isOpen = currentItem?.classList.contains('is-open');

    accordionTriggers.forEach((btn) => {
      const item = btn.closest('.process-item');
      if (!item) return;
      item.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    });

    if (currentItem && !isOpen) {
      currentItem.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
});

const testimonialCards = Array.from(document.querySelectorAll('.testimonial-card'));
const prevBtn = document.querySelector('.testimonial-nav--prev');
const nextBtn = document.querySelector('.testimonial-nav--next');
let testimonialIndex = 0;

function setTestimonial(index) {
  if (!testimonialCards.length) return;
  testimonialCards.forEach((card, cardIndex) => {
    card.classList.toggle('is-active', cardIndex === index);
  });
}

if (prevBtn && nextBtn && testimonialCards.length) {
  prevBtn.addEventListener('click', () => {
    testimonialIndex = (testimonialIndex - 1 + testimonialCards.length) % testimonialCards.length;
    setTestimonial(testimonialIndex);
  });

  nextBtn.addEventListener('click', () => {
    testimonialIndex = (testimonialIndex + 1) % testimonialCards.length;
    setTestimonial(testimonialIndex);
  });
}

setTestimonial(testimonialIndex);

const toggleOptions = document.querySelectorAll('.toggle-option');
toggleOptions.forEach((option) => {
  const input = option.querySelector('input[type="radio"]');
  if (!input) return;

  input.addEventListener('change', () => {
    toggleOptions.forEach((opt) => opt.classList.remove('is-active'));
    option.classList.add('is-active');
  });
});

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    contactForm.reset();

    toggleOptions.forEach((opt, index) => {
      const radio = opt.querySelector('input[type="radio"]');
      if (radio) {
        radio.checked = index === 0;
        opt.classList.toggle('is-active', index === 0);
      }
    });
  });
}

const subscribeForm = document.querySelector('.footer__subscribe');
if (subscribeForm) {
  subscribeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!subscribeForm.reportValidity()) return;
    subscribeForm.reset();
  });
}
