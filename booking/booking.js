const allCourses = readFromStorage('aria-courses', courses);
const allBookings = readFromStorage('aria-bookings', bookings);
const parts = location.search.split('&');
const id = parts[0].split('=')[1];
const course = allCourses.find((oneCourse) => oneCourse.id === +id);
const format = parts[1].split('=')[1];

const bookingSummary = document.querySelector('#booking-summary');
bookingSummary.textContent = `${course.title} - ${course.courseNumber} - Startdatum: ${course.startDate} - (${format})`;

const loginForm = document.querySelector('#login-form');
const loginDialog = document.querySelector('#login-dialog');
const registerDialog = document.querySelector('#register-dialog');
const registerButton = document.querySelector('#register-button');
const loginEmail = document.querySelector('#login-email');
const loginPassword = document.querySelector('#login-password');

const emptyLoginForm = () => {
  loginEmail.value = '';
  loginPassword.value = '';
};

const handleLogin = (e) => {
  e.preventDefault();
  emptyLoginForm();
  loginDialog.showModal();
};

const handleRegister = () => {
  emptyLoginForm();
  registerDialog.showModal();
};

loginForm.addEventListener('submit', handleLogin);
registerButton.addEventListener('click', handleRegister);

const bookingForm = document.querySelector('#booking-form');
const bookingDialog = document.querySelector('#booking-dialog');
const customerName = document.querySelector('#customer-name');
const billingAddress = document.querySelector('#billing-address');
const customerEmail = document.querySelector('#customer-email');
const customerPhone = document.querySelector('#customer-phone');

const emptyBookingForm = () => {
  customerName.value = '';
  billingAddress.value = '';
  customerEmail.value = '';
  customerPhone.value = '';
};

const handleBooking = (e) => {
  e.preventDefault();

  const booking = {
    courseId: course.id,
    format: format,
    name: customerName.value,
    billingAddress: billingAddress.value,
    email: customerEmail.value,
    phone: customerPhone.value,
  };

  allBookings.push(booking);
  localStorage.setItem('aria-bookings', JSON.stringify(allBookings));

  emptyBookingForm();

  bookingDialog.showModal();
};

bookingForm.addEventListener('submit', handleBooking);
