# COMPAGNIE & GILDE — v2.0
**Progetto:** *Ghiera* · **Riferimenti:** game_bible.md v1.0 (sistema 8, P4/P6), core_loop.md v1.0 (Pegno, M, Boss di Compagnia, Ondate), combattimento_v1.md v1.0 (stat, danno, CAP duri), worldbuilding_v1.md v1.0 (tassonomia Distretti, **autoritativo**), mercato-player-driven (owner economia/sink) · **Data:** 14 giugno 2026
**Stato:** proposta v2 — risponde al brief Compagnie. Tutti i numeri sono **bande su Remote Config** (mai hardcoded; server autoritativo). Nomi nuovi sostituibili (ipotesi 1 del bible).

> **Changelog v1→v2 (riconciliazione audit_coerenza_ghiera v1.0).** Risolte le contraddizioni che toccavano questo doc: (#3) cadenze evento ratificate qui come autoritative; (#5) Distretti riallineati ai 5 del worldbuilding; (#7) Influenza ridefinita come sotto-punteggio del framework reputazione unificato; (#8) economia/sink/pedaggi rimandati a `mercato` come owner unico; (#13) «Staffetta» qualificata come *di Compagnia*; (#14) mentorship con owner unico (questo doc). Ridotto a MVP il voto di Consiglio (Sez. 3B audit).

**Decisioni concordate in chat:**
- Roster: **5→30**, elevabile a **40** via prestigio di Compagnia (non a pagamento).
- Centralità: **Consigliate, non obbligatorie** → ogni contenuto core resta 100% solo (Cordata = party affettivo). I vantaggi di Compagnia sono **economici / sociali / di comodità / di prestigio**, **mai potenza** (no p2w, no muro per i solitari).
- Consiglio dei Distretti: **mix curato** (def. §8).

> Glossario: uso **Compagnia** (canon) ovunque; "gilda" resta sinonimo colloquiale. **Contributo** = unità verificata lato server (danno calcolato dalle stat reali + RNG server, §combattimento) — **non trasferibile** tra account.

---

## 1. Creazione & identità

Fondazione via Cloud Function: costo in **Scaglie** + livello avventuriero minimo. Il fondatore diventa **Capo**.
- **Nome** unico (filtro profanità + filtro IP), **Stemma** (crest cosmetici, alcuni gratuiti, altri in **Sigilli** — solo estetica), **Motto**, **Statuto** (politica di reclutamento: Aperta / Su candidatura / A invito).
- Identità persistente in Firestore `companies/{id}`; ogni scrittura sensibile (roster, banca, ruoli) passa da Functions idempotenti.

**Pilastri:** P4 (presenza asincrona), P6 (prestigio — lo Stemma e le targhe diventano segno nel mondo, §4).

---

## 2. Ruoli & permessi

Quattro ruoli gerarchici + un tag ortogonale (**Mentore**, §9). Permessi minimi e leggibili.

```json
{
  "ruoli": {
    "Capo":      { "max_per_compagnia": 1, "cede_con": "passaggio_di_consegna o inattività 30g", "permessi": ["sciogli","modifica_statuto","promuovi_fino_a_ufficiale","banca_totale","imposta_fasi_boss","designa_voto_consiglio","gestisci_sala"] },
    "Ufficiale": { "max": "scala col livello (§3)", "permessi": ["invita","espelli_membro_recluta","gestisci_sala","imposta_fasi_boss","modera_chat","gestisci_ordini","banca_prelievo_cappato"] },
    "Membro":    { "permessi": ["banca_deposito","banca_prelievo_cappato","contribuisci_boss_ondata","usa_sala","staffetta_di_compagnia"] },
    "Recluta":   { "permessi": ["banca_deposito","contribuisci_boss_ondata","usa_sala"], "nota": "promozione a Membro dopo soglia attività verificata (anti-sybil)" }
  },
  "tag_ortogonali": ["Mentore"]
}
```

---

## 3. Progressione di Compagnia

XP di Compagnia da attività **verificata** dei membri (Pegni bancati, Contributo a Boss/Ondate, ordini evasi, craft col Punzone, Staffette di Compagnia). **Nessun buff di combattimento dal livello** (preserva opzionalità e zero-p2w): i livelli sbloccano **capacità, sociale, economia, cosmetica, comodità**.

```json
{
  "progressione_v1": [
    { "lv": 1,  "roster": 5,  "slot_ufficiali": 1, "slot_ordini": 1, "slot_mentor": 1, "sblocchi": ["Atrio","Deposito base"] },
    { "lv": 2,  "roster": 8,  "slot_ufficiali": 1, "slot_ordini": 2, "slot_mentor": 1, "sblocchi": ["Bacheca ordini","Sala dei Cimeli"] },
    { "lv": 3,  "roster": 12, "slot_ufficiali": 2, "slot_ordini": 2, "slot_mentor": 2, "sblocchi": ["Tavolo delle Spedizioni (Boss/Staffetta di Compagnia)"] },
    { "lv": 4,  "roster": 16, "slot_ufficiali": 2, "slot_ordini": 3, "slot_mentor": 2, "sblocchi": ["Focolare (mentorship)","sconto pedaggi mercato intra-Compagnia (comodità, cappato; pedaggi/sink definiti in `mercato`, owner economia)"] },
    { "lv": 5,  "roster": 20, "slot_ufficiali": 3, "slot_ordini": 3, "slot_mentor": 3, "sblocchi": ["Crogiolo condiviso (stazione craft di gruppo)"] },
    { "lv": 6,  "roster": 24, "slot_ufficiali": 3, "slot_ordini": 4, "slot_mentor": 3, "sblocchi": ["Banner di Compagnia stagionali"] },
    { "lv": 7,  "roster": 27, "slot_ufficiali": 4, "slot_ordini": 4, "slot_mentor": 4, "sblocchi": ["peso influenza distretti +1 tier (cappato, §8)"] },
    { "lv": 8,  "roster": 30, "slot_ufficiali": 4, "slot_ordini": 5, "slot_mentor": 4, "sblocchi": ["Sala completa","Facciata pubblica visitabile"] },
    { "lv": 9,  "roster": 34, "slot_ufficiali": 5, "slot_ordini": 5, "slot_mentor": 5, "sblocchi": ["PRESTIGIO: titolo di Compagnia"], "richiede": "Cresta di Prestigio (vedi sotto)" },
    { "lv": 10, "roster": 40, "slot_ufficiali": 6, "slot_ordini": 6, "slot_mentor": 6, "sblocchi": ["PRESTIGIO: stemma animato cosmetico"], "richiede": "Cresta di Prestigio" }
  ],
  "cresta_di_prestigio": "valuta di sblocco NON acquistabile, generata solo da imprese collettive verificate (kill Boss, scaglioni Ondata, Prime Discese di membri). Sblocca 30→40 e i cosmetici di prestigio."
}
```

---

## 4. Sala di Compagnia (arredabile · monetizzazione etica)

Spazio persistente reso come stanze UI (illustrazione statica + hotspot interattivi). **Palcoscenico sociale** e vetrina di P6.

**Stanze:** Atrio (lobby, presenze, Stemma) · **Sala dei Cimeli** (trofei) · Deposito (banca di Compagnia) · Tavolo delle Spedizioni (plancia Boss + Staffette di Compagnia) · Focolare (mentorship/social) · Bacheca (ordini).

**Trofei auto-generati da imprese reali** (P6, mai acquistabili): targhe «Prima Discesa Piano N — *[membro]*», stendardi kill-Boss datati, banner di scaglione Ondata, vetrina dei **Punzoni** dei migliori artigiani della Compagnia. La Facciata pubblica (Lv8) li rende visibili alle altre Compagnie → flex sociale onesto.

**Arredo — tre fonti, tutte cosmetiche:**
1. **Guadagnato** (prestigio): trofei/decori da Boss, Ondate, milestone — il pezzo più ambito.
2. **Craftato** dagli artigiani della Compagnia (aggancio economia/Punzone).
3. **Comprato in Sigilli**: decori puramente estetici.

**Etica della monetizzazione (regole dure):** i Sigilli comprano **solo estetica**. La capienza roster, gli slot e i buff **non sono mai acquistabili** (gated dal livello guadagnato). Nessun arredo dà potenza, sconto competitivo o vantaggio sui rivali. Coerente con bible §7.3 e core_loop §14 (i Sigilli non toccano rischio/M/risalita).

**Pilastri:** P6 (prestigio inciso), P4 (spazio sociale asincrono).

---

## 5. Boss di Compagnia (cooperativo asincrono)

Ciclo **settimanale** (apertura lunedì). Ogni membro versa **Contributo** durante la settimana tramite **Assalti**: scontri server-autoritativi contro il boss con la propria Cordata. Il danno si accumula su una **barra HP condivisa**. Zero real-time, scritture differite.

**Fasi tattiche decise dagli ufficiali (agency, non micro-gestione):** il boss ha fasi (scudo da rompere, vulnerabilità elementale, finestre di rottura). Gli ufficiali scelgono per ciascuna fase **un Piano Tattico tra opzioni curate** (es. «concentra la testa sinistra», «rompi lo scudo prima del DPS»); gli Assalti dei membri seguono il piano e ne ricevono il bonus contestuale. Cambio piano = scrittura differita visibile a tutti.

**Budget Assalti:** N Assalti/giorno per membro (refresh giornaliero) → richiede gioco sostenuto, non un dump unico; smussa anche il carico Firestore.

**Ricompense:** vedi §7 (scaglioni di **Contributo individuale assoluto**: Scaglie + materiali + decoro cosmetico) **+** prestigio collettivo per la kill (trofeo in Sala, classifica). I materiali/Scaglie del boss sono **ottenibili anche in solo** (parità): il boss aggiunge **bundle + cosmetici di prestigio**, non potenza esclusiva.

**HP scaling sabotaggio-proof:** §6.

**Pilastri:** P4, P5 (Pozzo vivo), P6.

---

## 6. Integrità di Ondate e Boss — scaling anti-astensione & anti-collusione

È il cuore tecnico del brief. Principio: **partecipare è strettamente dominante; astenersi o ridurre il Contributo non può MAI agevolare l'evento, né diluire il premio pro-capite.**

### 6.1 Ricompensa = Contributo individuale **assoluto** (mai quota relativa)
La ricompensa del singolo è `R(cᵢ)` — funzione **a scaglioni, monotona non-decrescente** del **proprio** Contributo `cᵢ`, **indipendente da N e dagli altri**.
→ Il premio pro-capite a parità di `cᵢ` è **invariante rispetto a N**: in mille o da solo, lo stesso `cᵢ` rende identico `R`. Nessuna diluizione possibile, mai sotto «la soglia del singolo» (è letteralmente lo stesso valore). La barra collettiva **non** decide le ricompense individuali → niente da sabotare per renderle facili.

### 6.2 HP monotono e a margine positivo (Boss e barra evento)
HP cresce **solo quando un membro inizia davvero a contribuire** (primo Assalto verificato = opt-in giocando; chi non gioca è neutro, non aggiunge HP).

```
HP = HP_base + Σ_j  w_j        con  w_j = ρ · ê(j),  ρ < 1  (banda: ρ ≈ 0.6)
ê(j) = contributo atteso dal server per il membro j (da stat/livello, CAPPATO)
```

**Invariante (dimostrazione):** per un partecipante attivo che rende ~`ê(j)`, l'effetto netto sul margine di kill `(Σc − HP)` è
`Δ_margine(j) = c_j − w_j = ê(j) − ρ·ê(j) = (1−ρ)·ê(j) > 0`.
→ **ogni partecipante aggiunge margine positivo**; togliere/astenersi **riduce** il margine (perdi `c` ma «risparmi» solo `ρ·c`, con ρ<1). L'unico modo di abbassare l'HP è abbassare la partecipazione attiva, che abbassa il Contributo **di più** (fattore 1/ρ) → l'evento diventa **più difficile**. Monotonia garantita; astensione **non agevola mai**.
Il saboteur «attivo ma sotto-soglia» alza `w_j` e versa poco: **danneggia** la Compagnia (HP su, danno giù) **e** non farma premi (suo `cᵢ` basso → `R` basso). Visibile in telemetria (§6.4) → espulsione.

### 6.3 Anti-collusione & anti-farm (rendimenti decrescenti + tetti)
```json
{
  "non_trasferibilita": "NON esiste alcuna azione per donare/scambiare Contributo o danno tra account. cᵢ è intrinseco agli esiti server-validati dell'account i. Vettore di collusione = assente per costruzione.",
  "danno_verificato": "il danno è calcolato server-side dalle stat reali + RNG (combattimento_v1). cᵢ non può superare ciò che la build produce (CAP duri) → niente danno iniettato/gonfiato.",
  "soft_cap_e_DR": { "soft_cap_S": "banda", "oltre_S": "c_eff = S + (c − S)·α, α∈(0,1)", "effetto": "lo scaglione massimo resta raggiungibile col gioco genuino ma a costo crescente; nessuna farm illimitata" },
  "budget_assalti": "tetto Assalti/giorno per account → Contributo richiede gioco sostenuto, non un dump",
  "sybil": "Reclute/alt nuovi: ê≈0 → non riducono HP utilmente e non farmano premi; nel Boss un alt in roster ALZA HP (w_j>0) senza versare → autolesionista. Roster cap (≤40) limita l'imbottitura."
}
```

### 6.4 Telemetria delle anomalie di partecipazione
Segnali calcolati lato server, flag → quarantena provvisoria del Contributo sospetto (conta in barra ma escluso dai premi fino a review) + flag visibile agli ufficiali + coda di revisione.

```json
{
  "segnali": [
    { "id": "ratio_contributo_atteso", "regola": "cᵢ/ê(i) ben oltre 1 → exploit di danno" },
    { "id": "distribuzione_intra_compagnia", "regola": "Gini/varianza fuori baseline (uniformità collusiva o concentrazione estrema)" },
    { "id": "dormienza_poi_burst", "regola": "account inattivo poi grande Contributo a ridosso della scadenza" },
    { "id": "account_nuovo_materiale", "regola": "basso account-age/livello con Contributo rilevante → sybil/boost" },
    { "id": "clustering_temporale", "regola": "molti Contributi in finestra strettissima / ultima ora" },
    { "id": "churn_roster", "regola": "join di massa pre-evento + leave post → pattern carry/farm" },
    { "id": "cadenza_assalti", "regola": "regolarità inumana → automazione" },
    { "id": "correlazione_cross_account", "regola": "device/IP fingerprint condivisi (App Check) tra contributori 'rivali' → ring di collusione" }
  ]
}
```

### 6.5 Ondate (server-wide · 48h · pilastro 5)
Finestra **48h**, **barra globale** server-wide, **log dei contributi**, ricompense **cosmetiche / di prestigio a scaglioni**.
- **Doppio canale, entrambi monotoni:** (a) **scaglioni individuali assoluti** `R(cᵢ)` (titoli, banner, decori, targhe) — §6.1; (b) **milestone server-wide** quando la barra globale supera soglie → cosmetico sbloccato per **tutti** i partecipanti. Più partecipazione = solo più upside comunitario; **nessun fail-state** che costi al singolo → niente da sabotare.
- **Niente potenza** nelle ricompense Ondata (coerente «cosmetiche/di prestigio» del brief + zero-p2w).
- Stessa integrità di §6.2–6.4. **Cadenza ratificata qui (autoritativa, #3 audit):** finestra Ondata = **48h**, ciclo = **bisettimanale**. Core_loop §9.2 (vecchio «4-5 gg bisettimanale») va allineato a questo doc.

```json
{
  "scaglioni_individuali_v1": [
    { "tier": 1, "soglia_contributo": "C1", "boss": ["Scaglie+", "materiali comuni", "decoro cosmetico T1"], "ondata": ["banner T1", "punti prestigio"] },
    { "tier": 2, "soglia_contributo": "C2", "boss": ["Scaglie++", "materiali non comuni", "decoro T2"], "ondata": ["titolo stagionale", "banner T2"] },
    { "tier": 3, "soglia_contributo": "C3", "boss": ["Scaglie+++", "materiali rari", "decoro T3"], "ondata": ["targa permanente", "emote/effetto cosmetico"] },
    { "tier": 4, "soglia_contributo": "C4 (oltre soft-cap: DR attiva)", "boss": ["cosmetico di prestigio boss"], "ondata": ["cosmetico di prestigio Ondata"] }
  ],
  "milestone_server_ondata": "M1<M2<M3 sulla barra globale → cosmetici comunitari per tutti i partecipanti (puro upside, monotono)"
}
```

---

## 7. Scaglioni di ricompensa — vedi §6.5 (JSON unificato)
I premi di Boss e Ondata derivano **solo** dal Contributo verificato a scaglioni assoluti (§6.1) + prestigio collettivo per il traguardo. Materiali/Scaglie del Boss hanno **parità solo** (ottenibili anche in solitaria).

---

## 8. Influenza sui Distretti & Consiglio dei Distretti (mix curato)

Ghiera è ad anello: **5 Distretti** allineati al **worldbuilding (autoritativo, #5 audit)**: **Orlo** (compagni/social), **Bilance** (mercato), **Crogioli** (forgia/craft), **Insegne** (prestigio/targhe), **Loggia** (scouting/scoperta). *(Mappatura dai temi v1: Fucine→Crogioli, Mercanti→Bilance, Cartografi→Loggia, Focolare→Orlo, Loggia v1→Insegne.)*

**Influenza** per distretto da attività **verificata** pertinente (es. Crogioli←craft+Provenienza; Bilance←volume mercato; Loggia←Prime Discese+scouting; Orlo←Legami+mentorship; Insegne←targhe+imprese). Accreditata **alla Compagnia** e, in quota, **al cittadino** (i solitari accumulano reputazione → hanno voce).

> **Reputazione unificata (#7 audit).** L'Influenza **non** è un sistema reputazione a sé: è un **sotto-punteggio** del framework reputazione unificato (insieme a artigiano, soccorritore, compagnia), che possiede metriche e regole anti-wash condivise. Questo doc **referenzia** quel framework, non lo ridefinisce.
> **Economia (#8 audit).** Pedaggi, escrow, sink e tasse citati qui sono **definiti in `mercato`** (owner unico dell'economia in Scaglie); §8 li usa, non li ridefinisce.

**Composizione (curata):**
```json
{
  "consiglio_v1": {
    "distretti": 5,
    "seggi_per_distretto": { "top_K_compagnie": 3, "criterio": "influenza ROLLING (emivita ~4 settimane → niente lock permanente)" },
    "voto": {
      "cadenza": "settimanale",
      "opzioni": "MVP v2 = 1 buff CURATO per distretto/settimana (riduzione di complessità, Sez.3B audit); target a regime 3–4 opzioni quando la tassonomia Distretti è stabile",
      "peso_compagnia": "w = min(W_max, sqrt(influenza))  → cap + rendimenti decrescenti: la più grande NON decide da sola (serve coalizione = la 'politica')",
      "blocco_cittadini": "voto aggregato dalla reputazione individuale (ogni giocatore, anche senza Compagnia) = 1 blocco cappato per distretto → voce ai solitari"
    },
    "esito": "l'opzione vincente = BUFF server-wide del ciclo, NON di potenza"
  },
  "buff_curati_esempi": [
    "+ resa di raffinazione (Crogioli)", "sconto pedaggi di mercato (Bilance)",
    "il Mareografo rivela la Marea di domani (Loggia)", "anteprima doppia delle commissioni",
    "+ Legame dal riposo del campo (Orlo)", "decoro stagionale di distretto (Insegne)"
  ],
  "mai": "ATK/DIF/HP/crit o qualunque cosa tocchi rischio q / Moltiplicatore M / Spinta (vincolo zero-p2w)",
  "anti_cattura": "decadimento influenza (rolling) + cap peso + DR + sole opzioni curate. I buff sono server-wide (giovano anche ai rivali) → nessun incentivo competitivo a monopolizzare: si vince solo il prestigio di 'aver dettato l'agenda'."
}
```

**Pilastri/vincoli:** agency politica **senza PvP real-time** (P4); buff **non di potenza** tra opzioni curate; i solitari restano rilevanti (gilde non obbligatorie).

---

## 9. Mentorship di Compagnia

> **Owner unico (#14 audit).** Questo paragrafo è la **fonte di verità** della mentorship. La pista «Lignaggio» di `layer_sociale` **referenzia** questo sistema e non lo ridefinisce (evita la doppia definizione).

**Mentore** (soglia veterano/livello) ↔ **Allievo** (account genuinamente nuovo: gate account-age + livello). Pairing facilitato dalla Compagnia (opzionale anche verso reclute esterne, per reclutare).

**Ricompense cosmetiche per entrambi**, sbloccate ai **traguardi verificati dell'Allievo** (prima Prima Discesa, primo Pegno profondo bancato, livello X, primo craft col Punzone): emblema in coppia, titoli «Maestro/Allievo», decoro per la Sala.
- *Aiuto onboarding opzionale (non potenza, tunable):* pacchetto una-tantum di Scaglie/materiali o nudge XP iniziale per l'Allievo — comodità non competitiva; i **premi** restano cosmetici (brief).

**Anti-abuso:** premio del Mentore legato ai traguardi **verificati** (non al solo pairing); tetto allievi concorrenti/totali; **DR** sui premi ripetuti; cooldown anti-churn; flag «pair-and-drop» e mentore↔alt (fingerprint, §6.4).

---

## 10. Solo-friendly (non obbligatorietà)
Esplicito: discesa, Spinta, Cordata, mercato, Prime Discese e **contributo individuale alle Ondate** sono pienamente accessibili in solitaria. La Compagnia aggiunge **sociale + economia + prestigio + comodità + Boss collettivo**, mai potenza necessaria. I buff di Distretto sono server-wide → un solitario ne gode comunque. Coerente con «Consigliate, non obbligatorie».

---

## 11. Ipotesi (da validare)
1. **Cadenze (RATIFICATE in v2, autoritative qui — #3 audit).** Boss di Compagnia = ciclo **settimanale** (finestra = la settimana; core_loop §9.2 proponeva 72h → va allineato a questo doc). Ondata = finestra **48h**, ciclo **bisettimanale**. Resta **tunable** via Remote Config; il doc LiveOps eredita questi valori, non li rinegozia.
2. **Numeri come bande Remote Config:** ρ≈0.6, soft-cap S, α, W_max, K=3 seggi, emivita influenza 4w, soglie C1..C4 e milestone M1..M3 → calibrazione a P18/P22.
3. **Unità di Contributo** = danno verificato (combattimento_v1); mappatura danno→punti e definizione di `ê(j)` da fissare col doc economia/bilanciamento.
4. **5 Distretti allineati a `worldbuilding` (autoritativo, #5 audit):** Orlo, Bilance, Crogioli, Insegne, Loggia. La mappatura tematica dell'Influenza (§8) è risolta; restano da confermare solo i pesi/quote col doc economia.
5. **Mentorship cross-Compagnia** abilitabile o meno: default «facilitata dalla Compagnia, apertura opzionale alle reclute esterne».
6. **Ricompense Boss in materiali/Scaglie**: assunta **parità solo** (nessun materiale esclusivo); da confermare col doc drop/crafting.

---

## 12. Checklist di coerenza (vs game_bible.md v1.0, i 6 pilastri e i vincoli)
- [x] **P1 — Telefono = Pozzo:** sistemi di Compagnia sono UI/asincroni; gli Assalti restano discese a scroll col Profondimetro (nessun nuovo gesto).
- [x] **P2 — La Spinta:** i premi di Compagnia non toccano `q`/`M`/perdita (§4, §8 «mai»); il Contributo nasce da run reali.
- [x] **P3 — Compagni con Legami:** il solo resta un party (Cordata) — §10; mentorship e Focolare nutrono il sociale senza obbligo.
- [x] **P4 — Presenza asincrona:** Boss, Ondate, Consiglio, Staffette, Sala: tutto a scritture differite, **zero real-time**.
- [x] **P5 — Dungeon vivo:** Boss di Compagnia + Ondate server-wide nel loop settimanale (core_loop §9.2).
- [x] **P6 — Prestigio inciso:** Sala dei Cimeli, trofei auto-generati, targhe di Prima Discesa dei membri, Punzoni in vetrina, Cresta di Prestigio.
- [x] **Mobile verticale, 2-10 min, una mano:** Assalti = run brevi col budget giornaliero; gestione Compagnia in viste UI tap-only.
- [x] **Multiplayer leggero, niente real-time:** §6 e §8 interamente asincroni/a turni.
- [x] **Server autoritativo:** danno, Contributo, HP, scaglioni, influenza, voti, premi validati da Cloud Functions idempotenti; client legge cache.
- [x] **Zero pay-to-win:** Sigilli = solo estetica (§4); capienza/slot/buff guadagnati; buff Distretto non di potenza; nessuna potenza esclusiva da Boss/Ondata.
- [x] **Auto-resolve a risultato medio:** gli Assalti usano il combattimento auto-resolve (bravura = bonus, mai cancello).
- [x] **Anti-astensione (sabotaggio-proof):** invariante `Δ_margine=(1−ρ)·ê>0` (§6.2) → partecipare sempre dominante; ricompensa assoluta → pro-capite mai sotto la soglia del singolo (§6.1); telemetria §6.4.
- [x] **Anti-collusione:** Contributo **non trasferibile** + danno verificato + soft-cap/DR + budget Assalti + sybil-guard (§6.3).
- [x] **Mondo 100% originale:** Compagnia/Cresta di Prestigio/Distretti/Assalto inventati per il progetto; nessun riferimento a IP esistenti.
- [x] **Qualità richiesta:** ipotesi in sezione dedicata (§11); JSON per le tabelle dati (§2,3,6,8); checklist presente; output in italiano.
