(() => {
      "use strict";

      const vocabulary = {
        A1: [
          { word: "chat", gender: "le", meaning: "die Katze" },
          { word: "livre", gender: "le", meaning: "das Buch" },
          { word: "pomme", gender: "la", meaning: "der Apfel" },
          { word: "table", gender: "la", meaning: "der Tisch" },
          { word: "fleur", gender: "la", meaning: "die Blume" },
          { word: "chien", gender: "le", meaning: "der Hund" },
          { word: "porte", gender: "la", meaning: "die Tür" },
          { word: "stylo", gender: "le", meaning: "der Stift" },
          { word: "ville", gender: "la", meaning: "die Stadt" },
          { word: "soleil", gender: "le", meaning: "die Sonne" },
          { word: "école", gender: "la", meaning: "die Schule" },
          { word: "fromage", gender: "le", meaning: "der Käse" },
          { word: "maison", gender: "la", meaning: "das Haus" },
          { word: "voiture", gender: "la", meaning: "das Auto" },
          { word: "eau", gender: "la", meaning: "das Wasser" },
          { word: "pain", gender: "le", meaning: "das Brot" },
          { word: "lait", gender: "le", meaning: "die Milch" },
          { word: "café", gender: "le", meaning: "der Kaffee" },
          { word: "ami", gender: "le", meaning: "der Freund" },
          { word: "sœur", gender: "la", meaning: "die Schwester" },
          { word: "mère", gender: "la", meaning: "die Mutter" },
          { word: "père", gender: "le", meaning: "der Vater" },
          { word: "frère", gender: "le", meaning: "der Bruder" },
          { word: "garçon", gender: "le", meaning: "der Junge" },
          { word: "fille", gender: "la", meaning: "das Mädchen" },
          { word: "chaussure", gender: "la", meaning: "der Schuh" },
          { word: "main", gender: "la", meaning: "die Hand" },
          { word: "tête", gender: "la", meaning: "der Kopf" },
          { word: "repas", gender: "le", meaning: "die Mahlzeit" },
          { word: "matin", gender: "le", meaning: "der Morgen" },
          { word: "soir", gender: "le", meaning: "der Abend" },
          { word: "animal", gender: "le", meaning: "das Tier" }
        ],
        A2: [
          { word: "plage", gender: "la", meaning: "der Strand" },
          { word: "route", gender: "la", meaning: "die Straße" },
          { word: "jardin", gender: "le", meaning: "der Garten" },
          { word: "hôtel", gender: "le", meaning: "das Hotel" },
          { word: "fenêtre", gender: "la", meaning: "das Fenster" },
          { word: "cuisine", gender: "la", meaning: "die Küche" },
          { word: "voyage", gender: "le", meaning: "die Reise" },
          { word: "bureau", gender: "le", meaning: "das Büro" },
          { word: "famille", gender: "la", meaning: "die Familie" },
          { word: "montagne", gender: "la", meaning: "der Berg" },
          { word: "village", gender: "le", meaning: "das Dorf" },
          { word: "valise", gender: "la", meaning: "der Koffer" },
          { word: "musée", gender: "le", meaning: "das Museum" },
          { word: "cinéma", gender: "le", meaning: "das Kino" },
          { word: "appartement", gender: "le", meaning: "die Wohnung" },
          { word: "immeuble", gender: "le", meaning: "das Gebäude" },
          { word: "ascenseur", gender: "le", meaning: "der Aufzug" },
          { word: "clé", gender: "la", meaning: "der Schlüssel" },
          { word: "sac", gender: "le", meaning: "die Tasche" },
          { word: "chemise", gender: "la", meaning: "das Hemd" },
          { word: "robe", gender: "la", meaning: "das Kleid" },
          { word: "pantalon", gender: "le", meaning: "die Hose" },
          { word: "chaise", gender: "la", meaning: "der Stuhl" },
          { word: "horloge", gender: "la", meaning: "die Uhr" },
          { word: "saison", gender: "la", meaning: "die Jahreszeit" },
          { word: "printemps", gender: "le", meaning: "der Frühling" },
          { word: "été", gender: "le", meaning: "der Sommer" },
          { word: "automne", gender: "le", meaning: "der Herbst" },
          { word: "hiver", gender: "le", meaning: "der Winter" },
          { word: "pluie", gender: "la", meaning: "der Regen" },
          { word: "neige", gender: "la", meaning: "der Schnee" },
          { word: "soleil", gender: "le", meaning: "die Sonne" }
        ],
        B1: [
          { word: "espoir", gender: "le", meaning: "die Hoffnung" },
          { word: "chance", gender: "la", meaning: "das Glück" },
          { word: "avenir", gender: "le", meaning: "die Zukunft" },
          { word: "habitude", gender: "la", meaning: "die Gewohnheit" },
          { word: "conseil", gender: "le", meaning: "der Rat" },
          { word: "réponse", gender: "la", meaning: "die Antwort" },
          { word: "progrès", gender: "le", meaning: "der Fortschritt" },
          { word: "décision", gender: "la", meaning: "die Entscheidung" },
          { word: "souvenir", gender: "le", meaning: "die Erinnerung" },
          { word: "équipe", gender: "la", meaning: "das Team" },
          { word: "message", gender: "le", meaning: "die Nachricht" },
          { word: "nature", gender: "la", meaning: "die Natur" },
          { word: "liberté", gender: "la", meaning: "die Freiheit" },
          { word: "vérité", gender: "la", meaning: "die Wahrheit" },
          { word: "sécurité", gender: "la", meaning: "die Sicherheit" },
          { word: "santé", gender: "la", meaning: "die Gesundheit" },
          { word: "environnement", gender: "le", meaning: "die Umwelt" },
          { word: "société", gender: "la", meaning: "die Gesellschaft" },
          { word: "développement", gender: "le", meaning: "die Entwicklung" },
          { word: "amélioration", gender: "la", meaning: "die Verbesserung" },
          { word: "relation", gender: "la", meaning: "die Beziehung" },
          { word: "confiance", gender: "la", meaning: "das Vertrauen" },
          { word: "comportement", gender: "le", meaning: "das Verhalten" },
          { word: "connaissance", gender: "la", meaning: "das Wissen" },
          { word: "formation", gender: "la", meaning: "die Ausbildung" },
          { word: "événement", gender: "le", meaning: "das Ereignis" },
          { word: "association", gender: "la", meaning: "der Verein" },
          { word: "conséquence", gender: "la", meaning: "die Folge" },
          { word: "avantage", gender: "le", meaning: "der Vorteil" },
          { word: "inconvénient", gender: "le", meaning: "der Nachteil" },
          { word: "expérience", gender: "la", meaning: "die Erfahrung" },
          { word: "objectif", gender: "le", meaning: "das Ziel" }
        ],
        B2: [
          { word: "enjeu", gender: "le", meaning: "die Herausforderung" },
          { word: "démarche", gender: "la", meaning: "das Vorgehen" },
          { word: "défi", gender: "le", meaning: "die Herausforderung" },
          { word: "mesure", gender: "la", meaning: "die Maßnahme" },
          { word: "doute", gender: "le", meaning: "der Zweifel" },
          { word: "preuve", gender: "la", meaning: "der Beweis" },
          { word: "accord", gender: "le", meaning: "die Vereinbarung" },
          { word: "notion", gender: "la", meaning: "der Begriff" },
          { word: "droit", gender: "le", meaning: "das Recht" },
          { word: "source", gender: "la", meaning: "die Quelle" },
          { word: "risque", gender: "le", meaning: "das Risiko" },
          { word: "valeur", gender: "la", meaning: "der Wert" },
          { word: "approche", gender: "la", meaning: "der Ansatz" },
          { word: "évolution", gender: "la", meaning: "die Entwicklung" },
          { word: "complexité", gender: "la", meaning: "die Komplexität" },
          { word: "perspective", gender: "la", meaning: "die Perspektive" },
          { word: "stratégie", gender: "la", meaning: "die Strategie" },
          { word: "responsabilité", gender: "la", meaning: "die Verantwortung" },
          { word: "diversité", gender: "la", meaning: "die Vielfalt" },
          { word: "exigence", gender: "la", meaning: "die Anforderung" },
          { word: "incertitude", gender: "la", meaning: "die Unsicherheit" },
          { word: "témoignage", gender: "le", meaning: "der Bericht" },
          { word: "raisonnement", gender: "le", meaning: "die Schlussfolgerung" },
          { word: "dispositif", gender: "le", meaning: "die Vorrichtung" },
          { word: "processus", gender: "le", meaning: "der Prozess" },
          { word: "financement", gender: "le", meaning: "die Finanzierung" },
          { word: "fondement", gender: "le", meaning: "die Grundlage" },
          { word: "contexte", gender: "le", meaning: "der Kontext" },
          { word: "critère", gender: "le", meaning: "das Kriterium" },
          { word: "facteur", gender: "le", meaning: "der Faktor" },
          { word: "impact", gender: "le", meaning: "die Auswirkung" },
          { word: "bénéfice", gender: "le", meaning: "der Nutzen" }
        ]
      };

      const levelDescriptions = {
        A1: "Grundwortschatz und einfache Alltagswörter.",
        A2: "Häufige Wörter für Alltag, Reisen und Umgebung.",
        B1: "Wortschatz für Meinungen, Erlebnisse und Gespräche.",
        B2: "Anspruchsvollere Wörter für abstrakte Themen."
      };
      const gameTitles = { gender: "Le ou la ?", translation: "Le mot juste" };
      const screens = ["home-screen", "setup-screen", "game-screen", "result-screen"];
      const $ = (selector) => document.querySelector(selector);
      const $$ = (selector) => [...document.querySelectorAll(selector)];

      let selectedGame = "gender";
      let selectedLevel = "A1";
      let playType = "solo";
      let game = null;
      let sharedResults = [];

      function showScreen(id) {
        screens.forEach((screen) => { $(`#${screen}`).hidden = screen !== id; });
        window.scrollTo(0, 0);
      }

      function dayKey() {
        return new Date().toISOString().slice(0, 10);
      }

      function seededShuffle(items, seedText) {
        const result = [...items];
        let seed = 0;
        for (const char of seedText) seed = (seed * 31 + char.charCodeAt(0)) >>> 0;
        for (let i = result.length - 1; i > 0; i--) {
          seed = (seed * 1664525 + 1013904223) >>> 0;
          const j = seed % (i + 1);
          [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
      }

      function setChoice(selector, attr, value) {
        $$(selector).forEach((button) => button.setAttribute("aria-pressed", String(button.dataset[attr] === value)));
      }

      function selectGame(name) {
        selectedGame = name;
        $("#setup-title").textContent = gameTitles[name];
        $("#setup-subtitle").textContent = name === "gender"
          ? "Wähle für zehn französische Nomen den passenden Artikel."
          : "Finde für zehn deutsche Wörter die passende französische Übersetzung.";
        updateSetup();
        showScreen("setup-screen");
      }

      function updateSetup() {
        $("#level-description").textContent = levelDescriptions[selectedLevel];
        $("#group-note").textContent = playType === "group"
          ? "Alle im Chat spielen dieselbe Tagesrunde. Dein Ergebnis wird automatisch im Chat geteilt."
          : "Du spielst deine eigene Runde. Dein Ergebnis wird automatisch im Chat geteilt.";
      }

      function getPlayerName() {
        const name = window.webxdc && typeof window.webxdc.selfName === "string"
          ? window.webxdc.selfName.trim()
          : "";
        return (name || "Joueur").slice(0, 24);
      }

      function startGame() {
        const selectedWords = seededShuffle(
          vocabulary[selectedLevel],
          `${dayKey()}-${selectedLevel}-${selectedGame}`
        );
        game = {
          kind: selectedGame,
          level: selectedLevel,
          player: getPlayerName(),
          startedAt: Date.now(),
          mistakes: [],
          score: 0,
          finished: false
        };
        $("#game-title").textContent = gameTitles[selectedGame];
        $("#game-level").textContent = selectedLevel;
        $("#gender-game").hidden = selectedGame !== "gender";
        $("#translation-game").hidden = selectedGame !== "translation";
        $("#progress-value").style.width = "0%";
        $("#gender-feedback").textContent = "";
        if (selectedGame === "gender") {
          game.questions = selectedWords.slice(0, 10);
          game.index = 0;
          game.correct = 0;
          renderGenderQuestion();
        } else {
          game.questions = selectedWords.slice(0, 10);
          game.index = 0;
          game.correct = 0;
          renderTranslationQuestion();
        }
        showScreen("game-screen");
      }

      function renderGenderQuestion() {
        const question = game.questions[game.index];
        $("#question-word").textContent = question.word;
        $("#question-meaning").textContent = question.meaning;
        $("#game-progress").textContent = `Frage ${game.index + 1} von ${game.questions.length}`;
        $("#progress-value").style.width = `${(game.index / game.questions.length) * 100}%`;
        $("#gender-feedback").textContent = "";
        $("#gender-feedback").className = "feedback";
        $$("[data-gender-answer]").forEach((button) => { button.disabled = false; });
      }

      function answerGender(answer) {
        if (!game || game.finished) return;
        const question = game.questions[game.index];
        const correct = answer === question.gender;
        if (correct) game.correct += 1;
        else game.mistakes.push({ word: question.word, expected: question.gender, meaning: question.meaning });
        const feedback = $("#gender-feedback");
        feedback.textContent = correct ? "Très bien !" : `Dommage ! C'est ${question.gender} ${question.word}.`;
        feedback.className = `feedback ${correct ? "good" : "bad"}`;
        $$("[data-gender-answer]").forEach((button) => { button.disabled = true; });
        window.setTimeout(() => {
          if (!game || game.finished) return;
          game.index += 1;
          if (game.index >= game.questions.length) {
            game.score = game.correct * 10;
            finishGame();
          } else {
            renderGenderQuestion();
          }
        }, 850);
      }

      function renderTranslationQuestion() {
        const question = game.questions[game.index];
        const distractors = vocabulary[game.level].filter((word) =>
          word.word !== question.word && word.meaning !== question.meaning
        );
        const choices = seededShuffle(
          [question, ...seededShuffle(distractors, `${dayKey()}-${game.level}-${question.word}`).slice(0, 3)],
          `${dayKey()}-${game.level}-${question.word}-choices`
        );
        game.currentQuestion = question;
        $("#translation-word").textContent = question.meaning;
        $("#game-progress").textContent = `Frage ${game.index + 1} von ${game.questions.length}`;
        $("#progress-value").style.width = `${(game.index / game.questions.length) * 100}%`;
        $("#translation-feedback").textContent = "";
        $("#translation-feedback").className = "feedback";
        const options = $("#translation-options");
        options.replaceChildren();
        choices.forEach((choice) => {
          const button = document.createElement("button");
          button.className = "choice translation-choice";
          button.type = "button";
          button.dataset.translationAnswer = choice.word;
          button.textContent = choice.word;
          options.append(button);
        });
      }

      function answerTranslation(answer) {
        if (!game || game.finished) return;
        const question = game.currentQuestion;
        const correct = answer === question.word;
        if (correct) game.correct += 1;
        else game.mistakes.push({ word: question.meaning, expected: question.word });
        const feedback = $("#translation-feedback");
        feedback.textContent = correct ? "Richtig!" : `Leider falsch – gesucht war „${question.word}“.`;
        feedback.className = `feedback ${correct ? "good" : "bad"}`;
        $$("#translation-options button").forEach((button) => {
          button.disabled = true;
          button.setAttribute("aria-pressed", String(button.dataset.translationAnswer === question.word));
        });
        window.setTimeout(() => {
          if (!game || game.finished) return;
          game.index += 1;
          if (game.index >= game.questions.length) {
            game.score = game.correct * 10;
            finishGame();
          } else {
            renderTranslationQuestion();
          }
        }, 850);
      }

      function finishGame() {
        if (!game || game.finished) return;
        game.finished = true;
        const elapsed = Math.floor((Date.now() - game.startedAt) / 1000);
        game.elapsedSeconds = elapsed;
        $("#progress-value").style.width = "100%";
        $("#result-score").textContent = String(game.score);
        $("#result-emoji").textContent = game.score >= 70 ? "🎉" : "💪";
        $("#result-title").textContent = game.score >= 70
          ? "Très bien joué !"
          : "Continue à t'entraîner !";
        $("#result-detail").textContent = `${game.correct} bonnes réponses sur ${game.questions.length} · ${game.mistakes.length} erreur${game.mistakes.length === 1 ? "" : "s"} · ${formatDuration(elapsed)}`;
        renderMistakes();
        const canShare = window.webxdc && typeof window.webxdc.sendUpdate === "function";
        $("#share-notice").textContent = canShare
          ? "Punkte, Fehler und Spielzeit werden automatisch im Chat geteilt."
          : "Browser-Vorschau: Das Ergebnis wird in Delta Chat automatisch geteilt.";
        $("#scoreboard").hidden = playType !== "group";
        showScreen("result-screen");
        sendResult();
        renderScoreboard();
      }

      function formatDuration(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return minutes
          ? `${minutes} Min. ${String(remainingSeconds).padStart(2, "0")} Sek.`
          : `${remainingSeconds} Sek.`;
      }

      function renderMistakes() {
        const list = $("#mistakes-list");
        list.replaceChildren();
        if (!game.mistakes.length) {
          const item = document.createElement("li");
          item.textContent = "Aucune erreur — parfait !";
          list.append(item);
          return;
        }
        game.mistakes.forEach((mistake) => {
          const item = document.createElement("li");
          item.textContent = game.kind === "translation"
            ? `${mistake.word} → ${mistake.expected}`
            : `${mistake.meaning} → ${mistake.expected} ${mistake.word}`;
          list.append(item);
        });
      }

      function makeResultPayload() {
        return {
          type: "result",
          day: dayKey(),
          kind: game.kind,
          level: game.level,
          player: game.player,
          score: game.score,
          durationSeconds: game.elapsedSeconds,
          mistakes: game.mistakes.map((mistake) => mistake.word),
          detail: `${game.correct}/${game.questions.length}`
        };
      }

      function sendResult() {
        const result = makeResultPayload();
        const info = `${game.player}: ${game.score} P · ${result.mistakes.length} Fehler · ${formatChatDuration(result.durationSeconds)}`;
        if (window.webxdc && typeof window.webxdc.sendUpdate === "function") {
          window.webxdc.sendUpdate({ payload: result, info }, "");
          sharedResults = sharedResults.filter((item) => !(item.player === result.player && item.kind === result.kind && item.level === result.level && item.day === result.day));
          sharedResults.push(result);
        } else {
          sharedResults.push(result);
          $("#share-notice").textContent = "Browser-Vorschau: Automatisches Teilen funktioniert direkt in Delta Chat.";
        }
        renderScoreboard();
      }

      function formatChatDuration(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
      }

      function renderScoreboard() {
        const list = $("#scoreboard-list");
        if (!list) return;
        list.replaceChildren();
        const matching = sharedResults.filter((result) =>
          game && result.day === dayKey() && result.kind === game.kind && result.level === game.level
        ).sort((a, b) => b.score - a.score || a.player.localeCompare(b.player));
        if (!matching.length) {
          const empty = document.createElement("p");
          empty.className = "notice";
          empty.textContent = "Noch keine Gruppen-Ergebnisse.";
          list.append(empty);
          return;
        }
        matching.forEach((result, index) => {
          const row = document.createElement("div");
          row.className = "score-line";
          const name = document.createElement("span");
          name.textContent = `${index + 1}. ${result.player}`;
          const detail = document.createElement("small");
          detail.textContent = Number.isFinite(result.durationSeconds)
            ? `${result.detail} · ${formatDuration(result.durationSeconds)}`
            : result.detail;
          const score = document.createElement("strong");
          score.textContent = `${result.score} pts`;
          row.append(name, detail, score);
          list.append(row);
        });
      }

      function receiveUpdate(update) {
        const payload = update && update.payload;
        if (!payload || payload.type !== "result" || !Array.isArray(payload.mistakes)) return;
        if (!sharedResults.some((result) =>
          result.player === payload.player &&
          result.kind === payload.kind &&
          result.level === payload.level &&
          result.day === payload.day
        )) sharedResults.push(payload);
        if (!$("#result-screen").hidden) renderScoreboard();
      }

      function goHome() {
        game = null;
        showScreen("home-screen");
      }

      $$("[data-select-game]").forEach((button) => button.addEventListener("click", () => selectGame(button.dataset.selectGame)));
      $$("[data-go-home]").forEach((button) => button.addEventListener("click", goHome));
      $$("[data-level]").forEach((button) => button.addEventListener("click", () => {
        selectedLevel = button.dataset.level;
        setChoice("[data-level]", "level", selectedLevel);
        updateSetup();
      }));
      $$("[data-play-type]").forEach((button) => button.addEventListener("click", () => {
        playType = button.dataset.playType;
        setChoice("[data-play-type]", "playType", playType);
        updateSetup();
      }));
      $$("[data-gender-answer]").forEach((button) => button.addEventListener("click", () => answerGender(button.dataset.genderAnswer)));
      $$("[data-quit-game]").forEach((button) => button.addEventListener("click", goHome));
      $("#translation-options").addEventListener("click", (event) => {
        const button = event.target.closest("[data-translation-answer]");
        if (button && !button.disabled) answerTranslation(button.dataset.translationAnswer);
      });
      $("#start-button").addEventListener("click", startGame);
      $("#play-again").addEventListener("click", startGame);

      if (window.webxdc && typeof window.webxdc.setUpdateListener === "function") {
        window.webxdc.setUpdateListener(receiveUpdate, 0);
      }
})();
