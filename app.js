```javascript
const DEFAULT_RELEASE = {
    version: "1.1.1",
    date: "13.12.2026",
    notes: "Nowa wersja Hulajnoga Rush!",
    downloadUrl: "https://github.com/blackhawk6767/hulajnoga-rush/releases/download/1.1.1/Hulajnoga-Rush.apk"
};

async function loadGame() {
    const versionElement = document.getElementById("version");
    const downloadButton = document.getElementById("download");
    const downloadNote = document.getElementById("download-note");
    const releaseList = document.getElementById("release-list");
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    let release = DEFAULT_RELEASE;

    try {
        const response = await fetch("./release.json?v=" + Date.now(), {
            cache: "no-store"
        });

        if (response.ok) {
            const data = await response.json();

            release = {
                version: data.version || DEFAULT_RELEASE.version,
                date: data.date || DEFAULT_RELEASE.date,
                notes: data.notes || DEFAULT_RELEASE.notes,
                downloadUrl:
                    data.downloadUrl ||
                    data.download_url ||
                    DEFAULT_RELEASE.downloadUrl,
                history: data.history
            };
        }
    } catch (error) {
        console.log("Nie udało się pobrać release.json. Używam ustawień domyślnych.");
    }

    if (versionElement) {
        versionElement.textContent = release.version;
    }

    if (downloadButton) {
        downloadButton.href = release.downloadUrl;
        downloadButton.removeAttribute("download");
        downloadButton.setAttribute("target", "_blank");
        downloadButton.setAttribute("rel", "noopener noreferrer");
    }

    if (downloadNote) {
        downloadNote.textContent =
            "Wersja " + release.version + " · " + release.date;
    }

    if (releaseList) {
        releaseList.innerHTML = "";

        const history = release.history || [{
            version: release.version,
            date: release.date,
            title: "Najnowsza aktualizacja",
            notes: release.notes
        }];

        history.forEach(item => {
            const article = document.createElement("article");
            article.className = "release";

            const top = document.createElement("div");
            top.className = "release-top";

            const badge = document.createElement("span");
            badge.className = "badge";
            badge.textContent = "Wersja " + item.version;

            const date = document.createElement("time");
            date.textContent = item.date || "";

            top.appendChild(badge);
            top.appendChild(date);

            const title = document.createElement("h3");
            title.textContent = item.title || "Aktualizacja";

            const description = document.createElement("p");
            description.textContent =
                item.notes || "Aktualizacja gry Hulajnoga Rush.";

            article.appendChild(top);
            article.appendChild(title);
            article.appendChild(description);

            releaseList.appendChild(article);
        });
    }
}

document.addEventListener("DOMContentLoaded", loadGame);
```
