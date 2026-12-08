# Fiszki

Aplikacja do nauki słówek angielskich dla dzieci — w formie fiszek z quizami, avatarami i wymową.

**Live demo:** https://mateuszpsuja.github.io/fiszki/

![Fiszki – ekran profilów](docs/screenshots/users.png)
![Fiszki – quiz](docs/screenshots/quiz.png)
![Fiszki – leaderboard](docs/screenshots/leaderboard.png)

## Funkcje

- Profile dzieci z konfigurowalnymi avatarami.
- 8 tematów z ok. 360 słówkami z ilustracjami SVG.
- Dobór wielkości talii według poziomu trudności słówek (easy / medium / hard).
- Tryby quizu: PL→EN oraz EN→PL, z timerem, licznikiem błędów i punktacją.
- Wymowa przez Web Speech API (TTS) z lip-sync avatarów oraz efekty dźwiękowe.
- Najlepsze wyniki, historia quizów i leaderboard.
- Wszystkie dane zapisywane w `localStorage` (prefiks `fiszki-kids-`).

## Tematy

- Kolory
- Liczby
- Zwierzęta
- Jedzenie
- Kraje i obywatele
- Dom i mieszkanie
- Szkoła
- Podróże i wakacje

## Uruchomienie

```bash
npm install
npm start
```

Aplikacja dostępna pod adresem http://localhost:4200.

```bash
npm run build
npm test
```

## Technologie

- Angular 21 (standalone components, signals)
- Tailwind CSS 4
- Vitest