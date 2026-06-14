# TASKS.md — Ghiera · Lavagna di stato agenti
*Aggiornato: 13 giugno 2026 · Formato: [PRIORITÀ] Titolo — Agente assegnato*
*Aggiorna questo file ad ogni cambio di stato. Ogni agente lo legge prima di iniziare un task.*

---

## 🔴 DA FARE — Setup & Bootstrap (ordinato per dipendenze)

### SETUP-01 · Ambiente WSL2 + repo
- **Agente:** Tu (manuale)
- **Task:** Segui la Guida di Setup `setup_guide.md` Fasi A-B (WSL, Node, Git, struttura cartelle)
- **Output:** cartella `~/ghiera/` con struttura completa, `CLAUDE.md` / `AGENTS.md` / `TASKS.md` committati
- **Dipendenze:** nessuna
- **Pilastri nutriti:** — (infra)

### SETUP-02 · Claude Code installazione e login
- **Agente:** Tu (manuale)
- **Task:** `npm install -g @anthropic-ai/claude-code` → `claude` → login OAuth → verifica con `/help`
- **Output:** `claude` funzionante in WSL
- **Dipendenze:** SETUP-01

### SETUP-03 · Antigravity 2.0 installazione e login
- **Agente:** Tu (manuale)
- **Task:** Scarica Antigravity desktop (Windows), accedi con Google AI Pro, apri repo `\\wsl$\Ubuntu-24.04\home\<utente>\ghiera`, seleziona modello Gemini 3 Pro, installa Firebase MCP dall'Agent Pane
- **Output:** Antigravity aperto sul repo, Firebase MCP connesso
- **Dipendenze:** SETUP-01

### SETUP-04 · Firebase CLI + emulatori
- **Agente:** Tu (manuale) in WSL
- **Task:** `npm install -g firebase-tools` → `firebase login` → `firebase init` (Firestore, Functions Node 20, Emulators) → `firebase emulators:start` smoke test
- **Output:** emulatori locali attivi su porte standard (Firestore 8080, Functions 5001)
- **Dipendenze:** SETUP-01

### SETUP-05 · Firebase MCP in Claude Code
- **Agente:** Tu (manuale)
- **Task:** Crea `.mcp.json` nella root del repo con config Firebase MCP (vedi `setup_guide.md` Fase C §11) → riavvia Claude Code → verifica `firebase_list_projects`
- **Output:** Claude Code ha accesso a Firestore e Functions logs
- **Dipendenze:** SETUP-02, SETUP-04

### SETUP-06 · Flutter su host Windows
- **Agente:** Tu (manuale) su Windows
- **Task:** Installa Flutter SDK + Android Studio + emulatore → `flutter doctor` (tutto verde) → `flutter create lib` placeholder
- **Output:** `flutter run` funzionante su emulatore Android
- **Dipendenze:** SETUP-01

### SETUP-07 · Jules su GitHub
- **Agente:** Tu (manuale)
- **Task:** Crea repo GitHub `ghiera`, push del repo locale, connetti Jules su `jules.google` con account Google AI Pro
- **Output:** Jules attivo sul repo, pronto a ricevere task
- **Dipendenze:** SETUP-01, SETUP-03

---

## 🔴 DA FARE — Primo slice (Prologo + Strati 1-3)

### ARCH-01 · Spec architettura Firestore
- **Agente:** Architetto (Opus 4.8 in chat)
- **Task:** Progetta il modello dati Firestore per player, inventory, dungeon_state, run_state, echi. Produce `handoff/arch_firestore.spec.md`
- **Dipendenze:** SETUP-01 completo
- **Priorità:** ALTA — tutte le Functions dipendono da questo schema

### ARCH-02 · Spec Cloud Function: core run
- **Agente:** Architetto (Opus 4.8 in chat)
- **Task:** Spec di `start_run`, `resolve_step`, `push_or_bank`, `resolve_fall`. Produce `handoff/core_run.spec.md`. Fonte: `design/core_loop.md` + `design/formule_bilanciamento.md`
- **Dipendenze:** ARCH-01

### LOG-01 · Implementazione: core run (Cloud Functions)
- **Agente:** Agente Logico (Claude Code · Opus 4.8 con crediti extra)
- **Task:** Implementa le 4 Functions di ARCH-02. Ogni Function è transazionale, con idempotency key. Includi test unitari in `functions/tests/core_run.test.js`
- **Output:** `functions/src/spinta/` + `functions/tests/`
- **Dipendenze:** ARCH-02, SETUP-05

### UI-01 · Scena Flutter: Profondimetro + scroll Pozzo
- **Agente:** Agente UI (Claude Code · Sonnet 4.6 + Antigravity Editor)
- **Task:** Widget Flutter della scena principale del Pozzo: scroll verticale, Profondimetro sempre visibile, thumb-zone con bottoni. Usa Flame per la scena; solo UI statica (no dati reali ancora)
- **Output:** `lib/screens/dungeon_screen.dart` + `lib/widgets/profondimetro.dart`
- **Dipendenze:** SETUP-06

### UI-02 · Schermata Spinta
- **Agente:** Agente UI (Claude Code · Sonnet 4.6)
- **Task:** Schermata della Spinta (RISALI / SPINGI) con visualizzazione Pegno, M attuale, M futuro, banda di rischio. Zero timer, RISALI sempre primo e uguale per dimensione a SPINGI (anti-dark-pattern, `design/core_loop.md §2.1`)
- **Output:** `lib/screens/spinta_screen.dart`
- **Dipendenze:** UI-01

### QA-01 · Review: core run + UI Spinta
- **Agente:** Agente QA (Gemini 3.1 Pro in Antigravity)
- **Task:** Review avversariale di LOG-01 + UI-01 + UI-02. Produce `handoff/core_run.review.md` + `handoff/spinta_ui.review.md`
- **Dipendenze:** LOG-01, UI-02

### CONT-01 · Microcopy: Spinta, fallimento, risalita
- **Agente:** Agente Contenuti (Haiku 4.5)
- **Task:** Testi per le 3 schermate: Spinta («Solo uno. Decidi tu.»), riepilogo caduta, riepilogo risalita. Rispetta il tono (`design/game_bible.md §1`, guida_stile se disponibile)
- **Output:** `assets/strings/spinta.json`
- **Dipendenze:** SETUP-01

### ASYNC-01 — [✅ FATTO · 14 Jun 2026 · scaffolding created]
- **Agente:** Agente Asincrono (Jules)
- **Task:** Genera test di integrazione per tutte le Cloud Functions in `functions/src/`. NON toccare `functions/src/spinta/` e `functions/src/economia/` nel codice; solo i test
- **Output:** PR su GitHub con `functions/tests/integration/`
- **Dipendenze:** LOG-01

---

## 🟡 IN CORSO
*Nessun task in corso — setup non ancora iniziato*

---

## 🟢 IN REVIEW
*Nessun task in review*

---

## ✅ FATTO
*Nessun task completato*

---

## 📋 BACKLOG (dopo il primo slice)

| ID | Task | Agente | Prompt playbook |
|---|---|---|---|
| LOG-02 | Economia: Scaglie, transazioni mercato, tassa dinamica | Logico + Opus 4.8 | P18 |
| LOG-03 | Drop e loot (PRD, tabelle, Provenienza materiali) | Logico | P19 |
| LOG-04 | Echi, Segnavia, Soccorsi (social asincrono) | Logico | P16 |
| LOG-05 | Maree (stati globali piani) + Ondate cooperative | Logico | P14 |
| LOG-06 | Compagnie + Staffette | Logico | P14 |
| LOG-07 | Anti-cheat + validazione lato server | Logico + Opus 4.8 | P28/P39 |
| UI-03 | Schermata Cordata (compagni, Legami, bark) | UI | P7 |
| UI-04 | Mercato player-driven | UI | P15 |
| UI-05 | Profilo, albo, Targhe Prima Discesa | UI | P21 |
| UI-06 | Onboarding + prologo (strati 1-3) | UI + Opus 4.8 | P30 |
| CONT-02 | Dialoghi compagni (archi, affinità, bark contestuali) | Contenuti + Opus 4.8 | P7 |
| CONT-03 | Descrizioni piani, mostri, item (primo slice) | Contenuti | P40 |
| ASYNC-02 | Pipeline di produzione in blocco (Prompt 40) | Jules + Flash | P40 |
| ARCH-03 | Bilanciamento incrociato (formule finali) | Architetto + Opus 4.8 | P22 |

---

## ℹ️ Legenda stati
```
🔴 DA FARE   = non iniziato
🟡 IN CORSO  = qualcuno ci sta lavorando (scrivi chi e da quando)
🟢 IN REVIEW = implementato, in attesa di handoff/*.review.md
✅ FATTO     = review ✅, mergiato su main, bible aggiornata
❌ BLOCCATO  = review ❌, richiede correzioni sostanziali
```

## ℹ️ Come aggiornare questo file
Ogni agente scrive qui il cambio di stato del proprio task e la data. Es.:
```
### LOG-01 — [🟡 IN CORSO · 14 giu 2026 · Claude Code]
### LOG-01 — [🟢 IN REVIEW · 15 giu 2026 · attende QA-01]
### LOG-01 — [✅ FATTO · 16 giu 2026 · review ✅, bible aggiornata]
```
