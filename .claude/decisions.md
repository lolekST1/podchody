# Rejestr rozstrzygnięć

data | decyzja | uzasadnienie | jak cofnąć

2026-12-29 | Pliki gier zostają z emoji, a aplikacja podmienia je na rysunki z `app/js/obrazki.js` | Nowe gry pisze się tak samo jak dotąd, a emoji bez rysunku nadal działa | W `app.js` i `druk.js` zamienić `obrazek(x)` na zwykły tekst emoji
2026-12-29 | Emoji w przyciskach i komunikatach (głośnik, aparat, dłoń) zostały bez zmian | Zakres obejmował obrazki zagadek i wskazówek, nie cały interfejs | Dorysować symbole w `obrazki.js` i użyć `obrazek()` w szablonach
2026-12-29 | Ogon, głowa, mruganie i machanie ruszają się seriami co 7 s, a nie bez przerwy | Ciągły ruch części SVG zajmował większość pracy procesora na ekranie szukania | Usunąć klasę `.zyje` z selektorów w `styl.css` i dać animacjom `infinite`
2026-12-29 | Logo w grze o pandach jest zielone zamiast czarno-szarego | Czarne litery zlewały się z nowym ciemnym konturem | Przywrócić `--logo-a: #2b2118; --logo-b: #868e96` w `styl.css`
2026-12-29 | jsQR wczytuje się dopiero przy skanowaniu, ale zostaje na liście offline | Start jest lżejszy, a skaner dalej działa bez internetu | Przywrócić `<script>` z `vendor/jsQR.js` w `index.html`
2026-12-29 | Testy w GitHub Actions działają na `ubuntu-24.04` zamiast `ubuntu-latest` | Playwright 1.56 nie instaluje przeglądarki na Ubuntu 26.04, więc wdrożenie stawało | Podbić Playwrighta i przywrócić `ubuntu-latest` w `wdrozenie.yml`
2026-12-29 | Postacie mają stawy, a ich ruch jest w osobnym `css/postacie.css` | Bogatszy ruch wymagał osobnych części ciała, a `styl.css` zrobiłby się nieczytelny | Cofnąć commit z animacjami postaci
2026-12-29 | Serie ruchu co 6 s: dwa razy maskotka, raz pojazd, nigdy naraz (zastępuje „co 7 s”) | Każda ruszająca się część SVG kosztuje, a dwie serie naraz obciążały słabsze telefony | Zmienić odstęp i `kolej % 3` w `maskotka.js`
2026-12-29 | Jazda po drodze trwa 2,4 s zamiast 1,5 s, a pojazd ma 78 px zamiast 62 px | Start, pęd i hamowanie muszą być widoczne | `CZAS_JAZDY` w `app.js` oraz `.motorek` w `styl.css`
2026-12-31 | Nowe rodzaje zadań to pole `typ` w częściach stacji i część `wspolne`; stare gry bez zmian | Dotychczasowe pliki działają dalej, a nowa gra może mieszać typy | Usunąć grę sylwestrową, `zadania.js` i część `wspolne` z `logika.js`
2026-12-31 | Hasło z zegara omija tryb „Maluch” | Trzylatki nie czytają ani nie piszą | Zmienić warunek w `czekaFinal()`
2026-12-31 | Imiona kapitanów są tylko w localStorage telefonu | Repozytorium jest publicznie wdrażane, a to cudze dzieci | Nie dotyczy
