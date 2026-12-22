const courseForm = document.querySelector('#add-course-form');
const courseTitle = document.querySelector('#course-title');
const courseNumber = document.querySelector('#course-number');
const courseDays = document.querySelector('#course-days');
const courseCost = document.querySelector('#course-cost');
const courseStartDate = document.querySelector('#course-start-date');
const courseFormat = document.querySelector('#course-format');
const newCourseDialog = document.querySelector('#course-dialog');
const bookingList = document.querySelector('#booking-list');

const handleAddCourse = (e) => {
    e.preventDefault();

    let isClassroom;
    let isDistance;

    if (courseFormat.value === 'klassrum') {
        isClassroom = true;
        isDistance = false;
    } else if (courseFormat.value === 'distans') {
        isClassroom = false;
        isDistance = true;
    } else {
        isClassroom = true;
        isDistance = true;
    }

    const savedText = localStorage.getItem('courses');
    let allCourses;
    if (savedText === null) {
        allCourses = courses;
    } else {
        allCourses = JSON.parse(savedText);
    }

    const newCourse = {
        id: allCourses.length + 1,
        courseNumber: courseNumber.value,
        title: courseTitle.value,
        days: +courseDays.value,
        cost: +courseCost.value,
        isClassroom: isClassroom,
        isDistance: isDistance,
        isPopular: false,
        startDate: courseStartDate.value,
        imageUrl: 'assets/images/courses/no-image.webp',
    };

    allCourses.push(newCourse);
    localStorage.setItem('courses', JSON.stringify(allCourses));

    courseTitle.value = '';
    courseNumber.value = '';
    courseDays.value = '';
    courseCost.value = '';
    courseStartDate.value = '';
    courseFormat.value = '';

    newCourseDialog.showModal();
};

courseForm.addEventListener('submit', handleAddCourse);

const savedCourses = localStorage.getItem('courses');
let allCourses;

if (savedCourses === null) {
    allCourses = courses;
} else {
    allCourses = JSON.parse(savedCourses);
}

const savedBookings = localStorage.getItem('bookings');
let allBookings;

if (savedBookings === null) {
    allBookings = bookings;
} else {
    allBookings = JSON.parse(savedBookings);
}

for (const oneCourse of allCourses) {
    const courseItem = document.createElement('li');
    const courseHeading = document.createElement('h3');

    courseHeading.textContent = oneCourse.title;
    courseItem.appendChild(courseHeading);
    bookingList.appendChild(courseItem);

    const courseBookings = allBookings.filter((oneBooking) => oneBooking.courseId === oneCourse.id);

    if (courseBookings.length === 0) {
        const noBookings = document.createElement('p');
        noBookings.textContent = 'Inga bokningar';
        courseItem.appendChild(noBookings);
    } else {
        const nameList = document.createElement('ul');

        for (const oneBooking of courseBookings) {
            const bookingItem = document.createElement('li');
            bookingItem.textContent = oneBooking.name;
            nameList.appendChild(bookingItem);
        }

        courseItem.appendChild(nameList);
    }
}