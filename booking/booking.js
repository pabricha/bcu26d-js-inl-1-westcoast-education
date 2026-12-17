const parts = location.search.split('&');
const id = parts[0].split('=')[1];
const course = courses.find((course) => course.id === +id);
const format = parts[1].split('=')[1];

const bookingSummary = document.querySelector('#booking-summary');
bookingSummary.textContent = `${course.title} - ${course.courseNumber} - Startdatum: ${course.startDate} - (${format})`;

const loginForm = document.querySelector('#login-form');
const loginDialog = document.querySelector('#login-dialog');
const registerDialog = document.querySelector('#register-dialog');
const registerButton = document.querySelector('#register-button');

const handleLogin = (e) => {
  e.preventDefault();
  loginDialog.showModal();
};

const handleRegister = () => {
  registerDialog.showModal();
};

loginForm.addEventListener('submit', handleLogin);
registerButton.addEventListener('click', handleRegister);