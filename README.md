# Westcoast Education

Proof of concept för Westcoast Educations kurswebb: startsida med aktuella och
populära kurser, detaljsida, bokning med fejkad inloggning och ett enkelt
administrationsverktyg. Inlämningsuppgift 1 i kursen JavaScript (BCU26D).

## Sidor

| Sida | Innehåll |
| --- | --- |
| `index.html` | Populära och alla aktuella kurser |
| `course-details/course-details.html?courseId=1` | Detaljer för en kurs, val av klassrum eller distans |
| `booking/booking.html?courseId=1&format=distans` | Inloggning (fejkad) och bokningsformulär |
| `admin/admin.html` | Lägg till kurs, bokningar per kurs |
| `404.html` | Sidan finns inte |

## Kom igång

Öppna mappen i en editor och starta `index.html` med Live Server
(eller en annan lokal webbserver). Inget byggsteg behövs.

Sidan finns också på GitHub Pages:
<https://pabricha.github.io/bcu26d-js-inl-1-westcoast-education/>

## Sparade data

Nya kurser och bokningar sparas i webbläsarens `localStorage` under namnen
`aria-courses` och `aria-bookings`. Live Server använder samma adress för alla
projekt, så projekten delar `localStorage`. Unika namn gör att sidan inte läser
kurser eller bokningar från ett annat projekt.

För att börja om: ta bort de två namnen under Application, Local storage i
webbläsarens utvecklarverktyg (F12).

## Teknik och standarder

- Semantisk HTML, vanlig CSS och vanilla JavaScript, inga ramverk
- Responsiv layout med CSS Grid och Flexbox
- Färger med kontrast enligt WCAG 2.2 nivå AA, synligt fokus, skip-länk
- Namngivning: kebab-case för filer, mappar, klasser och id, camelCase i JavaScript
- Commits enligt Conventional Commits, formatering med EditorConfig och Prettier

## AI-användning

Enligt lärarens regler är HTML, CSS, bilder och projektinställningar gjorda med
stöd av AI. Kursbilderna är AI-genererade.

Jag har skrivit all JavaScript själv, utifrån det vi har gått igenom på
lektionerna. AI har varit min handledare och ett stöd i lärandet: förklarat,
visat exempel, föreslagit enstaka rader och granskat koden.
