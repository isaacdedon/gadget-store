// =============================================
// DEDONIC GADGETS — CONTACT PAGE JS
// =============================================

function submitContactForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.submit-btn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
    btn.style.background = 'var(--success)';
    e.target.reset();
    setTimeout(() => {
      btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
      btn.style.background = '';
      btn.disabled = false;
    }, 4000);
  }, 1800);
}

function toggleFaq(el) {
  const item = el.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(fi => fi.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}
