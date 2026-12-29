# Rejestr rozstrzygnięć

data | decyzja | uzasadnienie | jak cofnąć

2026-12-29 | Pliki gier zostają z emoji, a aplikacja podmienia je na rysunki z `app/js/obrazki.js` | Nowe gry pisze się tak samo jak dotąd, a emoji bez rysunku nadal działa | W `app.js` i `druk.js` zamienić `obrazek(x)` na zwykły tekst emoji
2026-12-29 | Emoji w przyciskach i komunikatach (głośnik, aparat, dłoń) zostały bez zmian | Zakres obejmował obrazki zagadek i wskazówek, nie cały interfejs | Dorysować symbole w `obrazki.js` i użyć `obrazek()` w szablonach
2026-12-29 | Ogon, głowa, mruganie i machanie ruszają się seriami co 7 s, a nie bez przerwy | Ciągły ruch części SVG zajmował większość pracy procesora na ekranie szukania | Usunąć klasę `.zyje` z selektorów w `styl.css` i dać animacjom `infinite`
2026-12-29 | Logo w grze o pandach jest zielone zamiast czarno-szarego | Czarne litery zlewały się z nowym ciemnym konturem | Przywrócić `--logo-a: #2b2118; --logo-b: #868e96` w `styl.css`
2026-12-29 | jsQR wczytuje się dopiero przy skanowaniu, ale zostaje na liście offline | Start jest lżejszy, a skaner dalej działa bez internetu | Przywrócić `<script>` z `vendor/jsQR.js` w `index.html`
