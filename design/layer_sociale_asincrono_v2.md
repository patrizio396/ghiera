# LAYER SOCIALE ASINCRONO — v2.0
**Progetto:** *Ghiera* · **Riferimenti:** game_bible.md v1.0, core_loop.md v1.0, compagnie_v1.md, mestieri_crafting_v1.md · **Data:** 14 giugno 2026
**Stato:** proposta v2 — copre il Sistema 9 (Echi, Segnavia & Soccorsi, P4) + Staffette aperte e Mentore; nomi nuovi sostituibili (ipotesi 1 del bible)

**Modifiche v2 (riconciliazione `audit_coerenza_ghiera_v1.0`):**
- **#4** — Il buff XP del caduto, prima «Slancio», è rinominato **Lena** per liberare il termine *Slancio* (riservato alla risorsa di combattimento, `combattimento §5`).
- **#7** — «Buon Segnavia» e «Lignaggio» sono ora dichiarati **sotto-punteggi del framework di reputazione unificato** (anti-wash condivisi); il doc non definisce reputazione autonoma ma rimanda al framework.
- **#10** — Chiarito che **Conforto** agisce **solo** sulla fortuna-bottino della tratta e **mai** sul pericolo dell'incontro né sulla `q`-floor della Spinta.
- **#13** — La feature è qualificata come **Staffetta di discesa** (aperta), distinta da *Staffetta di Compagnia* (`compagnie §3/§8`) e *Staffetta di bottega* (`mestieri §8.1`).
- **#14** — Questo doc è **owner unico** del sistema **Mentore/mentorship**; `compagnie §9` vi rimanda invece di ridefinirlo.

**Decisioni concordate in chat:**
- Ricompensa del Soccorso → **mix: forte social + buff simbolico** (capato, non convertibile).
- Discese a Staffetta → **aperte a Compagnia + amici + sconosciuti via matchmaking**.
- Impronta dispositivo/rete condivisa (coppie/coinquilini reali) → **attenuazione, non blocco**: l'atto sociale resta valido, il valore farmabile no.

**Principio guida (anti-abuso by design):** nessun sistema di questo layer **conia valore dal nulla** per una coppia o per un account-ombra. Il valore farmabile è o **assente** (puro social/cosmetico) o **simbolico, capato, decaduto e non convertibile**; e dove un'azione genera un premio, quel premio è **intrinseco all'account** e **non trasferibile** (stesso teorema di compagnie §6). Tutto è asincrono, server-autoritativo, **zero real-time**.

---

## 1. ECHI — tracce di giocatori reali

### 1.1 Tipi di Eco
Le Eco entrano nel mix-eventi del Passo (10-15%, core_loop §1) durante la discesa verticale.

| Eco | Cos'è | Interazione |
|---|---|---|
| **Eco di Passaggio** | sagoma sbiadita di un avventuriero reale passato di qui | "Saluta" → micro-tick di affinità di Cordata (mai potenza); pura atmosfera P4 |
| **Eco di Caduta** | chi ha **fallito una Spinta** su questo piano | **Soccorso** → buff reciproco + proposta di amicizia (§1.2) |

L'Eco di Caduta **non** conserva il Pegno: chi è caduto ha già perso il 100% del non-bancato (canon §7.7). Il Soccorso dà **buff, mai bottino** (core_loop §4 P4).

### 1.2 Eco di Caduta → Soccorso (flusso)
```
A fallisce la Spinta al piano N  →  perde il Pegno (canon)  →  il server lascia un'ECO DI CADUTA al piano N
        │ (async, nessun real-time)
        ▼
B scende oltre N, incontra l'Eco di A  →  "Tendi la mano" (1 tap, thumb-zone)
        ▼
buff simbolico a B (ora) + proposta d'amicizia A↔B
        │
        ▼ ore dopo (FCM, calore non-FOMO, core_loop §10)
A riceve: «qualcuno ha soccorso la tua Eco» + Lena + proposta d'amicizia
```

### 1.3 Ricompensa del Soccorso — *forte social + buff simbolico*
```json
{
  "soccorso_ricompensa_v1": {
    "social_primario": {
      "proposta_amicizia": "A <-> B (opt-in, handle-only)",
      "scena": "bark dedicato + voce nel Diario di Discesa ('hai teso la mano nel buio')",
      "cosmetico_condiviso": "emblema 'Mano Tesa' a scaglioni (decorativo, mai potenza)",
      "affinita": "+micro a un compagno di Cordata schierato (come il Fiato del campo, mai potenza)",
      "maturazione_caduto": "notifica differita: il calore arriva dopo, non e' un richiamo punitivo"
    },
    "buff_simbolico": {
      "soccorritore": "CONFORTO: +x% drop-luck (qualita'/fortuna bottino) SOLO sulla tratta corrente; decade a fine tratta; agisce SOLO sul bottino, MAI sul pericolo dell'incontro (danno in entrata) ne' sulla q-floor della Spinta; MAI convertibile in Scaglie",
      "caduto": "LENA: +flat XP one-shot all'avvio della prossima run; capato; NON tocca q/M (rispetta anti-immunita' e guardia P2W)",
      "non_bancabile": true,
      "non_cumulabile": "un secondo Conforto/Lena rinfresca il valore, non lo impila"
    }
  }
}
```
*Nota:* la Lena del caduto è deliberatamente **XP/morale**, non riduzione di rischio: toccare `q` o `M` violerebbe l'anti-immunità (core_loop §2.3) e la guardia «nessuna assicurazione acquistabile» (P2W). Anche il **Conforto** del soccorritore resta fuori da questo perimetro: incide solo sulla fortuna-bottino, mai sulla `q`-floor o sul pericolo dell'incontro (→ audit #10).

### 1.4 Anti-Soccorso-Farming
```json
{
  "anti_farming_soccorso_v1": {
    "costo_dell_esca": "generare un'Eco di Caduta richiede una CADUTA VERA = perdita 100% del Pegno. Nessun premio di questo layer supera mai quel costo -> finte cadute sempre NET-NEGATIVE (analogo alla non-trasferibilita' di compagnie §6.3).",
    "tetto_giornaliero_premiato": "max ~5 Soccorsi *ricompensati*/giorno; oltre = solo social, zero buff",
    "rendimenti_decrescenti": "buff dell'n-esimo Soccorso del giorno = base * alpha^(n-1), alpha~0.6",
    "anti_coppia": "primo Soccorso verso un dato avventuriero = pieno; ripetizioni sulla stessa persona = buff * beta^k, beta~0.3",
    "reset": "contatori azzerati settimanalmente (core_loop §9.2)",
    "P39_impronta": {
      "policy": "ATTENUAZIONE, non blocco (decisione di design)",
      "coppia_stessa_impronta_rete_o_pattern": "Soccorso valido SOLO socialmente (amicizia, scena, cosmetico); buff simbolico e crediti-pista SOPPRESSI",
      "gate_attivita_reale": "buff erogato solo se entrambi mostrano run indipendenti e sessioni distinte (no correlazione di timing sospetta)",
      "segnali": ["cadute reciproche ripetute sullo stesso piano", "alternanza troppo regolare", "correlazione IP/timing", "device id condiviso"],
      "trasparenza": "l'impronta non e' MAI mostrata agli utenti; uso esclusivamente server-side"
    },
    "server": "convalida, conteggi e grant in Cloud Functions idempotenti; il client non puo' fabbricare Soccorsi ne' buff"
  }
}
```
**Perché regge:** anche con due account complici, il "guadagno" è un buff simbolico non convertibile, pagato con una perdita reale di Pegno; i tetti + decadimento + anti-coppia lo schiacciano ulteriormente; l'impronta sopprime il valore lasciando intatto l'atto sociale (così le coppie reali non vengono punite, in linea con la decisione).

### 1.5 Privacy
Eco anonima o **solo handle** (a scelta dell'autore); mostra avatar generico + piano + profondità raggiunta. Nessun PII, nessuna posizione oltre il piano in-game, nessun dato dispositivo. La proposta d'amicizia rivela solo l'handle; accettando si vede il profilo pubblico (handle, profondità, Compagnia), mai dati reali. **Opt-out**: si può disattivare «lascia Eco» / «sii soccorribile».

### 1.6 Impatto retention
Caldo parasociale («non sei solo nel Pozzo»), seme d'amicizia organico, e l'appointment affettiva «qualcuno che hai soccorso è risalito» (core_loop §10). Converte una caduta — il momento più amaro — in un aggancio sociale: ammortizza il churn post-fallimento (KPI «Spinta nella sessione dopo una caduta», core_loop §12).

---

## 2. SEGNAVIA — messaggi a terra (anti-tossicità by design)

### 2.1 Vocabolario combinabile
```json
{
  "segnavia_v1": {
    "struttura": "[Apertura] + [Nucleo] + [Modificatore opzionale]",
    "banche_token_LOCALIZZATE": {
      "apertura": ["Attento", "Qui", "Coraggio", "Consiglio", "Ricorda"],
      "nucleo": ["nemico in agguato", "risorsa nascosta", "scorciatoia", "trappola", "boss vicino", "bottino sotto", "via sicura"],
      "modificatore": ["piu' giu'", "dopo il varco", "prima della Spinta", "—"],
      "tono_spinta": ["banca qui", "osa ancora", "non fidarti del fondo"]
    },
    "vincoli": [
      "NESSUN testo libero -> niente insulti/PII possibili per costruzione",
      "i token non nominano MAI un giocatore -> impossibile bersagliare un individuo",
      "token localizzati -> un Segnavia posato in IT si legge in EN per un utente EN (i18n async gratuito)"
    ]
  }
}
```

### 2.2 Posa, ricezione, voti, decadimento
```json
{
  "segnavia_ciclo_v1": {
    "budget_attivi": "3-5 Segnavia attivi/giocatore (gated da reputazione)",
    "ricezione": "incontrati durante la discesa (parte del 10-15% Echi/Segnavia) e in una Bacheca d'Eco ai Pianerottoli (canon core_loop §1)",
    "voti": {"opzioni": ["Utile", "Fuorviante"], "uno_per_giocatore": true, "prerequisito": "aver attraversato quel piano (anti-brigading)"},
    "decadimento": {
      "base": "vita T ore; i voti Fuorviante la accorciano, gli Utile la allungano (con CAP: niente cartelloni eterni)",
      "marea": "un cambio di Marea che rimodella il piano azzera i Segnavia obsoleti -> sinergia Dungeon Vivo (P5)",
      "reputazione": "sotto-punteggio 'soccorritore/segnavia' del FRAMEWORK DI REPUTAZIONE UNIFICATO (anti-wash condivisi; owner del framework esterno a questo doc): molti Utile = 'Buon Segnavia' (pista cosmetica + piu' slot/vita); molti Fuorviante = meno slot, vita piu' corta"
    },
    "anti_abuso": ["rate-limit di posa", "peso del voto cappato", "low-rep = meno slot e vita piu' breve", "validazione server di posa/voto/decadimento"],
    "privacy": "autore anonimo di default (o handle a scelta); visibili solo piano + messaggio + tally; PII impossibile by design"
  }
}
```

### 2.3 Impatto retention
Contributo a bassissimo attrito (3 tap) che fa sentire **utili agli sconosciuti** → engagement + senso di mondo vivo (P5/P6). Leggere i Segnavia altrui arricchisce ogni Passo senza allungare la sessione; la reputazione «Buon Segnavia» dà un orizzonte cosmetico di lungo periodo.

---

## 3. STAFFETTA DI DISCESA — party asincrono a tappe

> **Disambiguazione (audit #13):** in questo doc «Staffetta» indica sempre la **Staffetta di discesa** (aperta a Compagnia + amici + sconosciuti via matchmaking). È un sistema distinto dalla *Staffetta di Compagnia* (`compagnie §3/§8`, gilda-only) e dalla *Staffetta di bottega* (`mestieri §8.1`, craft).

### 3.1 Cos'è e come scorre
```
CORDA = spedizione condivisa in escrow server-side (NON una run personale)
Obiettivo a tappe: raggiungi piano X / abbatti relay-boss / raccogli Y

[checkpoint 0] --A gioca la sua TAPPA--> Spinta (osa o banca-e-passa) --> [checkpoint 1]
                                                                              │ passa la corda (async)
[checkpoint 1] --B gioca la sua TAPPA--> Spinta --------------------------> [checkpoint 2]
                                                                              │
                                                              ... --> COMPLETAMENTO --> ricompense
```
- **La tappa È la run attiva** mentre la giochi (vincolo «una sola run attiva», core_loop §5). **Fra** le tappe la Corda resta in **escrow**: non è una run personale → nessun conflitto. (Precedente esatto: la Staffetta di bottega del crafting, mestieri §8.1.)
- **La Spinta sopravvive nel sociale (P2):** nella tua tappa scegli se spingerti più giù (alzi il progresso condiviso) o bancare e passare. Una **caduta perde solo il non-bancato della TUA tappa**; il checkpoint condiviso è salvo.

### 3.2 Composizione + matchmaking
```json
{
  "staffetta_composizione_v1": {
    "fonti": ["Compagnia (estende le Staffette esistenti, compagnie §8)", "amici", "sconosciuti via matchmaking leggero"],
    "matchmaking": "pool-based ASINCRONO per fascia di profondita' + fuso orario + lingua; opt-in; 3-5 tappe tipiche; schedulato lato server (nessun real-time)",
    "finestra_per_tappa": "24-48h (Remote Config)",
    "timeout": "se salti la finestra -> la tappa si risolve alla MEDIANA (auto-resolve canon) o torna al checkpoint precedente: la catena non va MAI in deadlock (precedente: mestieri §8.1)"
  }
}
```

### 3.3 Ricompense (Contributo assoluto, non trasferibile)
```json
{
  "staffetta_ricompense_v1": {
    "principio": "Contributo individuale ASSOLUTO e non trasferibile (compagnie §6.1) -> niente leeching, niente diluizione pro-capite",
    "formula": "R_i = scaglioni( contributo_normalizzato_i ) + bonus_completamento (uguale per chi ha giocato una tappa valida)",
    "no_split_piatto": "non si dividono i drop a testa: ognuno incassa per la PROPRIA tappa; il completamento e' l'unico premio condiviso"
  }
}
```

### 3.4 Anti-scambio-di-utenze
```json
{
  "anti_scambio_utenze_v1": {
    "bind_di_tappa": "ogni tappa e' legata all'account che la INIZIA (Auth + App Check); il contributo deve provenire dall'account dichiarato",
    "normalizzazione": "il contributo di tappa e' valutato RISPETTO alla capacita' dell'account (e^ dalle sue stat, compagnie §6.2) -> un account esperto NON vale di piu' nella ricompensa di Staffetta",
    "cap_di_tappa": "tetto di contributo/tappa con rendimenti decrescenti oltre soglia (soft-cap/DR) -> over-power inutile",
    "difficolta_auto_scalata": "la tappa scala al livello del runner -> 'prestare' un esperto non banalizza il progresso condiviso utile agli altri",
    "non_trasferibilita": "il contributo e' intrinseco agli esiti server-validati dell'account che gioca; loggare come un altro accredita QUEL conto e consuma i SUOI cap, senza alcun travaso al beneficiario",
    "P39": "un solo device/impronta che gioca tappe di piu' account -> flag -> soppressione del travaso di ricompensa",
    "server": "validazione e accredito in Cloud Functions idempotenti (chiaveIdem = corda + tappa)"
  }
}
```
**Perché regge:** prestare un account esperto non sposta la ricompensa (normalizzata sulla capacità di chi gioca), non aggira i cap (consuma quelli dell'account che gioca) e non trasferisce nulla (Contributo intrinseco). Lo «scambio tattico di utenze» diventa inutile per costruzione.

### 3.5 Privacy + retention
Con sconosciuti si vedono solo **handle, livello, progresso della tappa**; nessun PII, nessuna chat imposta (la chat resta sui canali opt-in esistenti). **Retention:** impegno leggero verso un obiettivo di gruppo distribuito nel tempo → cadenza di ritorno («la tua tappa ti aspetta», dentro i tetti FCM); funziona sia per il solista (matchmaking) sia per la Compagnia, senza pressione real-time.

---

## 4. MENTORE — veterano↔novizio (referral etico)

> **Owner unico (audit #14):** questo doc è la **fonte di verità del sistema mentorship**. `compagnie §9` (pacchetto onboarding) **rimanda** qui e non ridefinisce la meccanica.

### 4.1 Matchmaking + pista cosmetica
```json
{
  "mentore_v1": {
    "matchmaking": "veterano (sopra soglia di profondita'/standing) <-> novizio (early game), opt-in entrambi, intra o cross-Compagnia",
    "ricompense": {
      "natura": "SOLO cosmetica per ENTRAMBI (pista 'Lignaggio', sotto-punteggio cosmetico del FRAMEWORK DI REPUTAZIONE UNIFICATO, audit #7) -> referral etico, mai potenza (vincoli del bible)",
      "erogazione": "a goccia, man mano che il novizio raggiunge milestone REALI"
    }
  }
}
```

### 4.2 Soglie di attività reale + anti-collusione
```json
{
  "mentore_anti_collusione_v1": {
    "soglie_attivita_reale_novizio": [
      "raggiunge il piano X in autonomia",
      "completa Y run su >=Z giorni DISTINTI",
      "tenta Spinte reali (profilo non bot-like)",
      "sblocca 1 Legame o padroneggia 1 professione"
    ],
    "anti_frontload": "ricompense a goccia sui milestone -> nessun incentivo a creare novizi finti",
    "P39_sybil": "novizio con impronta/rete condivisa col mentore -> mentorship social OK, ricompense SOPPRESSE",
    "eta_account_e_progressione_indipendente": "richieste; alt freschi -> e^~0, nessun farming (compagnie sybil-guard §6.3)",
    "cap_mentee": "un veterano segue un numero limitato di novizi in parallelo; ricompensa/novizio cappata",
    "no_power_transfer": "il mentore non puo' power-levellare; eventuali doni = cosmetici o comodita' cappate, MAI potenza/Scaglie sbloccanti (guardia P2W)",
    "privacy": "handle + profondita'/livello + milestone visibili reciprocamente; nessun PII; ciascuno puo' sciogliere il legame"
  }
}
```

### 4.3 Impatto retention
Doppio aggancio: il **novizio** (D1-D7) guadagna una figura-guida + comodità capate + appartenenza; il **veterano** (lungo periodo) torna per i progressi del mentee e per i cosmetici «Lignaggio», generando acquisizione organica — il tutto senza un solo grammo di potenza in palio.

---

## 5. Modello dati & server (sintesi)
```json
{
  "firestore": {
    "echi/{floorId}/cadute/{ecoId}": "Eco di Caduta seedata dal fallimento (anonima salvo opt-in)",
    "segnavia/{floorId}/{segnaviaId}": "token + tally voti + scadenza",
    "staffette/{cordaId}": "stato condiviso + tappe[] in escrow (distinto da runs/{uid}/active)",
    "mentorati/{mentorId}/{novizioId}": "milestone + stato pista",
    "antiAbuse/{uid}": "contatori giornalieri/settimanali, segnali P39 (mai esposti al client)"
  },
  "cloud_functions_idempotenti": ["soccorri()", "posaSegnavia()/votaSegnavia()", "avanzaTappa()", "concediMilestoneMentore()"],
  "remote_config": "tutti i cap, alpha/beta, finestre, % di buff -> tunabili live (P18/P22)",
  "fcm": "notifiche differite e calde (Eco soccorsa, tappa in attesa, milestone mentee) dentro i tetti anti-spam canon",
  "real_time": "NESSUN listener necessario per il gameplay; letture da cache, scritture solo via Functions"
}
```

---

## 6. Ipotesi (da validare)
1. **Numeri segnaposto.** Tetto ~5/giorno, α≈0.6, β≈0.3, finestra tappa 24-48h, %buff: bande v1 → calibrazione P18/P22, Simulatore P38, soft-launch P32; tutto su Remote Config.
2. **Generazione Eco di Caduta.** Si assume un'Eco a ogni (o a un campione di) fallimento di Spinta reale, **cappata per piano** per evitare clutter; campionamento/visibilità da tarare.
3. **Grafo sociale/amicizie.** Si assume un sistema amici leggero (handle, opt-in) definito a fianco; un eventuale doc social-graph dedicato lo sostituisce.
4. **Matchmaking sconosciuti** (Staffetta/Mentore): pool asincrono per profondità/fuso/lingua via Function schedulata; **mai** real-time.
5. **Lena del caduto = XP/morale, NON rischio.** Scelta deliberata per non violare anti-immunità + P2W; se si volesse toccare `q`, dovrebbe restare guadagnato/minimo/capato.
6. **Tracciamento attraversamento piano** (per «voto solo se sei passato di qui»): richiede un log leggero per giocatore.
7. **Nomi nuovi** (Eco di Passaggio/Caduta, Mano Tesa, Conforto, Lena, Buon Segnavia, Corda, Lignaggio): v1, sostituibili (ipotesi 1 del bible). *Lena* sostituisce il precedente «Slancio» per non collidere con la risorsa di combattimento (audit #4).

---

## 7. Checklist di coerenza (vs game_bible.md v1.0, i 6 pilastri e i vincoli)
- [x] **P1 — Il telefono è il Pozzo:** Echi e Segnavia si incontrano scorrendo in basso, sui piani e nelle Bacheche d'Eco ai Pianerottoli; interazioni a 1 tap in thumb-zone.
- [x] **P2 — La Spinta:** l'Eco di Caduta nasce da un fallimento di Spinta reale; la Staffetta preserva osa/banca-e-passa e la perdita limitata al non-bancato; nessuna riduzione di rischio acquistabile o conferita oltre il simbolico.
- [x] **P3 — Compagni con Legami:** il Soccorso dà affinità di Cordata «alla Fiato del campo» (mai potenza); il solista resta nel sociale senza obbligo.
- [x] **P4 — Presenza asincrona:** è l'intero layer (Echi, Segnavia, Soccorsi, Staffette, Mentore), **zero real-time**, scritture differite e notifiche calde non-FOMO.
- [x] **P5 — Dungeon vivo:** un cambio di Marea azzera i Segnavia obsoleti; il layer respira col Pozzo.
- [x] **P6 — Prestigio inciso:** reputazione «Buon Segnavia» ed emblema «Mano Tesa», pista «Lignaggio» del Mentore — sotto-punteggi del framework di reputazione unificato (audit #7); riconoscimenti visibili, mai potenza.
- [x] **Mobile verticale, una mano, 2-10 min:** ogni azione è tap/swipe breve; nessun flusso allunga la sessione.
- [x] **Multiplayer leggero, niente real-time:** matchmaking e Staffette interamente asincroni; timeout con auto-resolve mediano.
- [x] **Server autoritativo:** Soccorsi, Segnavia, tappe, milestone validati e accreditati da Cloud Functions idempotenti; client legge cache.
- [x] **Zero pay-to-win:** ricompense solo cosmetiche/social o buff simbolici capati e non convertibili; nessuna potenza o assicurazione in vendita.
- [x] **Auto-resolve a risultato medio:** la tappa di Staffetta saltata si risolve alla mediana; la bravura dà bonus, mai blocca.
- [x] **Anti-abuso (sybil/collusione/scambio utenze):** costo dell'esca > premio + tetti + decadimento + non-trasferibilità + normalizzazione + bind di tappa + P39 in attenuazione.
- [x] **Privacy:** anonimato di default, solo handle/profondità/milestone, nessun PII, impronta mai esposta, nessun dato sensibile in URL/parametri.
- [x] **Mondo 100% originale:** tutti i termini nuovi sono inventati per il progetto; nessun riferimento a IP esistenti.
- [x] **Qualità richiesta:** ipotesi in sezione dedicata (§6); JSON per le tabelle dati (§1-§5); diagrammi testuali (§1.2, §3.1); checklist presente; output in italiano.
