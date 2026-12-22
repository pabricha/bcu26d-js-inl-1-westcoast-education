const allCourses = readFromStorage('courses', courses);
const id = location.search.split('=')[1];
const course = allCourses.find((course) => course.id === +id);

const courseTitle = document.querySelector('#course-title');
courseTitle.textContent = course.title;

const courseNumber = document.querySelector('#course-number');
courseNumber.textContent = course.courseNumber;

const courseDays = document.querySelector('#course-days');
courseDays.textContent = course.days;

const courseCost = document.querySelector('#course-cost');
courseCost.textContent = `${course.cost} kr`;

const courseStartDate = document.querySelector('#course-start-date');
courseStartDate.textContent = course.startDate;

const courseFormat = document.querySelector('#course-format');
if (course.isClassroom && course.isDistance) {
    courseFormat.textContent = 'Klassrum och distans';
} else if (course.isClassroom) {
    courseFormat.textContent = 'Klassrum';
} else {
    courseFormat.textContent = 'Distans';
}

const courseImage = document.querySelector('#course-image');
courseImage.setAttribute('src', `../${course.imageUrl}`);
courseImage.setAttribute('alt', `${course.title}`);

const bookingLinks = document.querySelector('#booking-links');

if (course.isClassroom) {
    const courseLink = document.createElement('a');
    courseLink.className = 'btn';
    courseLink.textContent = 'Boka klassrum';
    courseLink.setAttribute('href', `../booking/booking.html?courseId=${course.id}&format=klassrum`);
    bookingLinks.appendChild(courseLink);
}

if (course.isDistance) {
    const courseLink = document.createElement('a');
    courseLink.className = 'btn';
    courseLink.textContent = 'Boka distans';
    courseLink.setAttribute('href', `../booking/booking.html?courseId=${course.id}&format=distans`);
    bookingLinks.appendChild(courseLink);
}