```javascript
const fallback = {
  version: "1.0.0",
  date: "13.12.2026",
  download_url: "https://github.com/blackhawk6767/hulajnoga-rush/releases/latest/download/Hulajnoga-Rush.apk",
  notes: "Pierwsze wydanie gry Hulajnoga Rush.",
  history: [
    {
      version: "1.0.0",
      date: "13.12.2026",
      title: "Pierwsze wydanie",
      notes: "Start gry Hulajnoga Rush. Kolejne aktualizacje będą pojawiać się tutaj."
    }
  ]
};

document.getElementById("year").textContent = new Date().getFullYear();

async function loadReleases() {
  let data = fallback;

  try {
    const response = await fetch("release.json?v=" + Date.now());

    if (response.ok) {
      data = await response.json();
    }
  } catch (error) {
    console.log("Używam domyślnych informacji o grze.");
  }

  const version = data.version || fallback.version;
  const date = data.date || fallback.date;
  const downloadUrl =
    data.download_url ||
    data.downloadUrl ||
    fallback.download_url;

  document.getElementById("version").textContent = version;

  const btn = document.getElementById("download");

  if (btn) {
    btn.href = downloadUrl;
    btn.removeAttribute("download");
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener");
  }

  document.getElementById("download-note").textContent =
    "Wersja " + version + " · " + date;

  const list = document.getElementById("release-list");

  if (!list) return;

  list.innerHTML = "";

  const history = data.history || [
    {
      version: version,
      date: date,
      title: "Najnowsza wersja",
      notes: data.notes || "Aktualizacja gry Hulajnoga Rush."
    }
  ];

  history.forEach(item => {
    const article = document.createElement("article");
    article.className = "release";

    const top = document.createElement("div");
    top.className = "release-top";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = "Wersja " + (item.version || version);

    const time = document.createElement("time");
    time.textContent = item.date || "";

    top.append(badge, time);

    const title = document.createElement("h3");
    title.textContent = item.title || "Aktualizacja";

    const paragraph = document.createElement("p");
    paragraph.textContent =
      item.notes || "Szczegóły aktualizacji wkrótce.";

    article.append(top, title, paragraph);
    list.append(article);
  });
}

loadReleases();
```
