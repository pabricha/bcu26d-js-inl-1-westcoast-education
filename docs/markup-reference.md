# Markup reference

HTML som JavaScript ska skapa eller fylla i, så att det matchar `assets/style.css`
och den godkända mockupen. Bara HTML och klassnamn, ingen JavaScript.

## Kurskort (index.html, i `#popular-courses` och `#all-courses`)

```html
<a class="card" href="course-details.html?courseId=1">
  <img class="card-image" src="assets/images/courses/js-101.webp" alt="JavaScript grunder" width="1200" height="675" loading="lazy">
  <div class="card-body">
    <h3 class="card-title">JavaScript grunder</h3>
    <p class="card-info">JS-101 · 5 dagar</p>
    <p class="card-price">26 000 kr</p>
    <div class="badges">
      <span class="badge badge-popular">Populär</span>
      <span class="badge">Klassrum</span>
      <span class="badge badge-distance">Distans</span>
    </div>
  </div>
</a>
```

Bilden får kursens titel som `alt`. En kurs utan bild använder
`assets/images/courses/no-image.webp`.

## Kursdetaljer (course-details.html)

Element som ska fyllas i: `#course-image` (`src` och `alt`), `#course-title`,
`#course-number`, `#course-days`, `#course-format`, `#course-start-date`, `#course-cost`.

Formuläret `#format-form` ska leda till `booking.html?courseId=1&format=distans`.
En radioknapp (`#format-classroom` eller `#format-distance`) kan få `disabled`
om kursen inte finns i det formatet.

## Bokning (booking.html)

- `#booking-summary`: till exempel `JavaScript grunder (JS-101), distans`
- `#login-form` och `#register-button` öppnar `#login-dialog`
- `#booking-form` öppnar `#booking-dialog`; texten går i `#booking-dialog-text`
- Knappen Stäng stänger dialogen utan JavaScript (`<form method="dialog">`)

## Bokningar per kurs (admin.html, i `#booking-list`)

```html
<li class="booking-item">
  <h3>JavaScript grunder</h3>
  <p class="card-info">JS-101, 2 bokade</p>
  <ul class="customer-list">
    <li>Anna Svensson, klassrum, anna@exempel.se</li>
  </ul>
</li>
```

En kurs utan bokningar visar `<p class="empty">Inga bokningar ännu.</p>`
i stället för listan.
