# CORE LOOP & LA SPINTA — v2.0
**Progetto:** *Ghiera* · **Riferimenti:** game_bible.md v1.0, dungeon_structure_v1.md, worldbuilding_v1.md, guida_stile_v1.md · **Data:** 13 giugno 2026
**Stato:** proposta v2 — risponde al Passo 2.1 (Prompt 9); nomi nuovi sostituibili (ipotesi 1 del bible). **Riconciliato con `audit_coerenza_ghiera_v1.0` (14 giu 2026):** risolte le voci #3, #9, #10, #12 e l'hook I3/Q1 (registro modifiche sotto).

**Decisioni concordate in chat:**
- Costo della risalita → **Risalita Contata**: tempo giocato che scala con la profondità, zero pedaggio in Scaglie (motivazione in §4).
- Moltiplicatore → **ibrido forward-dominante**: Moltiplicatore di Discesa sui drop futuri + Premio di Risalita retroattivo piccolo e cappato (motivazione in §2.2).

**Tre àncore già fissate dal canon (non rinegoziate qui):**
1. Fallimento = perdita del **100% del Pegno** (solo bottino non bancato); equip e Fili intatti, nessun malus dopo (bible §7.7, worldbuilding §5).
2. Una Spinta media deve rendere **~+25-40%** vs risalita prudente (target di P22).
3. Avamposti = **banca in loco + partenza avanzata** → la Spinta diventa «corse a tappe» (dungeon_structure). Una sola Spinta per piano; salto maggiore di tier dopo i boss.

**Registro modifiche v2 (riconciliazione audit Ghiera v1.0):**
- **#9 — Trigger del Riavvolgimento (§2.4):** corretto da «HP della Cordata a 0» a «HP del **protagonista** a 0»; i compagni abbattuti non chiudono la run (allineamento a `combattimento` ip.2).
- **#3 — Cadenze evento (§9.2):** Boss di Compagnia → **settimanale**, Ondata → **finestra 48h** (allineate a `compagnie` §11.1/§6.5; rimossi i vecchi 72h e «bisettimanale 4-5 gg»). Il doc **LiveOps/Maree** è marcato autoritativo su rotazioni/durate (→ Q1 audit).
- **#10 — Confine q-floor (§2.3):** esplicitato che le mitigazioni esterne (es. Schermo sociale) toccano solo il pericolo dell'incontro, mai la `q`-floor del 2% né la posta.
- **#12 — Tempo di risalita vs sessione (§4):** aggiunti cap al tempo totale di Risalita Contata, Passo Rapido anche in salita e viaggio rapido tra avamposti già sbloccati.
- **Q3 (curva Spinta) NON toccata:** è una decisione da Simulatore (P38), non una contraddizione; i valori restano quelli v1.

---

## 0. Glossario operativo (termini nuovi, v1)

| Termine | Definizione |
|---|---|
| **Passo** | unità minima di gioco (30-60 s): scendi → evento → ricompensa → micro-decisione. |
| **Pianerottolo** | il landing di fine piano: ospita la Spinta e i servizi leggeri (§7). **Non banca mai.** |
| **Tratta** | segmento di run tra due banche (Orlo/avamposto → banca o caduta). Pegno e M vivono per tratta. |
| **Pegno** *(canon)* | tutto il bottino non bancato della tratta: Scaglie, materiali, oggetti trovati. |
| **M — Moltiplicatore di Discesa** | moltiplica drop e XP-bonus dei piani sotto il punto di Spinta. |
| **Premio di Risalita** | bonus retroattivo % sul valore del Pegno, pagato in Scaglie+XP alla banca. |
| **Spinta di Varco** | la Spinta (o il passaggio da avamposto senza bancare) che entra in uno strato nuovo: M fa il salto maggiore (canon). |
| **Risalita Contata** | la sequenza di risalita: un «tiro di corda» per strato; sicura, mai istantanea. |
| **Cesta di Cordata** | capienza extra trasportata dalla Cordata: libera l'inventario ma resta Pegno. |
| **Fiato / Ronzio / Silenzio** | i tre gradi di tensione UI della tratta (§2.5). |
| **Passo Rapido** | traversata compressa dei piani già cartografati e triviali (soglia P10). |

---

## 1. Micro-loop: il Passo (30-60 s)

```
        ▼ swipe in giù = scendere (pilastro 1: il telefono è il Pozzo)
┌─────────────────────────────────────────────────────┐
│ PASSO (×3-5 per piano · 25-55 s ciascuno)           │
│  1 SCENDI    swipe/tap; il Profondimetro scorre     │
│  2 EVENTO    carta rivelata (seed lato server):     │
│      · combattimento        40-50%                  │
│      · raccolta             ~20%                    │
│      · incontro/evento      ~15%                    │
│      · eco/segnavia di un giocatore  10-15%  (P4)   │
│      · quiete / scena di Cordata     5-10%   (P3)   │
│  3 RISOLVI   auto-resolve server ± minigioco bonus  │
│              (mai bloccante — vincolo bible)        │
│  4 INCASSA   il bottino entra nel PEGNO             │
│              (ticker visibile, ×M già applicato)    │
│  5 MICRO-DECISIONE   prosegui · nodo opzionale ·    │
│              Ritirata di piano (1/piano)            │
└─────────────────────────────────────────────────────┘
        ▼ ultimo Passo → PIANEROTTOLO → LA SPINTA (§2)
```

- Cap incontri per piano: 2-3 (vincolo sessione breve); un piano dura 1,5-3,5 min ai primi strati.
- Una mano: tutti i bottoni nella metà inferiore (thumb-zone); swipe verticale come unico gesto di navigazione; gesti di combattimento → P10.
- **Ritirata di piano** (1/piano): tenta lo sgancio verso il Pianerottolo rinunciando alla ricompensa dell'incontro in corso; se fallisce (check di Passo) subisci un colpo e l'incontro continua. Non banca nulla: gestisce il rischio, non lo annulla.
- *Psicologia:* cadenza fissa della decisione (fine piano) + esiti variabili (eventi) = rinforzo a rapporto variabile dentro una struttura prevedibile — anticipazione senza ansia da timing, coerente col niente-real-time.

---

## 2. La Spinta

### 2.1 La scelta
A ogni Pianerottolo (mai sugli avamposti — canon `punto_spinta`), schermata canon di guida_stile («Solo uno. Decidi tu.»):

- **RISALI** — chiude la tratta: il Pegno è marcato «in salvo» al commit, parte la Risalita Contata (§4). Destinazione a scelta: avamposto più vicino a monte o l'Orlo.
- **SPINGI** — ri-impegni l'intero Pegno un piano più giù: M cresce, il rischio cresce.

Informazioni oneste sempre mostrate: Pegno corrente (valore + pezzi), M attuale → M se spingi, banda di rischio del piano sotto, modificatori noti (alcuni compagni li rivelano — hook P3, ipotesi I5), Marea attiva, distanza dal prossimo avamposto.

Anti-dark-pattern: RISALI sempre per primo e della stessa dimensione di SPINGI; nessun timer sulla scelta; nessuna animazione che «spinge la mano». La tensione viene dalla posta, non dal layout.

**Agli avamposti** (post 20/40/60/80 — porti sicuri, niente Spinta), tre opzioni:
1. **Banca in loco** — chiude la tratta lì: Pegno in salvo, fine run (o «Scendi ancora»: nuova tratta dal porto, M→×1,0).
2. **Prosegui dopo banca** — nuova tratta immediata dal porto.
3. **Passa senza toccare terra** — mantieni Pegno e M: conta come **Spinta di Varco** (+0,50 a M, +4% retro). Il varco premia chi porta il rischio oltre la soglia: è la corsa lunga dei Fondisti.

### 2.2 L'ibrido: perché questo mix
- **Motore principale = M sui drop futuri.** Paga solo ciò che vai davvero a prendere là sotto: elimina l'exploit «riempi la borsa in alto, spingi una volta, incassa il retro». *(Psicologia: effort justification — il bottino profondo sembra ed è guadagnato.)*
- **Premio di Risalita = +4% del valore del Pegno per Spinta accettata, cap +40%** (10 Spinte), pagato **solo in Scaglie + XP** alla banca: il piatto «cresce sotto i piedi» (endowment, escalation percepita) senza mai duplicare oggetti — il server non conia item retroattivi.
- Risultato: la sensazione retro («tutto ciò che porto vale di più se oso») c'è, ma la matematica resta dominata dal forward → nessuna strategia degenere, lettura semplice.

### 2.3 Curva di moltiplicatori e rischio (bande v1, tutte server-tunable)
Regole:
- M parte ×1,0 a inizio tratta. Spinta normale: **+0,25**. Spinta di Varco: **+0,50** (canon «salto maggiore» post-boss: i boss sono esattamente le soglie di strato).
- Premio di Risalita: +4% per Spinta accettata (Varchi inclusi), cap +40%.
- Probabilità di caduta per piano (giocatore in pari col livello):
  `q = clamp( q0 + 0,03·s + extra , 2% , 35% )`
  con `q0 = 4%` (→ 2% se il piano è triviale per la soglia P10 — **mai 0**: anti-immunità P22), `s` = Spinte accettate nella tratta, `extra` = +6% sul piano-boss, ± modificatori e Maree.
- Maree: **Quiete** → crescita M +0,35/Spinta e drop di base ridotti (canon: «la Spinta cresce più in fretta»); il modificatore **Silenzio del fondo** (S9) si comporta in modo analogo.
- **Confine sulle mitigazioni esterne:** buff e protezioni di altri sistemi (es. **Schermo** sociale di `layer_sociale`, buff di Cordata) agiscono **solo sul pericolo dell'incontro** — riducono il danno in entrata entro `MIT_CAP` e quindi, indirettamente, la probabilità di caduta verso il clamp. Non toccano **mai** la `q`-floor del 2% (anti-immunità P22) né la **posta** del Pegno (audit #10).

```json
{
  "spinta_tiers_v1": [
    {"spinte": 0, "M": 1.00, "retro_pct": 0,  "q_piano_pct": 4,  "grado": "-",        "ev_rel_push_successivo": "+124%"},
    {"spinte": 1, "M": 1.25, "retro_pct": 4,  "q_piano_pct": 7,  "grado": "Fiato",    "ev_rel_push_successivo": "+61%"},
    {"spinte": 2, "M": 1.50, "retro_pct": 8,  "q_piano_pct": 10, "grado": "Fiato",    "ev_rel_push_successivo": "+37%"},
    {"spinte": 3, "M": 1.75, "retro_pct": 12, "q_piano_pct": 13, "grado": "Ronzio",   "ev_rel_push_successivo": "+23%"},
    {"spinte": 4, "M": 2.00, "retro_pct": 16, "q_piano_pct": 16, "grado": "Ronzio",   "ev_rel_push_successivo": "+13%"},
    {"spinte": 5, "M": 2.25, "retro_pct": 20, "q_piano_pct": 19, "grado": "Silenzio", "ev_rel_push_successivo": "+5%"},
    {"spinte": 6, "M": 2.50, "retro_pct": 24, "q_piano_pct": 22, "grado": "Silenzio", "ev_rel_push_successivo": "~0 / negativo"},
    {"spinta_di_varco": {"delta_M": 0.50, "delta_retro_pct": 4, "delta_q": "come spinta normale; +6% solo sul piano-boss"}}
  ],
  "note": [
    "valori = bande di tuning lato Cloud Functions, mai hardcoded nel client (server autoritativo)",
    "q clampata in [2%, 35%]; q0 personalizzata dal margine di potenza (soglia trivialita' P10)",
    "EV(spinta) = (1-q)·[M'·V + 0,04·(Pegno + M'·V)] - q·Pegno, in % del Pegno corrente",
    "la 'Spinta media' di una run tipica (2a-4a) cade nel target +25-40% di P22; le prime sono molto positive (insegnano il verbo), oltre la 6a l'EV si azzera: punto di stallo emergente, nessun cap duro"
  ]
}
```

La curva insegna da sola: **spingere conviene finché regge il nervo** — l'EV decade col piatto che cresce, e lo stallo nasce dai numeri, non da un divieto.

### 2.4 Fallimento (canon, esteso)
- HP del **protagonista** a 0 (o esito letale di un evento sul protagonista) → **Riavvolgimento**: la Filigrana ti deposita all'Orlo, intero (schermata canon «Riavvolto»). I **compagni abbattuti non chiudono la run**: restano a terra e si rialzano a fine piano (canon `combattimento` ip.2).
- **Perdi:** tutto il Pegno — Scaglie, materiali, oggetti trovati in tratta, *anche se equipaggiati in corsa, anche se nella Cesta*.
- **Mai perdi:** equip pre-run, Fili/livelli, XP base già accreditata.
- **Conservi:** XP base della tratta (la Filigrana s'infittisce comunque: l'esperienza è vissuta) e le scoperte di Codex, bestiario e cartografia (il sapere non si perde). La Prima Discesa invece si incide **solo alla banca**: «la Loggia registra chi torna a raccontarla» (ipotesi I7).
- **Lasci:** un **Eco di Caduta** al punto di caduta (P4), soccorribile da altri → buff reciproco, **mai restituzione di bottino**: il Pegno è del Pozzo.
- **Dopo:** nessun malus meccanico; la Filigrana «ronza» solo nei dialoghi (canon). Bottoni canon: `Torna all'Orlo` · `Scendi di nuovo`.
- *Psicologia:* perdita pulita e auto-attribuita («ho scelto io») = locus of control interno: la caduta insegna invece di bruciare; XP e sapere conservati = pavimento di competenza — nessuna sessione finisce «a zero».

### 2.5 Segnali UI della tensione (onesti)

| Grado | Spinte | Segnali |
|---|---|---|
| **Fiato** | 1-2 | bordo del Profondimetro ambra; ticker del Pegno con lucchetto aperto; bark leggeri della Cordata («Un piano. Uno. E ho contato io.») |
| **Ronzio** | 3-4 | la Filigrana pulsa ai bordi dello schermo; haptic a battito lieve alla schermata di Spinta; un layer musicale in più; bark preoccupati |
| **Silenzio** | 5+ | vignettatura scura; suoni che si rarefanno (il Pozzo «trattiene il fiato»); Profondimetro rosso; haptic a battito doppio; bark a monosillabi |

Regole: i segnali non riducono mai la leggibilità né alterano i bottoni; niente countdown; mai shake di RISALI o ingrandimento di SPINGI. Il Pegno visibile che cresce è il segnale principale: la posta è concreta, non astratta.

---

## 3. Due run d'esempio (Strato 2, giocatore lv ~12, partenza Orlo, P1-10 in Passo Rapido)

Ipotesi numeriche (→ I1): valore medio di un piano S2 ≈ 90-115 «Scaglie-eq» (Scaglie + materiali a prezzo Bilance); XP base ≈ 80-110/piano.

### Run A — prudente, «la Contabile» (~5 min)

| Piano | Evento chiave | M | Resa (Scaglie-eq) | Pegno cum. | Scelta | q affrontata |
|---|---|---|---|---|---|---|
| P11 | 2 incontri + raccolta | 1,00 | 90 | 90 | **SPINGI** (1ª) | — |
| P12 | tesoro + eco seguito | 1,25 | 119 | 209 | **RISALI** | 7% ✓ |

Banca: 209 × (1 + 4% retro) = **217 Scaglie-eq**. XP: 185 base (già al sicuro) + ~45 di bonus (quota M sui piani spinti + retro) alla banca. Risalita Contata: 2 tiri di corda (~20 s). Rischio totale corso nella tratta: 7%.

### Run B — avida, «la Fondista» (~9 min, finisce in caduta)

| Piano | M | Resa | Pegno cum. | Scelta | q del piano |
|---|---|---|---|---|---|
| P11 | 1,00 | 90 | 90 | SPINGI | — |
| P12 | 1,25 | 119 | 209 | SPINGI | 7% ✓ |
| P13 | 1,50 | 150 | 359 | SPINGI | 10% ✓ |
| P14 | 1,75 | 184 | 543 | SPINGI | 13% ✓ |
| P15 | 2,00 | 220 | 763 | SPINGI | 16% ✓ |
| P16 | 2,25 | 259 | 1022 | SPINGI | 19% ✓ |
| P17 | 2,50 | — | 1022 | **CADUTA** in combattimento | 22% ✗ |

Perso: 1022 Scaglie-eq di Pegno. Conservato: ~560 XP base, scoperte, tutto l'equip. Lasciato: un Eco di Caduta a P17 (qualcuno potrà soccorrerlo). Controfattuale mostrato nel riepilogo: bancare a P16 valeva 1022 × 1,20 = **1226**.
Sopravvivenza cumulata di una linea a 6 Spinte ≈ 0,93·0,90·0,87·0,84·0,81·0,78 ≈ **39%** → ~6 run su 10 così avide cadono. L'EV dei primi push è positivo; la varianza decide. È la lezione del gioco, raccontata dai numeri.

---

## 4. La Risalita Contata (il costo della banca — decisione di design)

**Meccanica.**
- Bancare è possibile **solo al Pianerottolo** (mai a metà piano) e **solo verso** l'Orlo o un avamposto già a monte.
- Al commit di RISALI il server marca il Pegno «in salvo»: la scommessa si chiude alla decisione (coerente con la schermata canon «Carico in salvo» / diario «hai scelto di risalire. Carico in salvo»).
- Da lì parte la risalita: **1 «tiro di corda» per strato** attraversato — swipe verso **l'alto**: il gesto si inverte (pilastro 1, chiusura incarnata del loop) — ~8-12 s a strato, con vignette leggere: echi incrociati, una battuta di Cordata, «briciole» (frammenti di Codex, mai Pegno). Da P15 ≈ 20-25 s; da P47 ≈ 50-60 s.
- Fermata intermedia: la destinazione può essere l'avamposto più vicino a monte (banca lì; la prossima run parte lì) o l'Orlo (servizi pieni). Riepilogo con bottoni canon: `Alle Bilance` · `Ai Crogioli` · `Scendi ancora`.
- **Cap di sessione sulla risalita (vincolo 2-10 min).** Per evitare che bancare da molto in fondo (es. P90→Orlo) sfori la sessione breve: (a) **tetto al tempo totale** di Risalita Contata, oltre il quale gli strati residui si comprimono; (b) **Passo Rapido anche in salita** sugli strati già cartografati e triviali (soglia P10), simmetrico alla discesa; (c) **viaggio rapido** tra avamposti già sbloccati. La risalita resta sicura e mai istantanea — il tetto comprime il *tempo*, non annulla il giro d'onore (audit #12; KPI «risalite abbandonate» in §12).

**Perché niente pedaggio in Scaglie (motivazione della scelta).**
1. Un pedaggio tassa la scelta **prudente** → incentivo perverso («spingo ancora per coprire il pedaggio») che sporca l'EV e punisce i nuovi giocatori.
2. I gold sink del progetto sono già assegnati a P18 (tasse di mercato) e P21 (pozzi di prestigio) dalla mappa delle vulnerabilità: un pedaggio qui sarebbe un doppio prelievo non coordinato.
3. Il mandato «col suo costo/tempo» è già pagato per intero da: **tempo di sessione che scala con la profondità** + **costo d'opportunità** (la tratta si chiude: per tornare a P47 si ridiscende da Bassofuoco) + **nessuna banca fuori da Orlo/avamposti**.

**Anti-bypass.** Nessun richiamo istantaneo esiste o esisterà: l'unico ritorno immediato è il Riavvolgimento, che costa l'intero Pegno. I Sigilli non toccano in alcun modo risalita, rischio o M (guardia P2W).

*Psicologia:* la risalita è il giro d'onore — peak-end rule: il costo in tempo diventa assaporamento della vittoria, e lo swipe inverso chiude fisicamente il cerchio aperto dallo swipe in giù.

---

## 5. Resilienza alla disconnessione (stato server-autoritativo)

### 5.1 Macchina a stati della run

```
in_corso ──(ultimo Passo del piano)──▶ in_spinta ──SPINGI──▶ in_corso (piano+1)
   │                                       │────RISALI────▶ in_risalita ──▶ chiusa_bancata
   │──HP 0──────────────────────────────────┴──HP 0───────▶ chiusa_caduta
(assenza del client, in qualunque stato) ▶ lo stato resta ESATTAMENTE com'è
```

Non esiste uno stato server «sospeso» che alteri la posta: «run in sospeso» è solo l'etichetta UI al rientro. Il documento run non cambia mai per assenza del giocatore.

### 5.2 Documento Firestore (schema v1)

```json
{
  "runs/{uid}/active": {
    "runId": "r_20260613_ab12",
    "stato": "in_spinta",
    "piano": 23,
    "passo": 4,
    "tratta": { "partenza": "mezzilume", "spinte": 3, "M": 1.75, "retro_pct": 12 },
    "pegno": {
      "scaglie": 412,
      "items": ["it_…"],
      "materiali": { "erbe_t2": 14 },
      "valore_eq": 705,
      "escrow": true
    },
    "xp_base_accreditata": 310,
    "seedPianoCorrente": "s_…",
    "lastEventId": 17,
    "decisione": { "attesa": true, "chiaveIdem": "r_20260613_ab12_spinta_3", "esito": null }
  }
}
```

### 5.3 Transazione banca/spingi — idempotente per costruzione
- `chiaveIdem = runId + "_spinta_" + spinteCount`: derivata dallo stato, non generata dal client → ogni retry della stessa decisione produce la **stessa** chiave; la Cloud Function (transaction Firestore) applica una volta sola e a ogni replay restituisce l'esito già calcolato.
- Il manifest del piano successivo (eventi, seed) è generato **dentro la stessa transazione** di SPINGI: uscire e rientrare non rerolla nulla. Ogni evento ha un `eventId` e il suo esito è rollato una sola volta lato server.
- Timeout client: 12 s + 3 retry esponenziali; oltre → banner canon «Connessione persa», stato locale in sola lettura.

### 5.4 Flusso di ripresa
1. Avvio app → fetch di `runs/{uid}/active`.
2. `in_spinta` → schermata «La Cordata ti aspetta — Pianerottolo P{N}»: Pegno e M intatti, **la stessa identica scelta**. Nessuna scadenza: la decisione attende per sempre.
3. `in_corso` → si riprende dal `lastEventId` (replay del log eventi). Un combattimento interrotto si congela lato server e riprende dallo stesso round: la sconfitta non viene mai «simulata in absentia».
4. `in_risalita` → il Pegno è già in salvo; la risalita riprende dai tiri mancanti (chiudere l'app non la salta).
5. Minigioco interrotto da crash → si applica l'esito mediano dell'auto-resolve (canon: la bravura dà bonus, la rete non punisce mai).

**Vincoli e garanzie.**
- **Una sola run attiva per account**: finché non risolvi, niente nuove discese né Staffette di discesa. Dalla superficie (via app) restano usabili mercato, Crogioli, gilda — ma il Pegno è in **escrow**: visibile, non vendibile/equipaggiabile/smontabile/cedibile.
- Promemoria dopo 48h: digest gentile («La tua Cordata aspetta al piano 23»), dentro i tetti notifiche di guida_stile — mai «torna o perdi».
- LiveOps: se un aggiornamento invalida un'istanza di piano, il server migra la run su un piano equivalente alla stessa profondità: Pegno, M e scelta intatti. Le run pendenti sopravvivono ai reset di stagione.
- **Garanzia assoluta:** il Pegno cambia stato solo per una decisione firmata dal giocatore o per una sconfitta risolta col giocatore presente. Nessuna perdita può derivare da rete, crash o uscita dall'app.

*Psicologia:* Zeigarnik etico — la run aperta richiama, ma nulla decade: il ritorno è curiosità, non paura.

---

## 6. Nessun aggiramento gratuito del rischio — vettori e contromisure

| # | Vettore | Contromisura |
|---|---|---|
| 1 | Uscire dall'app alla schermata di Spinta | lo stato resta `in_spinta`; al rientro stessa scelta, stesso seed: uscire non risolve né rerolla nulla |
| 2 | «Deposito» a metà run | la **Cesta di Cordata** libera slot ma viaggia con voi: `escrow=true`, persa alla caduta, consegnata alla banca. Nessun paranco consegna in superficie ciò che non è risalito — «il Banco non assicura ciò che non ha toccato l'Orlo» |
| 3 | Equipaggiare il drop per «salvarlo» | gli oggetti trovati in tratta restano flaggati Pegno anche se equipaggiati o usati; alla caduta si perdono. L'equip pre-run non è MAI a rischio |
| 4 | Vendere/listare il Pegno dalla UI di superficie | escrow: non listabile, non cedibile, non smontabile finché non bancato |
| 5 | Infornare materiali Pegno ai Crogioli per «lavarli» | in coda entrano solo materiali bancati; quelli Pegno si possono **prenotare**: la forgia parte automaticamente alla banca |
| 6 | Passare il Pegno a Staffette o Compagnia | le Staffette accettano solo beni bancati (rimando a P16) |
| 7 | Congelare per sempre una run persa a metà combattimento | il combattimento riprende dal log al rientro; finché non risolvi: niente nuove discese e Pegno in escrow → congelare è strettamente dominato |
| 8 | Oggetti-«assicurazione» che riducono la perdita | non esistono e non esisteranno: la mitigazione può ridurre la **probabilità** di caduta (mai sotto il clamp del 2% — P22), MAI la **penalità** |
| 9 | Pianerottolo come banca de facto | i Pianerottoli salvano posizione, mappa e stato — mai la posta: la banca vive solo a Orlo e avamposti |
| 10 | Aspettare il cambio stagione con run aperta | le run pendenti sopravvivono ai reset; la migrazione LiveOps conserva la posta |
| 11 | Consumabili trovati e usati in corsa | valore «speso dentro la run»: accettato by design (aiutano a non cadere → auto-bilanciante); nulla è estraibile senza banca |
| 12 | Ritirata di piano come uscita gratis | rinuncia alla ricompensa dell'incontro e può fallire; non banca mai nulla |

**Principio unico:** il Pegno cambia stato solo in tre modi — **banca** (commit firmato), **caduta** (sconfitta risolta col giocatore presente), o **resta dov'è**. Non esiste un quarto verbo.

---

## 7. Pianerottoli e flusso senza ritorni forzati

Accessibile a **ogni Pianerottolo**, senza tornare in superficie:
- **La Spinta** (tranne avamposti).
- **Cesta di Cordata** + auto-stack, raccolta automatica e conversione del surplus (regole P20; il convertito resta Pegno): nessuna interruzione per spazio, mai.
- **Riparazione rapida** — paga dal **saldo bancato** (spendere non è bancare).
- **Prenotazione Crogioli** — ricette in coda che partono alla banca; le code già attive in superficie continuano: «il fuoco lavora anche mentre scendi» (canon).
- **Fiato del campo** — recupero parziale automatico di HP/risorse della Cordata a ogni Pianerottolo (niente energy-gate, niente risalite per curarsi); scene di Legame rate-limited.
- **Bacheca d'Eco** — leggi/lascia messaggi a terra (P16).
- **Bilance in sola lettura** — prezzi correnti come carburante decisionale: la Vampa che gonfia i metalli è un motivo in più per spingere nelle Crepe Roventi.

In più **agli avamposti**: banca in loco, consegna/ritiro della Cesta, vendor essenziale, partenza avanzata, servizi estesi (perimetro esatto → P15/P18).

Risultato: l'unica ragione per risalire è **bancare** (o aver finito la sessione) — mai la logistica.

---

## 8. Memoria della mappa (allineato a P21)

- La cartografia personale è **permanente a livello account**: ogni piano completato resta rivelato (layout, landmark, nodi noti) in ogni visita e ridiscesa futura. Niente ri-rivelazione daccapo, mai.
- **Passo Rapido** sui piani noti e triviali (soglia di trivialità P10): traversata compressa, auto-resolve, velocità ×2/×4 — ridiscendere a P47 da Bassofuoco è un viaggio, non un replay.
- Nebbia **solo sul genuinamente nuovo**: piani mai visti, contenuti mutati (override di Risacca, mutatori endgame di P21, layer di Ondata) → si ri-rivela l'elemento, non il piano.
- I Segnavia altrui restano visibili anche sul noto (P4). La cartografia non è scambiabile (anti-boost); la condivisione di Compagnia → P14/P16.
- Implementazione: bitfield di rivelazione per piano nel documento giocatore (costo trascurabile, lettura in cache offline-friendly).

---

## 9. Loop di sessione e loop settimanale

### 9.1 Sessione (5-10 min)

```
ORLO / AVAMPOSTO (30-60 s)
  Mareografo (Marea di oggi) · Cordata (chi scende) · ordini e commissioni
        ▼ scendi — Passo Rapido sul già noto
TRATTA: 2-4 piani × (3-5 Passi) ──── 1-3 SPINTE
        ▼ RISALI ───────────▶ RISALITA CONTATA ──▶ BANCA
        ▼ caduta ──▶ RIAVVOLGIMENTO (Orlo, Pegno al Pozzo)
RIEPILOGO (20-30 s): Diario di Discesa · bancato/perso (+controfattuale) ·
  barra Ondata +Δ · forge pronte · scena di Legame se sbloccata
  bottoni canon: Alle Bilance · Ai Crogioli · Scendi ancora
```

Sessione corta (2-3 min): 1 piano dal proprio avamposto + banca al volo. Sessione lunga (~10 min): corsa a tappe attraverso un Varco.

### 9.2 Settimana (proposta — da validare nel doc LiveOps/Maree)

| Cadenza | Cosa | Note |
|---|---|---|
| Giornaliera | **Marea** annunciata dal Mareografo (max 1 cambio/dì — canon) | cambia il «dove conviene» di oggi |
| Giornaliera | ordini di gilda + refresh bacheca commissioni | si aggiungono; mai scadenze punitive |
| Settimanale (lun→dom) | **Boss di Compagnia**: boss asincrono di gilda, **finestra di contributo settimanale**, barra condivisa | a turni/asincrono, zero real-time; cadenza allineata a `compagnie` §11.1/§6.5 |
| Ricorrente (rotazione → LiveOps) | **Ondata** server-wide: **finestra 48h**, barra comune, piani-evento dal template di dungeon_structure §4 | 1 sola notifica d'avvio (canon); durata allineata a `compagnie` |
| Settimanale | classifiche di profondità e di tratta (l'esca dei Fondisti) + reset dei cap anti-farming (Soccorsi — P16) | |
| 8-10 settimane | Stagione: targhe stagionali, pass, mutatori | proprietà di P21 |

> **Autorità sulle cadenze:** il doc **LiveOps/Maree** è owner unico di rotazioni e durate (→ Q1 audit). I valori qui riflettono `compagnie` §11.1/§6.5 (Boss **settimanale**, Ondata **48h**) e sostituiscono i precedenti «72h» / «bisettimanale 4-5 gg» della v1 (audit #3).

---

## 10. Perché torno domani (appointment non predatorie)

- **La Marea del giorno** — occasione, mai punizione (canon): «oggi Vampa: le Crepe rendono» → pull di opportunità e curiosità.
- **Riposo del campo** — i compagni in panchina «riposano e si raccontano»: il primo schieramento di un compagno riposato dà un bark dedicato + un piccolo bonus di **Legame** (affinità, mai potenza). Si accumula max 1 giorno: niente hoarding, nessuna perdita se salti.
- **Crogioli** — la forgia notturna pronta al rientro (canon, «Campana dei Crogioli»).
- **Soccorsi che maturano** — «qualcuno che hai soccorso è risalito», ore dopo (canon): calore sociale, non FOMO.
- **Ordini di gilda e commissioni** — restano finché evasi.
- **Run in sospeso** — il loop aperto richiama (Zeigarnik) e nulla decade.
- **Il Richiamo** — max 1-2/settimana, mai consecutivo (canon).
- **Esplicitamente assenti:** energia, streak, countdown, login-reward a scalare, qualsiasi «torna o perdi» (non-goal canon).

---

## 11. Motivi psicologici — riepilogo per scelta

| Scelta di design | Leva psicologica |
|---|---|
| Pegno visibile che cresce (ticker) | endowment + escalation: la posta è concreta, non astratta |
| Ibrido forward-dominante | effort justification; evita il gambling «puro» da retroattivo |
| Una sola Spinta per piano | cadenza fissa della decisione: anticipazione ritmica senza fatica decisionale continua |
| Perdita 100% ma pulita (+XP e sapere conservati) | locus of control interno; pavimento di competenza → mai sessioni «a zero» |
| Risalita Contata | peak-end rule: il costo in tempo diventa giro d'onore; swipe inverso = chiusura incarnata |
| EV positivo decrescente | «spingere conviene» è insegnabile; lo stallo emerge dai numeri, non da un divieto |
| Avamposti come tappe + «Passa senza toccare terra» | goal gradient: il porto visibile fa accettare la Spinta; il varco crea le leggende dei Fondisti |
| Run sospesa senza decadimento | Zeigarnik etico: richiamo per curiosità, non per paura |
| UI di tensione onesta | arousal dalla posta reale; fiducia di lungo periodo (zero dark pattern) |
| Bark di Cordata alla Spinta | posta parasociale: si decide «davanti a qualcuno» (P3) |
| Controfattuale nel riepilogo di caduta | near-miss informativo, non punitivo: alimenta il «domani banco un piano prima» |

---

## 12. KPI attesi (target al lancio, bande)

| KPI | Target | Allarme |
|---|---|---|
| Durata sessione mediana | 5-7 min (p25 ~3 · p75 ~9) | <3 o >12 |
| Sessioni/giorno per DAU | 2,5-4 | — |
| Azioni/minuto | 8-12 tap (picchi 15-20 nel combat manuale) | <5: passività |
| **% run con ≥1 Spinta tentata** | 55-70% (D7+: 65-75%) | <40% curva timida · >85% rischio illeggibile |
| Spinte medie per run | 1,6-2,2 | — |
| % run chiuse in caduta | 18-25% | <15% molle · >30% frustrante |
| % del valore generato che viene bancato | 70-80% | — |
| Riprese di run sospese <24h | >90% | — |
| **Perdite da disconnessione** | **0 (hard)** | qualsiasi valore >0 |
| Spinta tentata nella sessione successiva a una caduta | 45-55% | <30%: la caduta brucia troppo |
| Risalite abbandonate a metà | <2% | >5%: Contata troppo lunga, comprimere |

---

## 13. Ipotesi (da validare)

1. **I1 — Numeri segnaposto.** Valori piano (90-115 Scaglie-eq in S2), q0=4%, ΔM 0,25/0,50, retro 4%/cap 40%: bande v1. La calibrazione vera spetta a P18/P22, con il vincolo EV +25-40% già rispettato by design.
2. **I2 — Durate.** 8-12 s/strato di Risalita Contata e 25-55 s/Passo da verificare nel prototipo Flutter+Flame.
3. **I3 — Cadenze settimanali.** Boss di Compagnia **settimanale** e Ondata a **finestra 48h** sono ora allineate a `compagnie` §11.1/§6.5 (v2); rotazione e durate finali restano proprietà del doc LiveOps/Maree (worldbuilding §6 rinvia «rotazione e durate»; → Q1 audit).
4. **I4 — Nomi nuovi.** Tratta, Risalita Contata, Cesta di Cordata, Spinta di Varco, Fiato/Ronzio/Silenzio, Passo Rapido, Fiato del campo, Ritirata di piano: tutti sostituibili senza impatto sistemico (ipotesi 1 del bible).
5. **I5 — Scouting di Cordata.** Quali compagni rivelano i modificatori del piano sotto alla schermata di Spinta: da definire nel doc compagni.
6. **I6 — Perimetro servizi avamposto.** Vendor e mercato ridotto: rinviato a P15/P18.
7. **I7 — Prima Discesa solo alla banca.** «La Loggia incide chi torna a raccontarla»: proposta qui, da ratificare in P21 (tocca targhe ed endgame).
8. **I8 — XP base mai persa.** Interpretazione di «mai livelli» estesa a «mai XP base»; i bonus XP (M + retro) restano nel Pegno. Da confermare nel doc progressione.

---

## 14. Checklist di coerenza (vs game_bible.md v1.0, i 6 pilastri e i vincoli)

- [x] **P1 — Il telefono è il Pozzo:** swipe giù = scendere, swipe su = Risalita Contata; Profondimetro sempre a vista e protagonista dei gradi di tensione.
- [x] **P2 — La Spinta:** una sola per piano (vincolo dungeon_structure); scelta a posta reale con perdita limitata al Pegno; avamposti = corse a tappe con «Passa senza toccare terra»; salto maggiore ai Varchi. I due punti lasciati aperti dal dungeon doc («meccanica del banca-in-loco» e «tier di moltiplicatore») sono ora definiti.
- [x] **P3 — Compagni con Legami:** bark canon nei gradi di tensione e alla Spinta; scene ai Pianerottoli; riposo del campo come appointment affettiva; hook scouting (I5).
- [x] **P4 — Presenza asincrona:** echi/segnavia nel mix eventi (10-15%); Eco di Caduta alla sconfitta (soccorso = buff, mai bottino); Bacheca d'Eco ai Pianerottoli; zero real-time.
- [x] **P5 — Dungeon vivo:** le Maree entrano nel calcolo di M/q e nel «perché torno domani»; Ondate e boss di Compagnia nel loop settimanale; piani-evento dal template canon §4.
- [x] **P6 — Prestigio inciso:** Prima Discesa legata alla banca (I7); Diario di Discesa nel riepilogo; classifiche di profondità e di tratta.
- [x] **Mobile verticale, una mano, 2-10 min:** Passi da 25-55 s, cap incontri per piano, sessione corta da 2-3 min possibile, controlli in thumb-zone.
- [x] **Multiplayer leggero:** nulla di real-time; boss e Ondate a contributo asincrono; staffette fuori dal Pegno.
- [x] **Server autoritativo:** stati run, seed, esiti, M, q, escrow e transazioni idempotenti lato Cloud Functions; il client vede solo bande.
- [x] **Zero pay-to-win:** i Sigilli non toccano rischio, risalita o M; la Cesta è comodità non competitiva; nessuna assicurazione acquistabile, mai.
- [x] **Auto-resolve a risultato medio:** minigiochi solo bonus; crash nel minigioco → mediana; trivialità → one-tap e Passo Rapido (P10).
- [x] **Vulnerabilità assegnate al Prompt 9 (mappa patch):** disconnessione nei momenti decisionali ✔ §5; aggiramento via deposito/annullamento penalità ✔ §6; obbligo di ritorni per depositare/elaborare ✔ §7 (con P12/P18); fog su aree completate ✔ §8 (con P21).
- [x] **Coerenza con guida_stile:** schermate canon rispettate («Solo uno. Decidi tu.», «Riavvolto», «Carico in salvo», bottoni del riepilogo); notifiche dentro i tetti anti-spam; tono mai punitivo.
- [x] **Coerenza con worldbuilding:** Riavvolgimento, Pegno e Filigrana con semantica canon; il «ronzio» resta flavor senza malus; Banco e Fondisti come voci culturali della scelta.
- [x] **Mondo 100% originale:** ogni termine nuovo è inventato per il progetto; nessun riferimento a IP esistenti.
- [x] **Qualità richiesta:** diagrammi testuali (§1, §5.1, §9.1); motivo psicologico per ogni scelta (inline + §11); KPI (§12); JSON per le tabelle dati (§2.3, §5.2); ipotesi in sezione dedicata (§13); checklist presente; output in italiano.
- [x] **Riconciliazione audit Ghiera v1.0 (v2):** risolte #9 (trigger Riavvolgimento §2.4), #3 (cadenze §9.2 + I3, con LiveOps/Maree marcato autoritativo), #10 (confine q-floor §2.3), #12 (cap tempo risalita §4); Q3 (curva Spinta) lasciata al Simulatore P38, non alterata; fix di competenza di altri doc (rename «Slancio», scope di Schermo in `layer_sociale`) non applicati qui.
