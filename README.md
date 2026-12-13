# Français en jeu

Ein kleines Französisch-Lernspiel als Webxdc-Mini-App für Delta Chat.

## Spielmodi

- **Le ou la ?**: Wähle den richtigen Artikel für zehn französische Nomen. Für jedes Niveau stehen mindestens 30 Wörter bereit.
- **Le mot juste**: Wähle zu einem deutschen Wort die passende französische Übersetzung aus vier Möglichkeiten.
- **Einzeln oder Gruppe**: Im Einzelmodus spielst du deine eigene Runde. Im Gruppenmodus spielen alle dieselbe Tagesrunde und können ihre Ergebnisse vergleichen. Punkte, Fehler und Spielzeit werden am Ende automatisch im Chat geteilt.

Für die Gruppenwertung wird automatisch der Delta-Chat-Profilname verwendet.

Die Wortauswahl ist nach A1, A2, B1 und B2 sortiert. Die Tagesrunde ist pro Niveau und Spiel für alle gleich. Gruppenergebnisse werden über Webxdc-Updates geteilt und als kurze Zusammenfassung im Chat angezeigt.

## In Delta Chat nutzen

Webxdc-Apps laufen direkt im Chat und benötigen keinen Server. Packe `index.html`, `styles.css`, `app.js`, `manifest.toml` und `icon.png` als Dateien der obersten Ebene in ein ZIP-Archiv und nenne es zum Beispiel `francais-en-jeu.xdc`. Teile die `.xdc`-Datei im gewünschten Chat und starte sie.

Die App lädt keine externen Ressourcen. Wird sie außerhalb von Delta Chat im Browser geöffnet, funktionieren die Spiele lokal; Gruppen-Updates stehen dort nicht zur Verfügung.
