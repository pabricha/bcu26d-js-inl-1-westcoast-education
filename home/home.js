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

    const cardImage = document.createElement('img');
    cardImage.className = 'card-image';
    cardImage.setAttribute('src', course.imageUrl);
    cardImage.setAttribute('alt', course.title);
    card.appendChild(cardImage);

    const cardInfo = document.createElement('p');
    cardInfo.className = 'card-info';
    cardInfo.textContent = `${course.courseNumber} - ${course.days} dagar`;

    const cardPrice = document.createElement('p');
    cardPrice.className = 'card-price';
    cardPrice.textContent = `${course.cost} kr`;
    cardBody.appendChild(cardTitle);

    cardBody.appendChild(cardInfo);
    cardBody.appendChild(cardPrice);

    card.appendChild(cardBody);

    allCourses.appendChild(card);
}











// build p.card-price and put it in cardBody after the info line. 
// Paste the new lines when the page shows the price.