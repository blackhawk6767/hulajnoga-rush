```javascript
const fallback = {
    version: "1.1.4",
    date: "13.12.2026",
    download_url: "https://github.com/blackhawk6767/hulajnoga-rush/releases/download/1.1.4/Hulajnoga-Rush.apk",
    notes: "Aktualizacja Hulajnoga Rush 1.1.4!",
    history: [
        {
            version: "1.1.4",
            date: "13.12.2026",
            title: "Aktualizacja 1.1.4",
            notes: "Najnowsza wersja Hulajnoga Rush."
        },
        {
            version: "1.1.3",
            date: "13.12.2026",
            title: "Aktualizacja 1.1.3",
            notes: "Poprawki gry."
        },
        {
            version: "1.1.2",
            date: "13.12.2026",
            title: "Aktualizacja 1.1.2",
            notes: "Poprawki i zgodność z telefonami Android."
        },
        {
            version: "1.1.1",
            date: "13.12.2026",
            title: "Aktualizacja 1.1.1",
            notes: "Poprawki gry."
        },
        {
            version: "1.0.0",
            date: "Pierwsze wydanie",
            title: "Start Hulajnoga Rush",
            notes: "Pierwsza wersja gry."
        }
    ]
};

document.getElementById("year").textContent = new Date().getFullYear();

fetch("release.json")
    .then(response => {
        if (!response.ok) throw new Error("Brak release.json");
        return response.json();
    })
    .catch(() => fallback)
    .then(data => {
        const version = data.version || fallback.version;
        const downloadUrl =
            data.download_url ||
            data.downloadUrl ||
            fallback.download_url;

        document.getElementById("version").textContent = version;

        const button = document.getElementById("download");
        button.href = downloadUrl;
        button.setAttribute("download", "Hulajnoga-Rush.apk");

        document.getElementById("download-note").textContent =
            "Wersja " + version + (data.date ? " · " + data.date : "");

        const list = document.getElementById("release-list");
        list.innerHTML = "";

        const history = data.history || fallback.history;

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

            top.append(badge, date);

            const title = document.createElement("h3");
            title.textContent = item.title || "Aktualizacja";

            const description = document.createElement("p");
            description.textContent = item.notes || "";

            article.append(top, title, description);
            list.appendChild(article);
        });
    });
```
