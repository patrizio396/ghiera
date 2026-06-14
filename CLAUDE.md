# CLAUDE.md — Ghiera · Regole di progetto per Claude Code
*Aggiornato: 13 giugno 2026 · Versione: 1.0*
*Questo file viene letto automaticamente da Claude Code all'avvio di ogni sessione.*

---

## 0. Fonte di verità
`design/game_bible.md` è la fonte di verità assoluta del progetto.
In qualsiasi conflitto tra questo file, il codice e la bible — **la bible vince**.
Prima di scrivere codice che tocca logica di gioco, leggi la sezione pertinente della bible.

---

## 1. Il gioco — identità in 5 righe
- **Ghiera** è una città-stato sulla bocca di **Vorago** (il Pozzo), dungeon verticale colossale.
- Il giocatore è un avventuriero che scende piano per piano **scorrendo lo schermo verso il basso**.
- Ogni fine piano impone la **Spinta**: banca risalendo o rischia un piano più giù con moltiplicatori crescenti.
- Al fallimento si perde solo il **Pegno** (bottino non bancato); equip e progressi restano intatti.
- Il gioco è un **MMO-lite verticale, UI-based**, tono anime fantasy, **100% originale** — nessuna IP esistente.

---

## 2. I 6 pilastri di unicità
Ogni feature deve nutrire almeno uno di questi pilastri. Se non ne nutre nessuno, va tagliata.

| # | Pilastro | Come si manifesta nel codice |
|---|---|---|
| P1 | **Il telefono è il Pozzo** | Scroll verticale = discesa; Profondimetro sempre a vista nel Widget tree |
| P2 | **La Spinta** | `push_or_bank()` lato server (Cloud Function); mai lato client |
| P3 | **Compagni con Legami** | Archi narrativi, affinità, bark contestuali in `companions/` |
| P4 | **Presenza asincrona** | Echi, Segnavia, Soccorsi: niente socket real-time, solo Firestore listener |
| P5 | **Dungeon vivo** | Maree e Ondate: stati globali in `dungeon_state/` su Firestore |
| P6 | **Prestigio inciso** | Targhe Prima Discesa, Punzone artigiano, Provenienza materiali |

---

## 3. Vincoli permanenti — NON NEGOZIABILI

### 3.1 UX
- **Mobile verticale, una mano.** Tutti i controlli interattivi nella thumb-zone inferiore (< 60% altezza schermo). Nessun gesto orizzontale richiesto.
- **Sessioni 2-10 minuti.** Ogni piano deve durare 1,5-3,5 min ai primi strati; ogni schermata deve essere leggibile in < 3 s.
- **Auto-resolve sempre disponibile.** I minigiochi danno bonus, MAI bloccano il progresso. Se il minigioco crasha o viene saltato → risultato mediano garantito dal server.

### 3.2 Moltiplicatore
- **Server autoritativo.** Drop, esiti della Spinta, valute, bonus minigiochi, transazioni economia, avanzamento Ondate: **TUTTO calcolato e validato da Cloud Functions**. Il client non calcola mai nulla di sensibile; mostra solo i dati ricevuti.
- **ZERO pay-to-win.** Nessuna potenza acquistabile con denaro reale. I `Sigilli` (valuta premium) comprano solo: cosmetici, comodità non competitive, battle pass. Ogni nuovo item che tocca economia o negozio **deve passare il test di P24** prima di essere mergiato.
- **Perdita limitata al Pegno.** `equip_slot`, `level`, `xp_base`, `companions` non calano mai per nessun evento di gioco.
- **Niente real-time pesante.** Party asincroni, staffette, gilde, boss e Ondate: tutto su scritture Firestore differite. Nessun WebSocket / canale real-time per logica di gioco.

### 3.3 Originalità
**Non usare MAI** nomi, luoghi, personaggi o meccaniche riconoscibili di IP esistenti (DanMachi, SAO, New World, ecc.). Ogni termine deve provenire dal glossario di `game_bible.md`.

---

## 4. Stack tecnico
```
Client   Flutter (portrait-lock) + Flame (scena del Pozzo, minigiochi, juice)
Backend  Firebase Cloud Functions (Node.js 20+) — motore autoritativo
DB       Firestore (letture brevi e frequenti, modello ottimizzato per sessioni 2-10 min)
Auth     Firebase Auth + App Check
Notifiche FCM (mai FOMO aggressivo: max 1-2 notifiche/settimana per tipo)
Config   Firebase Remote Config (bilanciamento live)
IAP      RevenueCat (cosmetici + battle pass)
```

---

## 5. Struttura del repository
```
ghiera/
├─ design/                  # Documenti di design (READ-ONLY per gli agenti)
│   ├─ game_bible.md        # FONTE DI VERITÀ
│   ├─ core_loop.md
│   ├─ formule_bilanciamento.md
│   └─ ...
├─ functions/               # Cloud Functions (Agente Logico)
│   ├─ src/
│   │   ├─ spinta/          # push_or_bank, calcolo M, q
│   │   ├─ economia/        # transazioni, mercato, Scaglie
│   │   ├─ dungeon/         # generazione eventi, drop, Maree
│   │   ├─ sociale/         # echi, segnavia, soccorsi, Ondate
│   │   └─ auth/            # validazioni, anti-cheat
│   └─ tests/
├─ lib/                     # Flutter/Flame (Agente UI)
│   ├─ screens/
│   ├─ widgets/
│   ├─ game/                # Scena Flame del Pozzo
│   └─ services/            # chiamate a Functions, Firestore listener
├─ assets/
│   ├─ strings/             # Microcopy, dialoghi, testi store (Agente Contenuti)
│   └─ illustrations/       # Placeholder illustrazioni statiche
├─ handoff/                 # Bus asincrono inter-agente
│   ├─ *.spec.md            # Spec scritte dall'Architetto
│   └─ *.review.md          # Review scritte dall'Agente QA
├─ CLAUDE.md                # Questo file (regole Claude Code)
├─ AGENTS.md                # Regole Antigravity/Jules (identico a CLAUDE.md)
└─ TASKS.md                 # Lavagna di stato agenti
```

---

## 6. Ruoli degli agenti — chi fa cosa
| Agente | Modello | Strumento | Area |
|---|---|---|---|
| **Architetto** | Opus 4.8 (chat) | claude.ai + Antigravity Manager | Spec, scomposizione, bible |
| **Agente Logico** | Opus 4.8 (crediti extra) / Sonnet 4.6 | **Claude Code** + Firebase MCP | `functions/` |
| **Agente UI** | Sonnet 4.6 | **Claude Code** + Antigravity Editor | `lib/` |
| **Agente QA** | Gemini 3.1 Pro | **Antigravity** | `handoff/*.review.md` |
| **Agente Asincrono** | Jules + Gemini 3.5 Flash | Jules (GitHub) | Batch, test, refactor |
| **Agente Contenuti** | Haiku 4.5 | claude.ai / Antigravity | `assets/strings/` |

**Quando lavori come Agente Logico (Cloud Functions):**
1. Leggi la spec in `handoff/<feature>.spec.md`.
2. Consulta `design/formule_bilanciamento.md` per ogni calcolo numerico.
3. Scrivi il codice in `functions/src/<area>/`.
4. Aggiungi il test unitario corrispondente in `functions/tests/`.
5. Aggiorna `TASKS.md` (In corso → In review).
6. Non scrivere MAI logica sensibile nel client Flutter.

**Quando lavori come Agente UI (Flutter/Flame):**
1. Il client riceve dati dal server e li visualizza — non calcola mai esiti.
2. Tutti i bottoni interattivi nella thumb-zone (Y > 60% schermo).
3. Swipe verticale = unico gesto di navigazione nella scena del Pozzo.
4. Segui le convenzioni di `design/guida_stile.md` (se presente) per testo e colori.

---

## 7. Flusso di lavoro per feature (vibecoding)
```
1. Architetto → scrive handoff/<feature>.spec.md + criteri accettazione
2. Tu (Claude Code) → leggi spec, scrivi codice + test, aggiorna TASKS.md
3. Agente QA → scrive handoff/<feature>.review.md (checklist pilastri + vincoli)
4. Architetto → riconcilia, aggiorna design/game_bible.md se necessario
5. Tu → applichi le correzioni dalla review
```

---

## 8. Regole di codice
- **Una chat = un modulo.** Non mischiare Functions e Flutter nella stessa sessione.
- **File completi in artifact.** Genera file interi, non snippet da assemblare.
- **Errori:** incolla l'errore ESATTO (stack trace completo) nella stessa chat del modulo.
- **Nomi di variabili/funzioni** in inglese nel codice; commenti in italiano.
- **Niente segreti nel codice.** API key, service account JSON: solo variabili d'ambiente o Secret Manager.
- **Ogni scrittura sensibile** (drop, Spinta, economia) deve essere una **Cloud Function transazionale** con idempotency key.

---

## 9. Gate di QA — blocchi al merge
Prima di considerare una feature completata, verifica mentalmente:
- [ ] Logica sensibile lato server (Cloud Function), non client
- [ ] Auto-resolve disponibile per ogni minigioco
- [ ] Nessuna potenza acquistabile con Sigilli
- [ ] Controlli nella thumb-zone
- [ ] Nessun nome/elemento di IP esistente
- [ ] Test unitario scritto
- [ ] `TASKS.md` aggiornato
