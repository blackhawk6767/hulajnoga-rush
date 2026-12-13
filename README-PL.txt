HULAJNOGA RUSH — UPDATE CENTER
================================

WERSJA STARTOWA STRONY
- Strona działa na telefonach i komputerach (układ responsywny).
- GitHub Pages publikuje stronę statyczną.
- Przycisk pobierania wskazuje na najnowszy GitHub Release.
- Panel autora zawiera bezpieczny sposób publikowania przez konto GitHub.

WAŻNE — NAZWA REPOZYTORIUM
Ten pakiet zakłada repozytorium:
blackhawk6767/hulajnoga-rush
Jeśli wybierzesz inną nazwę, trzeba poprawić linki w:
- app.js (download URL)
- admin/index.html (linki do Releases i release.json)

JAK URUCHOMIĆ STRONĘ
1. Zaloguj się na GitHub.
2. Utwórz PUBLICZNE repozytorium o nazwie hulajnoga-rush.
3. Wgraj całą zawartość tego folderu do głównego katalogu repozytorium.
4. Wejdź w Settings > Pages.
5. W sekcji Build and deployment wybierz Deploy from a branch.
6. Wybierz branch main i folder /(root), a następnie Save.
7. Po opublikowaniu strona będzie dostępna pod:
   https://blackhawk6767.github.io/hulajnoga-rush/

JAK PUBLIKOWAĆ APK
1. Otwórz zakładkę Releases w repozytorium.
2. Wybierz Draft a new release.
3. Ustaw tag, np. v1.0.1.
4. Dodaj plik APK i nazwij go dokładnie Hulajnoga-Rush.apk.
5. Dodaj tytuł i opis zmian, a następnie opublikuj Release.
6. Edytuj release.json w repozytorium, zmieniając version, date, notes i history.
   Przycisk pobierania pobiera plik z najnowszego Release.

UWAGA O PANELU
GitHub Pages nie uruchamia serwera ani bezpiecznej bazy użytkowników.
Dlatego nie ma tu fikcyjnego logowania ani hasła zapisanego w JavaScript.
Dostęp do publikowania kontroluje GitHub — tylko uprawnione konto może
wgrywać APK i zmieniać pliki strony. Własny panel z formularzem uploadu
można dodać później, po podłączeniu bezpiecznego backendu.

APK
W paczce nie ma jeszcze gotowego pliku APK. Najpierw trzeba zbudować
i przetestować aplikację Android w Android Studio.
