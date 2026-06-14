# ECONOMIA F2P — v1.0
**Progetto:** *Ghiera* · **Riferimenti:** `game_bible.md` v1.0, `mercato-player-driven_v2` (**owner unico di tassa/banding/dial_macro, P18**), `core_loop_v2` (Pegno/M/Premio di Risalita; risalita senza pedaggio), `compagnie_v2` (Banca, Cresta di Prestigio, Sala), `mestieri_crafting_v1` (usura/riparazione I5, Glifo/Sfaccetto, code differite), `progressione_classi_v1` (respec §7) · **Data:** 14 giugno 2026
**Stato:** proposta v1 — **livello di quantificazione «misto»**: struttura definitiva + range/bande indicative; ogni numero resta banda Remote Config, calibrazione a **P18/P22/P38 (Simulatore)**.

> **Ownership.** Questo doc è il **ledger faucet/drain generale** (tutte le fonti e tutti i pozzi). NON ridefinisce la **tassa di mercato, il banding e il `dial_macro`**, che restano di `mercato` (P18); rimanda a **P21** per le specifiche degli oggetti di prestigio (targhe/incisioni/restauro) e a **P39** per le regole anti-monopolio/multi-account. Le valute non acquistabili (Cresta) e quelle premium (Sigilli) non si convertono mai in potenza né in Scaglie.

---

## 1. Le tre valute (regole invarianti)

| Valuta | Tipo | Acquisizione | Cosa compra | Cosa NON compra mai |
|---|---|---|---|---|
| **Scaglie** | Soft, guadagnabile | Solo gioco (faucet–drain) | Tutto il gioco: mercato, servizi, pozzi ricorrenti | È **account-bound**: mai acquistabile con denaro (no RMT) |
| **Sigilli** | Premium, acquistabile (RevenueCat) | Denaro reale (+ piccoli grant goodwill da eventi/pass) | **Solo** cosmesi e comodità non competitive, battle pass; **account-bound** | Potenza, materie, gear, affissi, slot/roster, accelerazione produttiva, vantaggio di mercato, rischio/M/Spinta, assicurazioni |
| **Cresta di Prestigio** | Valuta gilda, **non acquistabile** | Solo **imprese collettive verificate** (Boss, scaglioni Ondata, Prime Discese dei membri, Capolavori cooperativi) | **Sblocchi di prestigio permanenti** della Compagnia | Denaro o Scaglie non la generano; non compra potenza |

> **Doppio binario della Compagnia (risoluzione canon).** La *valuta gilda* è la **Cresta** = prestigio **permanente** (roster 30→40, cosmesi/titoli/Facciata, incisioni della Sala). I **costi di gestione ricorrenti** (upkeep Sala) si pagano in **Scaglie dal Deposito** (Banca, già canon). Cresta = ciò che la Compagnia *è*; Scaglie del Deposito = ciò che la Compagnia *spende per funzionare*.

---

## 2. Tabella Fonti / Pozzi

### 2.1 Scaglie

| FONTI (faucet) | Tipo | Owner |
|---|---|---|
| Drop di Scaglie nei piani (parte del Pegno, ×M sotto la Spinta) | Continua | core_loop |
| **Premio di Risalita** (+4%/Spinta, cap +40%, in Scaglie+XP alla banca) | Continua | core_loop |
| Ricompense di Boss/Ondata (a **parità**, da Contributo verificato) | Ricorrente | compagnie |
| Quest/milestone/onboarding; pacchetto una-tantum Allievo (mentorship) | Una-tantum | compagnie §9 |
| **Vendita a vendor NPC** (solo junk senza mercato, prezzo basso e dinamico) | Continua (minore) | questo doc |
| *(Mercato P2P: le Scaglie cambiano mano, è **neutro**; non è una faucet)* | — | mercato |
| *(Soccorso: dà **buff, mai bottino** → non è una faucet di Scaglie)* | — | core_loop/layer_sociale |

| POZZI (drain) | Tipo | Owner |
|---|---|---|
| **Tassa di mercato** (deposito + commissione sul prezzo reale, **cancellata**) | Ricorrente | **mercato/P18** |
| Consumo di **materie** nel craft (sink naturale dei beni) | Ricorrente | mestieri |
| Acquisto materie/componenti/gear al mercato (drain = la tassa) | Continua | mercato |
| Fondazione Compagnia (Scaglie + livello) | Una-tantum | compagnie §1 |
| **Upkeep Sala di Compagnia** (dal Deposito) | **Ricorrente** | questo doc |
| **Upkeep Stanza personale** (housing cosmetico) | **Ricorrente** | questo doc |
| **Riparazione rapida** ai Pianerottoli (Scaglie + raffinati) | **Ricorrente** | core_loop I5 |
| **Manutenzione/usura** ai Crogioli (Scaglie + repair-kit craftati) | **Ricorrente** | mestieri I5 |
| **Spedizione Rapida** (ridiscesa a costo: fast-travel ad avamposto sbloccato) | **Ricorrente** | questo doc |
| **Crafting differito**: rush coda / slot extra (comodità opz., **mai Sigilli**) | Ricorrente | questo doc |
| **Ri-conio** di affissi/incastoni (ri-roll, Glifo/Sfaccetto + materie) | **Ricorrente** | questo doc + mestieri |
| **Ridefinizione** classe/professione (respec; 1ª gratis, poi escalante + DR) | **Ricorrente** | progressione §7 |
| **Incisioni di prestigio** personali (targhe/oggetti/nomi) | **Ricorrente** | **P21** |
| **Restauro di prestigio** (targhe/trofei/Facciata patinati) | **Ricorrente** | **P21** |

### 2.2 Sigilli (binario parallelo, fuori dal ledger faucet/drain)

| FONTI | POZZI |
|---|---|
| Acquisto IAP (RevenueCat) | Cosmesi avatar/Cordata, **Stemmi** e decori Sala (estetici), decori Stanza personale |
| Piccoli grant goodwill (eventi, traccia pass) — minimi, anti-FOMO | Slot guardaroba/loadout **cosmetici**, cambio nome, temi Stanza |
| | **Battle pass** stagionale (8-10 settimane), binario solo estetico/comodo |

> I Sigilli **non rientrano** nel bilancio Scaglie e **non si convertono**: nessun anello di ritorno verso potenza o soft currency (zero-p2w, anti-RMT).

### 2.3 Cresta di Prestigio (gilda, non acquistabile)

| FONTI | POZZI |
|---|---|
| Kill Boss di Compagnia (scaglioni) | Sblocco **roster 30→40** (canon) |
| Scaglioni di Ondata raggiunti | **Titolo di Compagnia** (Lv9), **Stemma animato** (Lv10), Banner stagionali |
| Prime Discese dei membri | Stanze/Facciata di **prestigio** della Sala (cosmesi) |
| Capolavori cooperativi (milestone) | **Incisioni di prestigio della Sala** (commemorative, P21) |

> La Cresta è prevalentemente **a sblocco** (poche voci ricorrenti, soprattutto stagionali): il recurring di gestione vive in Scaglie. Questo tiene la Cresta come **trofeo collettivo**, non come seconda economia da bilanciare.

---

## 3. Flusso economico (testuale)

```
[FAUCET]                         [CIRCOLAZIONE]                         [DRAIN]
Drop Pozzo (×M) ─┐
Premio Risalita ─┼─▶ PEGNO ─(banca)─▶ Scaglie del giocatore
Boss/Ondata     ─┘                          │
Vendor NPC (junk)──────────────────────────▶│
                                            ├─▶ Mercato P2P ──commissione──▶ ✖ cancellata (dial_macro)
                                            ├─▶ Craft ──consumo materie──▶ ✖ (+ produce gear BoE: esce dal mercato)
                                            └─▶ Pozzi ricorrenti (§4) ─────▶ ✖ Scaglie cancellate

SIGILLI:  € ─▶ Sigilli ─▶ cosmesi/comodità (account-bound) ─╪─ nessun ritorno a Scaglie/potenza
CRESTA :  imprese collettive verificate ─▶ Cresta (alla Compagnia) ─▶ sblocchi prestigio permanenti
          (gestione ricorrente della Sala = Scaglie dal Deposito, non Cresta)
```

In una riga: **il Pozzo e il Premio di Risalita coniano le Scaglie; il mercato le fa circolare ma è neutro; la tassa, il consumo di materie, il vincolo-all'equip (BoE) e i pozzi ricorrenti le ritirano.** Il `dial_macro` di `mercato` è il **governatore automatico**: sale se la massa monetaria si gonfia, scende se si sgonfia, regolando l'intensità del drain senza intervento manuale. I Sigilli stanno **fuori** da questo ciclo (cosmesi/comodità); la Cresta è un binario di prestigio collettivo che non immette né drena Scaglie.

---

## 4. Pozzi di spesa ricorrenti (anti-overhang dei veterani)

Principio F2P di fondo: **i veterani bruciano valuta su prestigio e comodità, non su potenza.** Così i pozzi scalano con la ricchezza per *vanity* e per *attrito di mantenimento*, mai per paywall. Ogni voce assorbe valuta **guadagnata**, nessuna è bypassabile/accelerabile con Sigilli, e ogni lapse è **cosmetico e reversibile** — mai perdita d'equip, roster o potenza (rispetta non-goal 7 e «niente FOMO punitivo»).

```json
{
  "pozzi_ricorrenti_scaglie": {
    "nota": "bande indicative (RC); % = quota TIPICA dell'inflow MENSILE di Scaglie di un veterano profondo assorbibile senza paywall. Il giocatore mediano resta sempre net-positivo.",
    "voci": [
      {"pozzo": "Tassa di mercato", "owner": "mercato/P18", "quota_veterano": "20-35%", "scala_con": "volume scambiato x dial_macro", "lapse": "n/a"},
      {"pozzo": "Upkeep Sala (Deposito)", "owner": "questo doc", "quota_veterano": "3-8% pro-capite", "scala_con": "livello Sala + n decori attivi", "lapse": "Facciata dormiente/decori spenti, reversibile; mai roster/slot"},
      {"pozzo": "Upkeep Stanza personale", "owner": "questo doc", "quota_veterano": "2-5%", "scala_con": "n stanze/decori", "lapse": "stanza dormiente, reversibile; zero effetti su potenza"},
      {"pozzo": "Riparazione rapida (Pianerottoli)", "owner": "core_loop I5", "quota_veterano": "5-10%", "scala_con": "profondita x frequenza run", "lapse": "usura solo cosmetica/efficienza non-combat"},
      {"pozzo": "Manutenzione/usura (Crogioli)", "owner": "mestieri I5", "quota_veterano": "5-12% + raffinati", "scala_con": "n equip x tier", "lapse": "item 'Logoro': bonus craft sospeso, MAI stat di combattimento; ripristinabile"},
      {"pozzo": "Spedizione Rapida (ridiscesa a costo)", "owner": "questo doc", "quota_veterano": "5-15%", "scala_con": "n fast-travel x profondita", "lapse": "n/a; M riparte x1,0, non salta Spinta/rischio"},
      {"pozzo": "Crafting differito: rush/slot extra", "owner": "questo doc (opz.)", "quota_veterano": "0-8%", "scala_con": "uso volontario", "lapse": "n/a; mai Sigilli; pura comodita di tempo"},
      {"pozzo": "Ri-conio affissi/incastoni", "owner": "questo doc + mestieri", "quota_veterano": "5-12% + materie", "scala_con": "ottimizzazione build / shift meta", "lapse": "n/a"},
      {"pozzo": "Ridefinizione classe/professione", "owner": "progressione §7", "quota_veterano": "3-10% (1a gratis, escalante+DR)", "scala_con": "frequenza respec", "lapse": "n/a"},
      {"pozzo": "Incisioni di prestigio personali", "owner": "P21", "quota_veterano": "2-6%", "scala_con": "vanity volontaria", "lapse": "n/a"},
      {"pozzo": "Restauro di prestigio", "owner": "P21", "quota_veterano": "2-6% stagionale", "scala_con": "n oggetti prestigio + eta", "lapse": "oggetto 'patinato' (estetico), ripristinabile"}
    ],
    "target_aggregato_veterano": "a regime i pozzi assorbono ~60-90% dell'inflow mensile del veterano profondo, in larga parte VOLONTARIAMENTE (prestigio+comodita); il mediano resta net-positivo.",
    "anti_paywall": "nessun pozzo gated/accelerato da Sigilli; lapse sempre reversibile e cosmetico; nessuna potenza in vendita."
  }
}
```

**Riconciliazioni canon (importanti):**
- **Spedizione Rapida vs «risalita senza pedaggio».** Il pedaggio-zero di `core_loop` riguarda la **risalita** (bancare). La Spedizione Rapida tassa una **comodità di discesa** opzionale (saltare la ri-traversata di piani già sbloccati): **M riparte a ×1,0**, non salta la Spinta né il rischio, **mai in Sigilli** (accelerare il farming sarebbe competitivo). Coerente con P2.
- **Usura/riparazione vs non-goal 7.** L'usura **non toglie potenza né equip**: degrada solo lo *shine* cosmetico e l'efficienza **non-combat**; la riparazione è **costo in Scaglie + raffinati craftati** (domanda perpetua per i crafter, `mercato §10`), interamente reversibile.
- **Crafting senza pedaggio nuovo** (`mestieri §12`): la produzione consuma **materie + tempo-coda**; i pozzi in Scaglie qui sono **solo comodità** (rush/slot), opzionali e in soft currency.

---

## 5. Bilancio fonti/pozzi a 1 / 3 / 6 / 12 mesi (veterani espliciti)

| Orizzonte | Faucet dominanti | Sink dominanti | Rischio inflazione | Governatore | Stato veterani |
|---|---|---|---|---|---|
| **Mese 1** | Drop Pozzo, Premio di Risalita, vendor NPC (junk) | Acquisti mercato + tassa, consumo materie, 1° ri-conio/respec | **Basso** (pochi veterani) | `dial_macro` basso | Quasi assenti; flusso **net-positivo voluto** (buffer iniziale, sensazione di ricompensa) |
| **Mese 3** | + profondità (M), volume mercato in salita | + upkeep Sala/Stanza, riparazione/usura, ri-conio, Spedizione Rapida | **Medio** (primo overhang) | `dial_macro` inizia a salire con M2 | 1ª coorte Fondisti; **~30-50%** dell'inflow nei pozzi ricorrenti |
| **Mese 6** | Inflow veterano alto (deep grind; Premio cappato a +40%) | Upkeep scalato su asset, restauro prestigio, ri-conio/respec stagionale, fast-redescent ad alto volume | **Medio-alto** (stock idle) | `dial_macro` elevato + sink scalati sugli asset | Veterano **net-neutro/negativo**; mediano net-positivo; **~50-70%** dell'inflow nei pozzi |
| **Mese 12** | Steady multi-stagione + alts | Sink **auto-scalanti**: `dial_macro` (M2), upkeep ∝ asset, restauro stagionale (P21) | **Alto** (stock + monopoli mat + RMT ∝ scala) | `dial_macro` + **P39** + anti-RMT/anti-bot (`mercato §8-9`) | Spesa vanity/comodità assorbe **~60-90%** dell'inflow; **equilibrio a livello-popolazione** |

**Logica dei veterani:** il pericolo non è solo il *flusso* (faucet vs sink mensile) ma lo **stock** — Scaglie inattive che, spese, premono sui prezzi. I tre presìdi: (1) `dial_macro` legato alla massa monetaria → più stock spesi = più drain; (2) pozzi **legati agli asset posseduti** (upkeep di Sala/Stanza, manutenzione di N equip, restauro di N oggetti di prestigio) → chi ha di più paga di più *senza* svantaggio competitivo; (3) **prestigio stagionale (P21)** che rinnova periodicamente sink di vanity desiderabili. La calibrazione fine (curve, soglie, `dial_macro`) è di **P18/P22** e va validata al **Simulatore (P38)**.

---

## 6. Tasse dinamiche robuste (anti-flooding di risorse infime · P15)

Il riferimento di prezzo `R_I` e la tassa **non sono manipolabili** inondando il mercato di risorse infime. Sintesi dei meccanismi (owner: `mercato §7`):

- **`R_I` su trade ESEGUITI, non listing** → i listing finti non entrano mai nel segnale.
- **Cap per-account e per-coppia** → la valanga di un singolo attore conta come **~una osservazione**: non si «vota col volume».
- **Trimming MAD/percentili** → i dump al ribasso e i wash assurdi al rialzo cadono fuori banda e si scartano *prima* della mediana.
- **Mediana (non media)** → insensibile alle code: per spostarla servono molti trader reali e indipendenti.
- **Quorum di controparti** → sotto soglia scatta **baseline piatta**: niente «prezzo equo» fabbricabile su beni sottili/nuovi.
- **Deposito anticipato ed escalante** → inondare costa Scaglie **cancellate** ∝ quantità×prezzo: lo spam è un sink contro lo spammer.
- **Tassa sul TUO prezzo reale** → non esiste un numero separato da gonfiare per pagare meno; manipolare il riferimento **non riduce** ciò che paghi.

→ Floodare con materiale infimo **non muove `R_I`, non sposta la banda, non abbassa la tua tassa, e si autotassa**. (P15 ✓)

---

## 7. Tre punti dove può nascere inflazione, e i rimedi

1. **Faucet del Pozzo amplificata** (M + Premio di Risalita + profondità dei veterani).
   *Rimedi:* **M paga solo i drop futuri** (niente exploit «riempi in alto, spingi una volta»); **Premio di Risalita cappato a +40% e in Scaglie+XP** (il server non conia item retroattivi); i drop profondi sono **prevalentemente materie** (assorbite da consumo craft + tassa sulla rivendita); `dial_macro` sale con la massa monetaria.
2. **Vendor NPC** (Scaglie create «dal nulla» + price-floor che distorce il mercato).
   *Rimedi:* vendita NPC **solo per junk privo di mercato**, a prezzi **bassi e dinamici** (sotto il mercato); i beni con mercato liquido **non sono vendibili a NPC** (canalizzazione al mercato tassato, `mercato §8`); **cap giornaliero** di vendita NPC per account.
3. **Currency overhang dei veterani** (stock di Scaglie inattive che, spese, gonfiano i prezzi).
   *Rimedi:* pozzi **ricorrenti scalati sugli asset** (upkeep, manutenzione, restauro di prestigio), **ri-conio/respec/Spedizione Rapida** come attrito volontario, **prestigio stagionale (P21)** come vanity rinnovabile, e `dial_macro` ancorato a M2 come valvola automatica.

---

## 8. Stress-test exploit (vettori economici)

| Vettore | Mitigazioni |
|---|---|
| **Flooding della tassa dinamica** | `R_I` su trade eseguiti, cap per-account/coppia, trim MAD, mediana, quorum→baseline, deposito escalante, tassa sul prezzo reale (§6, `mercato §7`). Il flood non muove il segnale né la tassa, e si autotassa. **(P15)** |
| **Mercati paralleli / RMT** | Niente trade diretto libero: **tutto passa dal mercato tassato e loggato**; analisi del **grafo dei trasferimenti** (flussi asimmetrici unidirezionali, cluster chiusi di wash, hub-mulo); listing fuori-banda **marcati, rallentati, con escrow ritardato**; **audit log immutabile**. Strutturalmente: il meglio **si crafta** ed è **BoE**, i drop sono **solo grezzi liberi**, le Scaglie sono **account-bound** → l'RMT non ha «potere pronto» da vendere (`mercato §2,§8-9`). |
| **Multi-account per monopolizzare risorse** | **Cap per-account** su resa dei nodi e su quota di mercato con **DR**, **contesa sui nodi**, **finestra di maturazione** + soglie strette per account nuovi, fingerprint device/IP; il cap-per-account in `R_I` annulla il «voto col volume». **Rimando a P39** (owner regole anti-monopolio/multi-account). |
| **Soccorso-farming con alts** | Il Soccorso dà **buff, non bottino** → **nessuna faucet di Scaglie** da farmare; **cap per soccorritore per finestra** con reset settimanale **(P16)**; **nessun premio/reputazione da alt o account collegati** (anti-wash condivise `mercato §5` + fingerprint); reputazione Soccorso gated da **controparti distinte genuine** + decadimento. |
| **Collusione sui contributi Ondata/Boss** | **Contributo NON trasferibile** (`compagnie §6`) + **danno verificato** dalle stat reali + RNG server; **soft-cap/DR** sullo stacking; **budget Assalti**; sybil-guard; invariante anti-astensione; premi a **scaglioni assoluti su Contributo verificato**, loot a **parità** (nessun potere esclusivo). Gli alts che contribuiscono richiedono stat/livelli **reali** (costosi) e i DR cappano lo stacking. |
| **Account swapping nelle staffette** | Contributo e ricompense **legati all'account che agisce** e **verificati lato server** (non trasferibili) → un account passato di mano **non regala progresso**; fingerprint device/IP/orario sui «partner»; le ricompense di Staffetta sono **prestigio/parità** (non potere trasferibile né valuta lavabile); **escrow/ritardo + review** sui premi anomali ad alto valore; audit log immutabile. |

---

## 9. Ipotesi (da validare)

1. **Quantificazione «misto»:** struttura definitiva, numeri come bande indicative; calibrazione fine (tassa, `dial_macro`, soglie, quote dei pozzi) a **P18/P22** e validazione al **Simulatore P38**.
2. **Cresta = valuta gilda** (scelta concordata): non acquistabile, posseduta dalla Compagnia, prevalentemente a sblocco; i **costi di gestione ricorrenti** restano in **Scaglie dal Deposito** (split prestigio-permanente / running-cost).
3. **Stanza personale cosmetica** introdotta come **nuovo sistema individuale** (Sala + Stanza, da risposta): solo estetica; upkeep in Scaglie; lapse = dormienza cosmetica reversibile.
4. **Upkeep Sala** introdotto come **nuovo sink ricorrente** (gentile, reversibile): estende `compagnie` (che aveva solo sblocchi gated dal livello); mai perdita di roster/slot/potenza.
5. **Spedizione Rapida** = implementazione di «ridiscesa a costo» come fast-travel ad avamposto sbloccato (Scaglie, comodità), riconciliata con il pedaggio-zero sulla risalita.
6. **Usura/riparazione** secondo `mestieri I5`: degrado solo cosmetico/efficienza non-combat, riparato con Scaglie + raffinati; mai perdita d'equip/potenza.
7. **Vendor NPC** limitato al junk privo di mercato a prezzo dinamico (rimedio inflazione #2): da confermare il perimetro con la lista beni.
8. **Sigilli fuori dal ledger:** binario parallelo cosmesi/comodità; grant goodwill minimi; nessuna conversione; nessun assunto su DAU/payer% in valore assoluto (coerente con «misto»).

---

## 10. Checklist di coerenza (vs `game_bible.md` v1.0, i 6 pilastri e i vincoli)

- [x] **P1 — Il telefono è il Pozzo:** la faucet nasce dallo scroll di discesa; tutti i pozzi sono viste UI tap-only in thumb-zone; nessun nuovo gesto.
- [x] **P2 — La Spinta:** nessun pozzo/faucet tocca `q`/`M`/posta; Premio di Risalita cappato e senza conio di item; Spedizione Rapida non salta la Spinta né il rischio; **nessuna assicurazione acquistabile**.
- [x] **P3 — Compagni con Legami:** i consumabili (cure/Slancio) e la Cesta alimentano la Cordata; nessun pozzo impone socialità obbligatoria.
- [x] **P4 — Presenza asincrona:** mercato, Banca, Ondate, Soccorso, staffette tutti asincroni; zero real-time.
- [x] **P5 — Dungeon vivo:** faucet legate a Maree/profondità; ricompense di Ondata a parità; nessun pozzo rompe gli stati globali.
- [x] **P6 — Prestigio inciso:** incisioni/restauro/Cresta/Punzone come sink di vanity; il prestigio **circola come informazione** anche dopo il vincolo BoE (`mercato §2,§5`).
- [x] **Zero pay-to-win:** Sigilli solo cosmesi/comodità **account-bound**; nessun pozzo accelerabile con Sigilli; Cresta non acquistabile; respec/ri-conio/riparazione in Scaglie+materie; nessuna potenza/materiale/affisso/slot/roster in vendita.
- [x] **Server autoritativo:** drop, Premio di Risalita, vendor, tasse, escrow, Cresta, upkeep e audit validati da Cloud Functions; il client legge cache.
- [x] **Multiplayer leggero, niente real-time:** tutte le interazioni economiche sono scritture differite/a turni.
- [x] **Auto-resolve a risultato medio:** i bonus minigioco non spostano i tassi economici oltre bande cappate; i lotti escono a qualità mediana.
- [x] **Sessioni 2-10 min, una mano:** upkeep/riparazione/fast-travel/ri-conio gestibili in pochi tocchi in thumb-zone.
- [x] **Niente energia/streak/FOMO punitivo:** nessun pozzo è un timer bloccante; ogni lapse di upkeep è **reversibile e cosmetico**; nessun «torna o perdi».
- [x] **Mondo 100% originale:** Spedizione Rapida, Stanza personale, Ri-conio, Ridefinizione e le altre voci sono inventate per il progetto; nessun riferimento a IP esistenti.
- [x] **Qualità richiesta:** tabella fonti/pozzi, flusso testuale, stress-test, JSON per i dati, ipotesi in sezione dedicata, checklist; output in italiano.
- [ ] **Da validare a valle:** numeri di tassa/banding/`dial_macro` e bande dei pozzi al **Simulatore (P18/P22/P38)**; regole anti-monopolio **(P39)**; specifiche oggetti di prestigio **(P21)**.
