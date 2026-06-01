const previewButtons = document.querySelectorAll('[data-preview]');
const modal = document.getElementById('streamingModal');
const modalClose = modal.querySelector('.modal__close');
let previewTimer = null;

function openModal() {
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
}

function startPreview(previewName) {
  if (previewTimer) {
    clearTimeout(previewTimer);
  }

  const buttonText = `Playing ${previewName.replace(/-/g, ' ')}...`;
  const message = document.createElement('div');
  message.className = 'preview-message';
  message.textContent = buttonText;
  document.body.appendChild(message);

  previewTimer = setTimeout(() => {
    document.body.removeChild(message);
    openModal();
  }, 20000);
}

previewButtons.forEach((button) => {
  button.addEventListener('click', () => {
    startPreview(button.dataset.preview);
  });
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Thank you! Your booking request has been sent.');
    contactForm.reset();
  });
}
