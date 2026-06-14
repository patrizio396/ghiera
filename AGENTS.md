# AGENTS.md — Ghiera · Regole di progetto per Antigravity e Jules
*Aggiornato: 13 giugno 2026 · Versione: 1.0*
*Questo file viene letto automaticamente da Antigravity e Jules all'avvio di ogni sessione.*
*Il contenuto è intenzionalmente identico a CLAUDE.md: ogni agente eredita le stesse regole.*

---

## 0. Fonte di verità
`design/game_bible.md` è la fonte di verità assoluta del progetto.
In qualsiasi conflitto tra questo file, il codice e la bible — **la bible vince**.
Prima di generare o modificare codice che tocca logica di gioco, consulta la sezione pertinente della bible.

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

| # | Pilastro | Dove si vede |
|---|---|---|
| P1 | **Il telefono è il Pozzo** | Scroll verticale = discesa; Profondimetro sempre visibile |
| P2 | **La Spinta** | Scelta push-your-luck a fine piano, calcolata dal server |
| P3 | **Compagni con Legami** | Archi narrativi, affinità, bark contestuali |
| P4 | **Presenza asincrona** | Echi, Segnavia, Soccorsi — niente real-time |
| P5 | **Dungeon vivo** | Maree e Ondate: stati globali server-wide |
| P6 | **Prestigio inciso** | Targhe Prima Discesa, Punzone artigiano, Provenienza materiali |

---

## 3. Vincoli permanenti — NON NEGOZIABILI

### 3.1 UX
- **Mobile verticale, una mano.** Tutti i controlli nella thumb-zone (< 60% altezza schermo). Zero gesti orizzontali.
- **Sessioni 2-10 minuti.** Ogni piano dura 1,5-3,5 min ai primi strati.
- **Auto-resolve sempre.** I minigiochi danno bonus, MAI bloccano. Se saltati → risultato mediano dal server.

### 3.2 Architettura
- **Server autoritativo.** Drop, Spinta, valute, bonus, transazioni: SOLO Cloud Functions. Il client mostra, non calcola.
- **ZERO pay-to-win.** I `Sigilli` comprano solo cosmetici, comodità non competitive, battle pass. Ogni feature che tocca economia passa il test di Prompt 24 prima del merge.
- **Perdita limitata al Pegno.** `equip_slot`, `level`, `xp_base`, `companions` non calano mai.
- **Niente real-time.** Staffette, gilde, boss, Ondate: solo scritture Firestore differite. Nessun WebSocket per logica di gioco.

### 3.3 Originalità
**Non usare MAI** nomi, luoghi o meccaniche di IP esistenti (DanMachi, SAO, New World, ecc.). Usa solo i termini del glossario in `design/game_bible.md §8`.

---

## 4. Stack tecnico
```
Client      Flutter (portrait-lock) + Flame (scena Pozzo, minigiochi, juice)
Backend     Firebase Cloud Functions (Node.js 20+)
DB          Firestore
Auth        Firebase Auth + App Check
Notifiche   FCM (max 1-2/settimana per tipo, mai FOMO punitivo)
Config      Firebase Remote Config
IAP         RevenueCat
```

---

## 5. Struttura del repository
```
ghiera/
├─ design/                  # Documenti di design (READ-ONLY per tutti gli agenti)
│   ├─ game_bible.md        # FONTE DI VERITÀ
│   ├─ core_loop.md
│   ├─ formule_bilanciamento.md
│   └─ ...
├─ functions/               # Cloud Functions (Agente Logico — Claude Code)
│   ├─ src/
│   │   ├─ spinta/
│   │   ├─ economia/
│   │   ├─ dungeon/
│   │   ├─ sociale/
│   │   └─ auth/
│   └─ tests/
├─ lib/                     # Flutter/Flame (Agente UI — Antigravity/Claude Code)
│   ├─ screens/
│   ├─ widgets/
│   ├─ game/
│   └─ services/
├─ assets/
│   ├─ strings/             # Microcopy (Agente Contenuti)
│   └─ illustrations/
├─ handoff/                 # Bus asincrono
│   ├─ *.spec.md            # Spec (Architetto)
│   └─ *.review.md          # Review (Agente QA — Gemini 3.1 Pro)
├─ CLAUDE.md
├─ AGENTS.md                # Questo file
└─ TASKS.md
```

---

## 6. Ruoli degli agenti
| Agente | Modello | Strumento | Area di competenza |
|---|---|---|---|
| **Architetto / Orchestratore** | Opus 4.8 (chat) | claude.ai + Antigravity Manager Surface | Spec, bible, sincronizzazione decisioni |
| **Agente Logico** | Opus 4.8 (crediti extra) / Sonnet 4.6 | Claude Code + Firebase MCP | `functions/` — logica server |
| **Agente UI** | Sonnet 4.6 + Gemini 3.1 Pro | Claude Code + **Antigravity Editor View** | `lib/` — Flutter/Flame |
| **Agente QA / Arbitro** | **Gemini 3.1 Pro** | **Antigravity** (vendor indipendente) | `handoff/*.review.md` |
| **Agente Asincrono** | Jules + Gemini 3.5 Flash | Jules (GitHub) + task schedulati Antigravity | Batch, scaffolding test, refactor |
| **Agente Contenuti** | Haiku 4.5 / Gemini 3.5 Flash | claude.ai / Antigravity | `assets/strings/` |

### Ruolo specifico di Antigravity in questo progetto
- **Manager Surface:** lancia e osserva Agente UI + QA in parallelo; schedula task Jules in background.
- **Editor View:** sviluppo Flutter/Flame con tab completion, inline commands e multimodale (mockup → codice).
- **Knowledge Base Antigravity:** carica `design/game_bible.md` e `design/formule_bilanciamento.md` come context permanente.
- **Firebase MCP integrato:** accede a Firestore, Functions logs, security rules, FCM direttamente dall'IDE.

### Ruolo specifico dell'Agente QA (Gemini 3.1 Pro)
Ad ogni PR / completamento di feature, l'Agente QA produce `handoff/<feature>.review.md` con:
1. Checklist pilastri (P1-P6): la feature nutre almeno uno?
2. Checklist vincoli: server autoritativo · zero P2W · auto-resolve · una mano · 2-10 min?
3. Test P24 (anti-P2W): se la feature tocca economia o negozio.
4. Controllo originalità: nessun termine di IP esistente?
5. Esito: ✅ APPROVATA / ⚠️ CONDIZIONATA (lista correzioni) / ❌ BLOCCATA

### Ruolo specifico di Jules
- Lavora in asincrono su GitHub: apre PR, non fa commit diretti su `main`.
- Task tipici: scaffolding test per moduli già scritti, generazione in blocco di contenuti da template (Prompt 40 — pipeline di produzione), refactor di boilerplate.
- NON tocca: `design/`, `handoff/`, logica sensibile di `functions/src/spinta/` e `functions/src/economia/`.

---

## 7. Flusso di lavoro per feature (vibecoding)
```
1. Tu (Architetto, Opus 4.8 in chat) → scrivi handoff/<feature>.spec.md
   Includi: descrizione, pilastri nutriti, criteri accettazione, file coinvolti
2. Agente Logico (Claude Code) → implementa functions/ + test
3. Agente UI (Antigravity) → implementa lib/
4. Agente Asincrono (Jules) → scaffolda test aggiuntivi, genera contenuti batch
5. Agente QA (Gemini 3.1 Pro in Antigravity) → scrive handoff/<feature>.review.md
6. Tu → leggi la review, applica correzioni, aggiorna game_bible.md se necessario
7. Aggiorna TASKS.md (→ Fatto) e chiudi il ciclo
```

---

## 8. Gate di QA — blocchi al merge
Prima di chiudere una feature, verifica:
- [ ] Logica sensibile lato server (Cloud Function)
- [ ] Auto-resolve disponibile
- [ ] Nessuna potenza vendibile con Sigilli
- [ ] Controlli nella thumb-zone
- [ ] Nessun termine/elemento di IP esistente
- [ ] Test unitario presente
- [ ] `TASKS.md` aggiornato
- [ ] `handoff/<feature>.review.md` con esito ✅ o ⚠️ risolto

---

## 9. Glossario essenziale (termini del progetto — usa SOLO questi)
```
Ghiera       = città-stato
Vorago       = nome antico del dungeon ("il Pozzo" = nome comune)
Piano        = unità di discesa
Strato       = fascia tematica di piani
Profondimetro = indicatore profondità
La Spinta    = scelta fine piano (banca/rischia)
Pegno        = bottino non bancato
Bancare      = mettere in salvo il bottino
Cordata      = party (avventuriero + compagni)
Compagno di Cordata = NPC reclutabile
Legame       = livello affinità con un compagno
Compagnia    = gilda di giocatori
Staffetta    = discesa asincrona a tappe di Compagnia
Eco          = traccia asincrona di un giocatore reale
Segnavia     = messaggio a terra tra giocatori
Soccorso     = salvataggio asincrono tra giocatori
Marea        = stato globale temporaneo di un piano/strato
Ondata       = evento cooperativo server-wide
Prima Discesa = apertura di un piano mai raggiunto → Targa
Punzone      = firma dell'artigiano su oggetti craftati
Scaglie      = valuta principale; Sigilli = valuta premium (solo estetica)
```
