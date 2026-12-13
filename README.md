# Français en jeu

Ein kleines Französisch-Lernspiel als Webxdc-Mini-App für Delta Chat.

## Spielmodi

- **Le ou la ?**: Wähle den richtigen Artikel für zehn französische Nomen.
- **Mot mystère**: Errate ein französisches Wort mit fünf Buchstaben in höchstens sechs Versuchen. Zwei Hinweise auf Französisch werden nach 20 und 45 Sekunden freigeschaltet.
- **Einzeln oder Gruppe**: Im Einzelmodus spielst du deine eigene Runde. Im Gruppenmodus spielen alle dieselbe Tagesrunde und können ihre Ergebnisse vergleichen. Punkte, Fehler und Spielzeit werden am Ende automatisch im Chat geteilt.

Für die Gruppenwertung wird automatisch der Delta-Chat-Profilname verwendet.

Die Wortauswahl ist nach A1, A2, B1 und B2 sortiert. Gruppenergebnisse werden über Webxdc-Updates geteilt und als kurze Zusammenfassung im Chat angezeigt.

## In Delta Chat nutzen

Webxdc-Apps laufen direkt im Chat und benötigen keinen Server. Packe `index.html` als oberste Datei in ein ZIP-Archiv und nenne es zum Beispiel `francais-en-jeu.xdc`. Teile die `.xdc`-Datei im gewünschten Chat und starte sie.

Die App lädt keine externen Ressourcen. Wird sie außerhalb von Delta Chat im Browser geöffnet, funktionieren die Spiele lokal; Gruppen-Updates stehen dort nicht zur Verfügung.
