document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('quote-form');
  const status = document.getElementById('form-status');

  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = 'Thanks! Your quote request has been received — we will call you shortly.';
      form.reset();
    });
  }
});
