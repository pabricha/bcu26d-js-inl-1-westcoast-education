# Markup reference

HTML som JavaScript skapar eller fyller i, så att det matchar `assets/style.css`.
Bara HTML, klassnamn och id, ingen JavaScript.

## Gemensam funktion (`helpers/storage.js`)

Alla fyra sidor laddar `helpers/storage.js` före sidans eget skript. Filen läser
kurser och bokningar från `localStorage`. Finns inget sparat används arrayerna i
`data/courses.js` och `data/bookings.js`.

## Kurskort (`index.html`, i `#popular-courses` och `#all-courses`)

```html
<a class="card" href="course-details/course-details.html?courseId=1">
  <img class="card-image" src="assets/images/courses/js-101.webp" alt="JavaScript grunder">
  <div class="card-body">
    <h3 class="card-title">JavaScript grunder</h3>
    <p class="card-info">JS-101 - 5 dagar</p>
    <p class="card-price">26000 kr</p>
  </div>
</a>
```

Bilden får kursens titel som `alt`. En kurs utan bild använder
`assets/images/courses/no-image.webp`.

## Kursdetaljer (`course-details/course-details.html`)

Element som fylls i: `#course-image` (`src` och `alt`), `#course-title`,
`#course-number`, `#course-days`, `#course-format`, `#course-start-date`, `#course-cost`.

I `#booking-links` skapas en länk för varje format som kursen finns i:

```html
<a class="btn" href="../booking/booking.html?courseId=1&amp;format=klassrum">Boka klassrum</a>
<a class="btn" href="../booking/booking.html?courseId=1&amp;format=distans">Boka distans</a>
```

## Bokning (`booking/booking.html`)

- `#booking-summary` fylls i med titel, kursnummer, startdatum och format
- `#login-form` öppnar `#login-dialog`
- `#register-button` öppnar `#register-dialog`
- `#booking-form` sparar bokningen och öppnar `#booking-dialog`
- Knappen Stäng stänger dialogen utan JavaScript (`<form method="dialog">`)

## Admin (`admin/admin.html`)

`#add-course-form` sparar kursen och öppnar `#course-dialog`.

I `#booking-list` skapas en `<li>` per kurs:

```html
<li>
  <h3>JavaScript grunder</h3>
  <ul>
    <li>Anna Svensson</li>
    <li>Erik Larsson</li>
  </ul>
</li>
<li>
  <h3>Modern CSS och layout</h3>
  <p>Inga bokningar</p>
</li>
```
