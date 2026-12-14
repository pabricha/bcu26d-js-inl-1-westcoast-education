const allCourses = document.querySelector('#all-courses');
const popularCourses = document.querySelector('#popular-courses');

for (const course of courses) {
  const card = document.createElement('a');
  card.className = 'card';
  card.setAttribute('href', `course-details/course-details.html?courseId=${course.id}`);

  const cardBody = document.createElement('div');
  cardBody.className = 'card-body';

  const cardTitle = document.createElement('h3');
  cardTitle.className = 'card-title';
  cardTitle.textContent = course.title;

  cardBody.appendChild(cardTitle);

  card.appendChild(cardBody);

  allCourses.appendChild(card);
}