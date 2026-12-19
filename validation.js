// PawCare contact form: capitalization and JavaScript validation.
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
const fields = ['firstName', 'lastName', 'city'].map(id => document.getElementById(id));
const zip = document.getElementById('zip');
const email = document.getElementById('email');
function capitalize(field) {
  const value = field.value.trim();
  field.value = value.charAt(0).toUpperCase() + value.slice(1);
}
function validate() {
  fields.forEach(field => {
    capitalize(field);
    field.setCustomValidity(field.value ? '' : 'Please complete this field.');
  });
  zip.value = zip.value.trim();
  email.value = email.value.trim();
  zip.setCustomValidity(/^\d{5}(-\d{4})?$/.test(zip.value) ? '' : 'Enter a valid 5-digit ZIP code or ZIP+4.');
  email.setCustomValidity(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) ? '' : 'Enter a valid email address.');
}
fields.forEach(field => field.addEventListener('blur', () => capitalize(field)));
form.addEventListener('input', event => {
  event.target.setCustomValidity('');
  status.textContent = '';
});
// Run our JavaScript checks before displaying browser validation messages.
form.noValidate = true;
form.addEventListener('submit', event => {
  event.preventDefault();
  validate();
  if (!form.reportValidity()) {
    status.textContent = 'Please correct the highlighted field.';
    return;
  }
  status.textContent = 'Thank you! Your form passed validation. This demonstration does not send messages.';
});
