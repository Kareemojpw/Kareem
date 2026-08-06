const learnMoreBtn = document.getElementById('learnMoreBtn');
const featuresSection = document.getElementById('features');
const signupForm = document.getElementById('signupForm');
const message = document.getElementById('formMessage');
const year = document.getElementById('year');

year.textContent = new Date().getFullYear();

learnMoreBtn.addEventListener('click', () => {
  featuresSection.scrollIntoView({ behavior: 'smooth' });
});

signupForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const emailInput = document.getElementById('email');
  const email = emailInput.value.trim();

  if (!email || !email.includes('@')) {
    message.textContent = 'Please enter a valid email address.';
    return;
  }

  message.textContent = `Thanks! ${email} has been added to the waitlist.`;
  signupForm.reset();
});
