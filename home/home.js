const courseList = document.querySelector('#all-courses');
const popularCourses = document.querySelector('#popular-courses');
const allCourses = readFromStorage('aria-courses', courses);

const createCard = (course) => {

    const card = document.createElement('a');
    card.className = 'card';
    card.setAttribute('href', `course-details/course-details.html?courseId=${course.id}`);

    const cardBody = document.createElement('div');
    cardBody.className = 'card-body';

    const cardTitle = document.createElement('h3');
    cardTitle.className = 'card-title';
    cardTitle.textContent = course.title;

    const cardImage = document.createElement('img');
    cardImage.className = 'card-image';
    cardImage.setAttribute('src', course.imageUrl);
    cardImage.setAttribute('alt', course.title);

    const cardInfo = document.createElement('p');
    cardInfo.className = 'card-info';
    cardInfo.textContent = `${course.courseNumber} - ${course.days} dagar`;

    const cardPrice = document.createElement('p');
    cardPrice.className = 'card-price';
    cardPrice.textContent = `${course.cost} kr`;

    card.appendChild(cardImage);
    card.appendChild(cardBody);
    cardBody.appendChild(cardTitle);
    cardBody.appendChild(cardInfo);
    cardBody.appendChild(cardPrice);

    return card;
};

for (const course of allCourses) {
    courseList.appendChild(createCard(course));

    if (course.isPopular) {
        popularCourses.appendChild(createCard(course));
    }
}
