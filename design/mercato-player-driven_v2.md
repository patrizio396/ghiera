# Design del mercato tra giocatori — Economia player-driven

> **Riconciliazione Ghiera v1.0 → v2.** Documento riportato a canon e bonificato dalle problematiche d'audit #1, #2, #7, #8 e dalle domande aperte Q4/Q5. Modifiche applicate: re-skin terminologico (Scaglie, Tinte, Compagnia, Punzone, Provenienza, grezzi, Pozzo/Piani/Spinta, Bilance); **rimossa la riga "Drop di potere top (raid/dungeon) → BoP"** (descriveva contenuto inesistente); allineamento al modello crafting; framework di reputazione unificato; owner unico dell'economia dichiarato; checklist di coerenza + mappatura ai pilastri in coda.

**Assunzioni:** MMO a liquidità media (qualche migliaio di trader attivi), **un solo mercato condiviso** (le Bilance), **Scaglie** come valuta principale e pozzo. Inventario **misto**: consumabili fungibili + **gear craftato unico**, i cui affissi sono *scelti* in craft (Glifo) e che porta **Punzone** e **Provenienza** immutabili. I drop del Pozzo danno **grezzi/materiali**, mai item best-in-slot: il meglio nasce dal craft (coerente con `mestieri_crafting`). Le soglie scalano con la popolazione.

---

## 1. Asta vs Bacheca ordini → ibrido per tipo di bene

Con inventario misto, nessun modello puro basta da solo.

| | Bacheca ordini (order book) | Asta / listing market |
|---|---|---|
| Adatto a | beni **fungibili** (materiali, grezzi, consumabili, Tinte in stack) | beni **unici** (gear craftato con affissi scelti, Punzone) |
| Match | automatico, prezzo-tempo (buy ↔ sell) | il compratore ispeziona e compra/rilancia |
| Liquidità | alta, spread stretti, prezzo di riferimento pulito | bassa, ogni pezzo è un SKU a sé |
| Rischio | poco — c'è un vero prezzo di mercato | spam se ci infili i fungibili |

**Raccomandazione: un'unica interfaccia, due motori sotto.**

- **Fungibili → libro ordini a doppia entrata.** Liquidità immediata, prezzo trasparente; la bacheca commissioni per le commodity *è* il lato acquisti del libro.
- **Gear unico → listing market con ricerca ricca** (affissi, Punzone, Provenienza) + asta a tempo opzionale per i pezzi rari. Qui vivono reputazione e Provenienza.

Non forzare il gear in un order book (non si fa match su affissi/Punzone) né i fungibili in listing singoli (frammentano la liquidità e uccidono il segnale di prezzo).

---

## 2. Scambiabile vs Vincolo

Principio guida: **il vincolo è il freno sul "potere-per-Scaglie".** Più un oggetto scorcia la progressione verticale, più stretto il vincolo; più è cosmetico/orizzontale/consumabile, più libero scambia. È anche la prima leva anti-RMT: poiché il meglio **si crafta** ed è vincolato all'equip, e i drop del Pozzo sono **solo grezzi liberi**, l'RMT non ha potere-pronto da vendere.

| Categoria | Vincolo | Perché |
|---|---|---|
| Materiali, grezzi, consumabili, **Tinte** | libero | sono la linfa dell'economia, la circolazione è lo scopo |
| Gear craftato (finito, col Punzone) | **si vincola all'equip (BoE)** | l'artigiano lo vende; una volta equipaggiato esce dal mercato → sink naturale sull'offerta |
| Scaglie, oggetti quest | vincolati all'account | mai monetizzabili |
| Cosmetici da Sigilli | vincolati all'account | evita che diventino un canale RMT |

> **Il prestigio circola come informazione (Q5).** Anche dopo che il gear si è vincolato all'equip, il *record* di **Punzone** e **Provenienza** resta **pubblico nel Registro dei Punzoni**: il pezzo esce dal mercato, ma la fama dell'artigiano continua a girare. Così "il mio Punzone gira alle Bilance" resta vero pur con il vincolo BoE che protegge l'offerta.

---

## 3. Tasse come pozzo di valuta

> **Owner unico dell'economia.** Questo documento è la **fonte di verità unica** del mercato e dei sink in Scaglie (P18). Tasse, escrow, banding e dial macro si definiscono **solo qui**; `core_loop`, `mestieri_crafting` e `compagnie` vi rimandano invece di ridefinirli.

Le faucet (mob, quest, vendita a NPC) immettono Scaglie → inflazione. La tassa di mercato è il sink che **si autoregola**: scala col valore scambiato, quindi più Scaglie circolano, più ne drena. **Le Scaglie tassate vengono cancellate, non redistribuite** (modello faucet–drain). Due componenti:

- **Deposito di pubblicazione** (pagato subito, anti-spam) → vedi §7.
- **Commissione sulla vendita** (% sul prezzo reale alla riuscita, cancellata) → il sink vero.

---

## 4. Bacheca commissioni (ordini di acquisto diegetici)

Due tipi:

- **Ordini su commodity** = il lato acquisti del libro ordini. *"Voglio 500 minerali a ≤ 2 Scaglie."* I **raccoglitori** ci vendono dentro all'istante.
- **Commissioni di crafting (su misura)** = un giocatore posta *"voglio una lama con [questi affissi/questa Tinta], budget X, entro Y"*. Un **artigiano** la prende in carico, la crafta col suo Punzone, consegna; l'escrow rilascia il pagamento.

**Meccaniche:**

- **Escrow obbligatorio**: le Scaglie del compratore sono bloccate alla pubblicazione → niente ordini falsi che bruciano materiali e tempo dell'artigiano.
- **Fulfillment parziale** per gli stack.
- **Scadenza** dell'ordine.
- **Reputazione** accumulata al completamento (→ §5).

Il pagamento è tassato e loggato come qualsiasi transazione → la bacheca è anche un canale anti-RMT pulito.

---

## 5. Reputazione e ricerca per Punzone/Provenienza

> **Framework di reputazione unificato.** Esiste **un solo** sistema di reputazione con sotto-punteggi e **regole anti-wash condivise**: **Punzone** (artigiano, qui sotto), **Soccorso** (soccorritore — referenziato da `layer_sociale`, ex "Buon Segnavia"), **Compagnia** e **Distretto** (Influenza — referenziati da `compagnie §8`). Gli altri doc **non ridefiniscono** la reputazione: la referenziano. Questo evita metriche incoerenti e doppioni di anti-gaming.

- **Punzone dell'artigiano**: ogni oggetto craftato porta un timbro immutabile (identità artigiano a livello account + timestamp + tier/qualità + Provenienza), scritto **solo** dal server e registrato nel Registro dei Punzoni dei Crogioli.
- **Ricerca**: filtri per *"craftato da [Artigiano X]"*, *"fatto con [materia di Provenienza profonda]"*, *"primi 100 esemplari della ricetta Y"* → valore di marca per i bravi crafter.
- **Punteggio reputazione (sotto-punteggio Punzone)**: derivato dal **valore di vendita tassato verso controparti distinte nel tempo**, *non* dal numero grezzo di transazioni (altrimenti i bot fanno wash-trading per gonfiarlo). Con **decadimento/recency**, così la reputazione dormiente svanisce.
- **Anti-gaming (condiviso fra tutti i sotto-punteggi)**: vendite a propri alt o ad account collegati/sospetti **non danno reputazione**; tetto di reputazione per controparte per finestra temporale.

---

## 6. Come circolano le Tinte craftabili (caso esemplare)

- Sono **fungibili** → libro ordini, liquide e con prezzo trasparente.
- Sono **consumate all'uso** (l'applicazione consuma la Tinta/una carica) → **domanda perpetua**. Cruciale: se fossero permanenti e riusabili, la domanda crollerebbe appena tutti ne hanno una.
- **Loop**: raccoglitori → vendono pigmenti grezzi nel libro (o evadono ordini di acquisto) → i crafter comprano i mat, craftano Tinte → le vendono nel libro → i giocatori comprano e **consumano**. Le Scaglie circolano in senso opposto; la tassa preleva un sink a ogni passaggio; il consumo rimuove il prodotto finale.
- **Gating per rarità/ricetta** crea fasce di prezzo: Tinte comuni economiche e abbondanti, Tinte rare (pigmenti rari, ricette difficili) a premio → margine per i crafter, motivo per i raccoglitori di cercare i nodi rari.

---

## 7. Tassa dinamica non manipolabile — formula + resistenza al flooding

Il pericolo: se la parte "dinamica" dipende da un prezzo di riferimento per oggetto, un attaccante lo sposta inondando di listing da due soldi (o con wash-trade assurdi) e poi schiva la tassa o griefa gli altri. Si neutralizza con **cinque scelte di design** incorporate nella formula.

```text
PREZZO DI RIFERIMENTO  R_I  (per tipo oggetto I, finestra mobile W, es. 7 giorni)
  S = trade ESEGUITI di I in W            ← non i listing: i listing sono gratis da falsificare
  cap per-account & per-coppia: nessun account pesa più di ~x% del campione
  trimming: scarta i trade fuori da [mediana ± k·MAD]  (oppure P5–P95)
  R_I = MEDIANA volume-pesata del set trimmato e cappato
  quorum: se controparti distinte < q  →  componente dinamica OFF, si applica baseline piatta

TEST "in-mercato" di un nuovo listing a prezzo p
  p in-mercato  se  α·R_I ≤ p ≤ β·R_I       (es. 0,25× – 4×)
  i listing FUORI banda sono permessi ma ESCLUSI dal calcolo di R_I, marcati e rallentati

TARIFFE
  Deposito pubblicazione  D = max(D_floor, d% · p) · spam_mult(account, oggetto)
                            pagato subito, in gran parte non rimborsabile, escalation sui duplicati
  Commissione vendita     C = max(C_floor, r(banda_via_R_I) · dial_macro · p)
                            calcolata sul PREZZO REALE pagato, e cancellata
```

> `dial_macro` è un governatore di sistema (sale se la massa monetaria si gonfia, scende se si sgonfia): **non è manipolabile dai giocatori**.

**Perché resiste al flooding:**

1. Il riferimento usa **trade eseguiti, non listing** → i listing finti non entrano mai nel segnale; per muoverlo devi transare davvero (pagare tassa, trovare una controparte).
2. **Cap per account/coppia** → la valanga di trade di un attore conta come ~una sola osservazione: non puoi "votare" col volume.
3. **Trimming via MAD/percentili** → sia i dump al ribasso sia i wash assurdi al rialzo cadono fuori banda e vengono scartati *prima* della mediana.
4. **Mediana, non media** → per costruzione insensibile alle code: per spostarla servono molti trader reali e indipendenti, cioè un vero movimento di mercato, non una manipolazione.
5. **Quorum** → su oggetti sottili/nuovi non puoi fabbricare un "prezzo equo": scatta la baseline piatta.
6. **Deposito anticipato ed escalante** → inondare costa Scaglie reali cancellate proporzionali a quantità e prezzo richiesto: lo spam è un sink che lavora *contro* lo spammer.
7. La tassa è sul **tuo prezzo reale** → non esiste un numero separato da gonfiare per pagare meno; manipolare il riferimento non riduce ciò che paghi.

---

## 8. Anti-mercati-paralleli e anti-RMT

- **Niente trade diretto libero.** Tutto passa dal mercato. Se esiste un canale regalo/Compagnia, porta **la stessa tassa e la stessa telemetria** → mai una porta laterale esentasse o invisibile.
- **Il vettore classico** è il listing a prezzo assurdo (oggetto-spazzatura a 10.000 Scaglie che solo il compratore "giusto" acquista, dopo aver pagato in soldi veri fuori dal gioco). Contromisure:
  - i listing fuori banda sono **permessi ma marcati, rallentati, con escrow ritardato** ed esclusi dal segnale → l'anomalia è visibile al sistema;
  - mercato **aperto, non mirato**: chiunque può sniffare un listing economico mal prezzato, e un listing sovrapprezzato non si vende *salvo* al compratore complice → il pattern (un unico acquirente che paga un premio folle) è di per sé un forte segnale RMT.
- **Audit dei trasferimenti asimmetrici**: si traccia il flusso netto di valore per coppia e per account. Un flusso **unidirezionale persistente** (A dà sempre, B riceve sempre, scarsa reciprocità) attraverso mercato + regali + commissioni è l'impronta canonica di RMT/boosting → flag, throttle, hold in escrow, review.
- **Flagging dei pattern**: analisi del grafo degli scambi (cluster chiusi = anelli di wash-trading; hub-e-raggi = muli per vendita Scaglie), anomalie di velocità (Scaglie acquisite e subito spese tutte verso un'unica controparte), correlazioni orario/IP/device tra "partner", coincidenze di timing listing↔acquisto ripetute.
- **Escrow e ritardo** su trade ad alto valore o anomali → tempo per agire e reversibilità prima che il valore venga lavato oltre.

---

## 9. Le 5 regole anti-abuso

1. **Anti-RMT (canalizzazione + grafo).** Tutto passa dal mercato con tassa e telemetria; nessun trade diretto libero. Monitoraggio del grafo dei trasferimenti: flussi asimmetrici unidirezionali, cluster chiusi, hub-mulo → flag/throttle/escrow/review. Listing fuori-mercato permessi ma marcati, rallentati ed esclusi dal riferimento.
2. **Anti-bot.** Rate limit per azione (listing/acquisti/ordini al minuto), proof-of-humanity **solo su trigger** (no CAPTCHA di routine), rilevazione comportamentale (timing periodico perfetto, sessioni 24/7, percorsi identici), fingerprinting device/IP, e cap/depositi che rendono il farming automatizzato anti-economico — i bot vivono di volume, e il volume è proprio ciò che cap ed escalation colpiscono.
3. **Limiti per account nuovi.** Soglie più strette su valore massimo per listing, valore scambiato/prelevato al giorno, numero di controparti distinte, e una **finestra di maturazione** prima dei trade ad alto valore; sblocco graduale legato a età *e* attività legittima verificata, non al solo tempo. Abbatte il valore degli account usa-e-getta.
4. **Controlli su prezzi anomali e tassa.** Riferimento robusto (mediana volume-pesata, trim MAD, cap per account, quorum di controparti, su trade *eseguiti*); commissione sul prezzo *reale* con minimo fisso; deposito con floor ed escalation anti-spam; banding dinamico e dial macro non manipolabili. Listing fuori banda esclusi e flaggati.
5. **Audit log.** Registro **immutabile append-only** di ogni evento economico (listing, modifica, cancellazione, match, pagamento, tassa riscossa, trasferimento, payout commissione) con attori, prezzi, timestamp e snapshot del riferimento al momento. Serve a indagini RMT, rollback mirati, bilanciamento dei sink e trasparenza. Accesso ristretto.

---

## 10. Legame mercato↔crafting per un'economia player-driven sana

In una riga: **il crafting è la faucet dei beni, il mercato è il livello di distribuzione, consumo + vincolo + tassa sono i sink** — servono tutti e tre in equilibrio.

Il ciclo: raccoglitori (faucet di mat) → mercato → crafter (trasformano mat in consumabili + gear unico col Punzone) → mercato → giocatori che consumano/equipaggiano. Le Scaglie circolano in senso opposto, la tassa preleva un sink a ogni salto.

**Perché è sano:**

- **I sink di domanda tengono vivo il crafting**: i consumabili (Tinte, cure, riparazioni) si consumano → domanda perpetua → i crafter hanno sempre clienti; il **vincolo all'equip** toglie il gear finito dalla circolazione → l'offerta non satura.
- **Specializzazione e interdipendenza**: i raccoglitori hanno bisogno dei crafter (che comprano mat), i crafter dei raccoglitori e dei compratori (bacheca commissioni) → nessun ruolo si basta da solo → lo scambio è necessario, non opzionale → il mercato ha volume → il sink funziona e i prezzi sono informativi.
- **Reputazione/Provenienza danno un tetto di status al crafting** → un motivo per padroneggiarlo oltre l'utilità grezza.
- **Tassa + sink contrastano l'inflazione delle faucet**: finché i sink (tassa, consumo, riparazioni, rimozione via vincolo) seguono le faucet, i prezzi restano stabili e le Scaglie mantengono valore → lo sforzo del giocatore conserva senso.
- **L'anti-RMT protegge il senso del loop**: se compri Scaglie/gear con soldi veri, la catena faucet→craft→mercato→sink va in cortocircuito, i prezzi si distorcono e lo sforzo di crafting/gathering si svaluta. Canalizzare tutto in un mercato tassato, loggato e monitorato è ciò che tiene l'economia *player-driven* invece che *wallet-driven*.

**Euristica di tuning:** regola faucet e sink finché le mediane robuste dei beni-base restano stabili nel tempo; il dial della tassa e la severità del vincolo sono le leve, l'audit log e i prezzi di riferimento sono la tua strumentazione.

---

## Mappatura ai pilastri

- **P6 — Prestigio inciso nel mondo:** Punzone + Provenienza ricercabili e immutabili nel Registro, valore di marca dell'artigiano, prestigio che circola come informazione anche dopo il vincolo all'equip (§2, §5).
- **Vincoli (zero P2W, server autoritativo, anti-RMT):** Punzone/Provenienza e ogni transazione scritti **solo** dal server; nessun potere acquistabile con Sigilli; canalizzazione totale nel mercato tassato e loggato (§7-§9). *Nota: come per la monetizzazione del bible, questo doc serve i **vincoli**, non "nutre" direttamente un pilastro esperienziale.*

## Checklist di coerenza (vs `game_bible.md` v1.0 e pilastri)

- [x] **Lessico a canon:** Scaglie, Tinte, Compagnia, Punzone, Provenienza, grezzi, Pozzo/Piani/Spinta, Bilance, Sigilli. *(fix #1)*
- [x] **Nessun drop di potere best-in-slot / nessuna riga BoP-raid:** rimossa; i drop del Pozzo danno solo grezzi liberi; il meglio si crafta. *(fix #2)*
- [x] **Bind primario = vincolo all'equip (BoE) sul gear craftato;** record Punzone/Provenienza pubblico anche post-vincolo. *(fix Q5)*
- [x] **Reputazione unificata** con sotto-punteggi e anti-wash condivise; gli altri doc referenziano. *(fix #7)*
- [x] **Owner unico dell'economia/sink** dichiarato (§3); gli altri doc rimandano. *(fix #8 / Q4)*
- [x] **Zero P2W:** i Sigilli comprano solo cosmesi/comodità, account-bound; nessun potere monetizzabile.
- [x] **Server autoritativo:** prezzi, tasse, Punzone, escrow e audit log decisi/validati lato server.
- [ ] **Da validare a valle:** parametri numerici di tassa/banding e quorum vs Simulatore economico (P38).
