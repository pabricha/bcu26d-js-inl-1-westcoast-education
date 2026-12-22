const courseForm = document.querySelector('#add-course-form');
const courseTitle = document.querySelector('#course-title');
const courseNumber = document.querySelector('#course-number');
const courseDays = document.querySelector('#course-days');
const courseCost = document.querySelector('#course-cost');
const courseStartDate = document.querySelector('#course-start-date');
const courseFormat = document.querySelector('#course-format');
const newCourseDialog = document.querySelector('#course-dialog');
const bookingList = document.querySelector('#booking-list');
const allCourses = readFromStorage('aria-courses', courses);
const allBookings = readFromStorage('aria-bookings', bookings);

const emptyCourseForm = () => {
  courseTitle.value = '';
  courseNumber.value = '';
  courseDays.value = '';
  courseCost.value = '';
  courseStartDate.value = '';
  courseFormat.value = '';
};

const createCourse = () => {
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

  return newCourse;
};

const handleAddCourse = (e) => {
  e.preventDefault();

  const newCourse = createCourse();

  allCourses.push(newCourse);
  localStorage.setItem('aria-courses', JSON.stringify(allCourses));

  emptyCourseForm();

  newCourseDialog.showModal();
};

const createCourseItem = (oneCourse) => {
  const courseItem = document.createElement('li');
  const courseHeading = document.createElement('h3');

  courseHeading.textContent = oneCourse.title;
  courseItem.appendChild(courseHeading);

  const courseBookings = allBookings.filter(
    (oneBooking) => oneBooking.courseId === oneCourse.id,
  );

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

  return courseItem;
};

courseForm.addEventListener('submit', handleAddCourse);

for (const oneCourse of allCourses) {
  bookingList.appendChild(createCourseItem(oneCourse));
}
