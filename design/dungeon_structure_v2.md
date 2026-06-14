# STRUTTURA DEL DUNGEON — v2.0
**Progetto:** *Ghiera* · **Riferimenti:** game_bible.md v1.0, worldbuilding_v1.md · **Data:** 14 giugno 2026 (rev. da v1.0 del 12 giugno 2026)
**Stato:** proposta v2 — nomi sostituibili (ipotesi 1 del bible) · riconciliata con `audit_coerenza_ghiera_v1.0`

> **Riconciliazione con l'audit di coerenza (v2).** Corrette le sole voci dell'audit che toccano questo documento:
> - **#6** (overlap lessicale *Coro*/*Crogiolo*): disambiguate in chiaro le occorrenze di «Coro» riferite alla **fazione** (→ «Coro delle Maree»), così «Coro» non si confonde con la classe omonima.
> - **#12** (Risalita Contata vs sessioni 2-10 min): aggiunto **viaggio rapido tra avamposti sbloccati** per non sforare la sessione breve nelle risalite dal fondo.
> - **Q8** (onboarding cap. 2-3, «Fioritura locale»/«Ondata minore»): chiarito in §0 che sono **finzioni didattiche**, non vere Maree locali (regola «Maree = globali» invariata).
> - **#3/Q1** (cadenze evento) e **#5/Q6** (tassonomia distretti): non risolvibili qui; resi espliciti come dipendenze in §7 (il doc **LiveOps/Maree** è autoritativo sulle cadenze; i 5 distretti del **worldbuilding** sono autoritativi).
> - Le restanti voci dell'audit (#1, #2, #4, #7, #8, #9, #10, #11, #13, #14; Q2-Q5, Q7, Q9-Q10; sistemi senza pilastro) riguardano altri documenti e **non** modificano questo testo.

**Direzioni concordate:** risorse a **categorie generiche** (placeholder dei futuri mestieri); **biomi indipendenti** con **semine di lore puntuali**; **avamposti profondi** che permettono di **bancare in loco** + partenza avanzata (modificano la Spinta in corse a tappe).

---

## 0. Due chiarimenti di sistema (da tenere fermi)

**Maree ≠ Modificatori di piano.** Sono due strati diversi e non vanno confusi:
- **Maree** (Fioritura, Risacca, Quiete, Vampa, Caligine) = stati **globali, server-wide**, annunciati dal Mareografo (pilastro 5). Ogni Strato le *esprime* a modo suo (è il senso di «Maree proprie» del bible), ma l'evento è unico per tutto il server.
- **Modificatori di piano** = condizioni **locali, della singola istanza di piano**, che alterano farming e rischio *qui e ora*. Sono il livello che rende interessante «questo piano adesso».
- **Relazione:** una Marea globale **aumenta la frequenza** dei modificatori locali a lei affini (es. Caligine → più piani con modificatori di scarsa visibilità), ma i due livelli restano indipendenti.
- **Eccezione di onboarding (audit Q8):** le «Fioritura locale» e «Ondata minore» dei capitoli narrativi 2-3 sono **finzioni didattiche** istanziate per insegnare i sistemi globali, **non** vere Maree/Ondate locali. La regola resta: Maree ed Ondate sono server-wide. Da validare a valle che il tutorial non comunichi al giocatore l'idea di Maree locali.

**Matematica degli strati.** Strato *N* = piani da *(N−1)·10+1* a *N·10*; il **boss** è sempre al piano *N·10*.

---

## 1. Tabella riepilogo dei 10 Strati

| # | Strato | Prof. | Bioma (sintesi) | Risorse dominanti | Boss (P·10) | Avamposto |
|---|--------|-------|-----------------|-------------------|-------------|-----------|
| 1 | **Le Fondamenta** | 1–10 | Fondamenta allagate, pietra antica, musco-lanterna | metalli (recupero), erbe | **Il Guardiano di Calce** | — |
| 2 | **Il Funghereto** | 11–20 | Foresta di funghi bioluminescenti, spore-luce | erbe/reagenti, essenze | **La Madre delle Spore** | **Mezzilume** (post-20) |
| 3 | **Le Gallerie del Vento** | 21–30 | Pozzi verticali di vento, ponti sospesi, suono | pelli/fibre, gemme | **Lo Stridente Maggiore** | — |
| 4 | **Le Crepe Roventi** | 31–40 | Vene di magma, forgia-pietra, cenere dolce | metalli/minerali, essenze | **Il Cuore di Brace** | **Bassofuoco** (post-40) |
| 5 | **Il Bosco Capovolto** | 41–50 | Alberi che crescono all'ingiù, chioma in basso | legni, erbe | **Il Silvano Rovescio** | — |
| 6 | **Le Acque Sospese** | 51–60 | Acqua che galleggia in sfere, relitti sospesi | gemme/cristalli, essenze | **Il Custode delle Acque** | **Approdo Sospeso** (post-60) |
| 7 | **La Biblioteca Fossile** | 61–70 | Archivio pietrificato, glifi, creature di scrittura | essenze/residui, gemme | **Il Glossatore** | — |
| 8 | **La Cristalleria** | 71–80 | Caverne di cristalli risonanti, luce rifratta | gemme/cristalli, essenze | **L'Eco Cristallizzata** | **Ultimo Coro** (post-80) |
| 9 | **La Penombra** | 81–90 | Il buio profondo, echi radi, architettura semi-ricordata | essenze/residui rari, gemme | **Il Confine** | — |
| 10 | **??? — Lo Strato Sigillato** | 91–100 | *[endgame futuro — sigillato]* | *[sigillato]* | **[SIGILLATO]** | — |

> Cadenza avamposti: uno ogni 2 Strati fino al piano 80; **nessun avamposto negli Strati 9-10** — il fondo è frontiera, senza rete (proposta v1, regolabile).
>
> **Viaggio rapido tra avamposti (audit #12).** Per non sforare le sessioni brevi (2-10 min), la risalita a piedi dal fondo è affiancata da **viaggio rapido tra avamposti già sbloccati**: bancato il bottino in un avamposto, il giocatore può rientrare all'Orlo (o a un avamposto inferiore) senza ripercorrere tutti gli strati. Dettaglio meccanico (cap al tempo di risalita, costo, Passo Rapido in salita) nel doc Spinta/economia.

---

## 2. Dettaglio degli Strati

### STRATO 1 — Le Fondamenta · P1–10
**Bioma/atmosfera:** fondamenta allagate e gallerie di cava, musco-lanterna, cisterne gocciolanti. Le secche del Pozzo, dove la più antica muratura di Ghiera si dissolve nel buio. Familiare, eppure inquietante.
*La pietra porta ancora i segni di scalpelli di Ghiera, e nessuno sa chi li abbia incisi prima che la città esistesse.*
*L'acqua gocciola dall'alto con un ritmo che somiglia troppo a un battito; i nuovi avventurieri imparano a non contarlo.*
**Minacce tipiche:** ratti-lanterna, muffe corrosive, crolli di detriti, predoni di soglia.
**Risorse (categorie):** **metalli** da recupero (chiodame, leghe vecchie), **erbe** (muffe e licheni alchemici). Lo strato-scuola del farming: basso livello, costante.
**Landmark:** **La Scala Sommersa** — una colossale scala a chiocciola che sprofonda nell'acqua nera, il fondo mai visto. *(eco della Voce «Nessun fondo»)*
**Boss (P10):** **Il Guardiano di Calce** — un costrutto lento di muratura fusa e musco che «si sveglia» dalla parete. Il primo vero varco; ottima ancora di Prima Discesa.
**Avamposto:** nessuno (prima tratta diretta dall'Orlo; la superficie è vicina).
**Modificatori:**
- **Allagamento** — +risorse di recupero acquatiche, −velocità di movimento (più tempo a terra = più incontri).
- **Eco di scalpello** — +probabilità di Echi/Segnavia (zona affollata di tracce), −concentrazione (agguati più frequenti).
- **Polvere di calce** — +drop di metalli da recupero, −visibilità leggera.
**Semina puntuale:** V1 (scalpelli anteriori alla città) + accenno V3.

---

### STRATO 2 — Il Funghereto · P11–20
**Bioma/atmosfera:** foresta di funghi giganti bioluminescenti, una falsa-volta di luce soffusa, spore che fluttuano. Aliena, splendida, lievemente narcotica. Qui domina la meraviglia.
*I funghi respirano luce a ondate lente, e chi sosta troppo a lungo giura che gli abbiano risposto.*
*Il suolo è un tappeto di spore che si accende sotto i passi: ogni avventuriero lascia una scia che brilla per ore.*
**Minacce tipiche:** spore soporifere, sciami di falene-lanterna, miceti predatori, pollini tossici.
**Risorse (categorie):** **erbe/reagenti** (spore e miceti alchemici), **essenze** (luminescenza distillata). Lo strato-cuore dell'alchimia.
**Landmark:** **Il Grande Cappello** — un solo fungo grande come un distretto, la cui sottocappa è un falso cielo luminoso; il Coro delle Maree vi tiene veglie.
**Boss (P20):** **La Madre delle Spore** — un immenso cuore fungino pulsante che libera ondate. Non è malvagia, solo enorme: affrontarla è come placare una tempesta. *(flavor del Coro delle Maree: il Pozzo che respira)*
**Avamposto (post-20):** **MEZZILUME** — primo campo profondo, su una mensola di roccia ai margini del funghereto, illuminato a lanterne, sotto influenza della Lampada. Prima sede dove **bancare in loco** e **partire avanzati**. *«La prima luce che non viene dalla città.»*
**Modificatori:**
- **Schiusa** — +reagenti rari, −spore soporifere più aggressive (bonus minigioco più difficile).
- **Buio di spore** — +essenze luminescenti, −visibilità.
- **Scia condivisa** — +Echi visibili (le scie altrui brillano), −attira sciami (più incontri).
**Semina puntuale:** V2 (i funghi «rispondono»).

---

### STRATO 3 — Le Gallerie del Vento · P21–30
**Bioma/atmosfera:** enormi pozzi verticali di vento, ponti e piattaforme sospese, fischi e correnti, nastri e campanelli lasciati da chi è passato. Vertiginoso, sonoro. Forte verticalità (pilastro 1).
*Il vento sale dal basso senza fermarsi mai, e porta voci che nessuno ha pronunciato di recente.*
*Si scende aggrappati a ponti che cantano: qui il Pozzo non si attraversa, si ascolta.*
**Minacce tipiche:** raffiche improvvise (cadute), creature alate stridenti, ponti instabili, correnti che disperdono la Cordata.
**Risorse (categorie):** **pelli/fibre** (sete del vento, fibre tese dalle correnti), **gemme** leggere risonanti. Lo strato tessile.
**Landmark:** **L'Arpa di Pietra** — una parete di colonne naturali che il vento suona come un organo; il suo canto cambia con le Maree e qualcuno giura di leggervi avvertimenti.
**Boss (P30):** **Lo Stridente Maggiore** — colossale creatura alata il cui grido può atterrare un'intera Cordata; nidifica nel cuore del pozzo d'aria.
**Avamposto:** nessuno (tratta intermedia tra Mezzilume e P40).
**Modificatori:**
- **Corrente ascendente** — +accesso a nodi sospesi (risorse rare in alto), −rischio caduta (incontri più pericolosi).
- **Silenzio d'aria** — +furtività (meno incontri), −nessun preavviso sonoro (agguati possibili).
- **Canto di pietra** — +Segnavia «uditi» (messaggi amplificati dal vento), −disorientamento.

---

### STRATO 4 — Le Crepe Roventi · P31–40
**Bioma/atmosfera:** vene vulcaniche, fiumi di magma sotto le grate, aria tremolante, cenere che cade come neve. Lo strato termico; lega i Crogioli e la Marea Vampa.
*Il calore sale dalle crepe come un respiro affannato, e l'aria sa di metallo e cenere dolce.*
*Qui i Crogioli mandano le commissioni più pericolose: solo il fuoco del Pozzo tempra certe leghe.*
**Minacce tipiche:** vampe improvvise, braci viventi (elementali di magma), gas roventi, crolli incandescenti.
**Risorse (categorie):** **metalli/minerali** (leghe temprate, minerali rari), **essenze** di fuoco. Lo strato-cuore della forgia.
**Landmark:** **La Fucina Senza Fabbro** — un'immensa forgia naturale di pietra incandescente dove il metallo sembra darsi forma da sé; i Crogioli la trattano come mezza-sacra, mezzo-mistero.
**Boss (P40):** **Il Cuore di Brace** — un colosso fuso che si ricompone dal magma; sconfiggerlo «raffredda» temporaneamente una sezione dello strato. Forte ancora per le Ondate.
**Avamposto (post-40):** **BASSOFUOCO** — campo-fucina ricavato in un tubo di lava raffreddato, profumo di fumo, sotto l'egida dei Crogioli (finanziato dal Banco). **Banca in loco** + partenza avanzata. *«Dove il fuoco del Pozzo lavora per te.»*
**Modificatori:**
- **Colata** — +minerali rari esposti, −percorsi bloccati dal calore (più rischio).
- **Pioggia di cenere** — +essenze di fuoco, −visibilità.
- **Tempra del Pozzo** — +qualità dei materiali raccolti (Provenienza «temprata»), −incontri elementali più probabili. *(flavor pilastro 6)*

---

### STRATO 5 — Il Bosco Capovolto · P41–50
**Bioma/atmosfera:** una foresta capovolta — alberi colossali che crescono **verso il basso** dal soffitto, la chioma sotto i piedi, le radici che salgono nel buio sopra di te. Onirico, lussureggiante, disorientante. Meraviglia pura; lega la Scuola della Radice.
*Gli alberi crescono all'ingiù e le loro chiome ti aspettano in basso come un secondo cielo verde.*
*Le radici risalgono verso il buio che hai lasciato: la Scuola della Radice giura che il Pozzo cresca da qualche parte, capovolto.*
**Minacce tipiche:** predatori arboricoli, spine sospese, linfa caustica, «cadute verso l'alto» (vertigini).
**Risorse (categorie):** **legni/materiali strutturali** (legni del bosco capovolto), **erbe** (linfe e fiori sospesi). Lo strato della falegnameria/strutture.
**Landmark:** **L'Albero Madre** — un singolo albero così vasto che la sua chioma all'ingiù forma una cattedrale cava; gli Echi vi si addensano e molti lasciano Segnavia nella corteccia. *(hotspot pilastro 4)*
**Boss (P50 — metà del Pozzo):** **Il Silvano Rovescio** — un guardiano plasmato dalle radici capovolte, antico e lento, custode del «cuore verde» del Pozzo. Traguardo di metà discesa (P50).
**Avamposto:** nessuno (Bassofuoco a 40 copre la tratta; il prossimo è a 60).
**Modificatori:**
- **Linfa montante** — +raccolta abbondante di linfe/erbe, −terreno scivoloso (rischio).
- **Chioma fitta** — +legni pregiati, −visibilità (la chioma in basso nasconde).
- **Radici sussurranti** — +Echi e scene di Legame più frequenti, −smarrimento (incontri vaganti). *(pilastri 3 e 4)*
**Semina puntuale:** V1 (rovine a forma dell'anello di Ghiera tra le chiome — la Voce «Ghiera Capovolta») + accenno V3.

---

### STRATO 6 — Le Acque Sospese · P51–60
**Bioma/atmosfera:** strato sommerso dove l'acqua galleggia in grandi sfere e lenzuola sospese, scogliere alla deriva, bolle attraversabili, rovine appese nel vuoto liquido. Etereo, lento, bellissimo e mortale.
*L'acqua qui dimentica di cadere: galleggia in sfere immense dentro cui nuotano cose antiche.*
*Si attraversa il Pozzo come un sogno bagnato, trattenendo il fiato tra una bolla e l'altra.*
**Minacce tipiche:** creature abissali, correnti che intrappolano, affanno/pressione (annegamento), scogliere taglienti.
**Risorse (categorie):** **gemme/cristalli** (perle e cristalli d'acqua), **essenze** acquatiche. Lo strato dell'oreficeria/incanto.
**Landmark:** **Il Relitto Sospeso** — un'intera nave antica appesa in una sfera d'acqua, impossibilmente lontana da qualsiasi mare; la sua origine è uno dei grandi misteri del Pozzo. *(eco della Voce «La Stiva»)*
**Boss (P60):** **Il Custode delle Acque** — un vasto leviatano alla deriva avvolto attorno al relitto; guardiano di ciò che la nave trasportava.
**Avamposto (post-60):** **APPRODO SOSPESO** — approdo sulla scogliera stabile più grande, amache e galleggianti, mezzo Coro delle Maree mezzo indipendente. **Banca in loco** + partenza avanzata. *«L'ultimo respiro d'aria ferma prima del fondo.»*
**Modificatori:**
- **Sfere profonde** — +cristalli e perle rare nelle sfere più fonde, −rischio annegamento (incontri più letali).
- **Acque torbide** — +essenze acquatiche, −visibilità forte.
- **Corrente di echi** — +Soccorsi premiati (zona di salvataggi), −trascinamento (separazione dalla Cordata = malus al bonus).
**Semina puntuale:** V1 (la nave inghiottita dal Pozzo).

---

### STRATO 7 — La Biblioteca Fossile · P61–70
**Bioma/atmosfera:** un archivio pietrificato — scaffali di pietra, «pagine» fossilizzate, glifi che brillano sulle pareti, creature fatte di scrittura e polvere. Lo strato della lore; semina pesante di V2 (Scuola della Lettera). Silenzioso, dotto, inquietante.
*Le pareti sono coperte di una scrittura che nessuno ha mai insegnato, eppure tutti, scendendo, cominciano a riconoscerla.*
*Qui il Pozzo non respira: legge. E ogni avventuriero ha la strana sensazione di essere, a sua volta, una pagina.*
**Minacce tipiche:** glifi-sentinella, creature d'inchiostro, «parole vincolanti», polvere d'archivio soffocante.
**Risorse (categorie):** **essenze/residui** (inchiostri e residui glifici), **gemme** (cristalli-glifo). Lo strato-cuore dell'incanto/iscrizione.
**Landmark:** **La Pagina Vuota** — una colossale pagina di pietra, perfettamente bianca, che si riempie di scrittura tenue quando un avventuriero le sta davanti — diversa per ognuno, sparita entro il mattino. *(semina V2 + eco della Voce «La Prima Targa con una riga vuota»)*
**Boss (P70):** **Il Glossatore** — una figura torreggiante di scrittura viva che «legge ad alta voce» le imprese della tua Cordata mentre combatte, anticipando le tue mosse. *(flavor V2: ti conosce perché il Pozzo ti ha annotato)*
**Avamposto:** nessuno (tra Approdo Sospeso a 60 e Ultimo Coro a 80).
**Modificatori:**
- **Inchiostro fresco** — +residui glifici pregiati, −glifi-sentinella attivi (più incontri).
- **Pagine mosse** — +scorciatoie a nodi rari, −labirinto mutevole (smarrimento/rischio).
- **Lettura ad alta voce** — +Segnavia «rivelati» (messaggi nascosti emergono), −attira il Glossatore (incontri d'élite).
**Semina puntuale:** V2 (concentrata qui).

---

### STRATO 8 — La Cristalleria · P71–80
**Bioma/atmosfera:** vaste caverne di cristalli risonanti, luce rifratta in arcobaleni, suono reso visibile, un ronzio costante. Scintillante e pericoloso (risonanza, schegge). L'ultimo strato «luminoso» prima della penombra.
*I cristalli rispondono alla voce: un grido sbagliato può mandare in pezzi un intero piano.*
*La luce si spezza in mille colori, e ogni colore — dicono i veterani — è un piano più giù che ti sta guardando.*
**Minacce tipiche:** risonanza (schegge esplosive), creature cristalline, lame di scheggia, luce-prisma accecante.
**Risorse (categorie):** **gemme/cristalli** (cristalli risonanti pregiati, alto livello), **essenze** (luce distillata). Lo strato di gemme più ricco.
**Landmark:** **Il Prisma Maggiore** — una formazione più alta di una torre che spezza la fioca luce profonda in un'aurora permanente; sostare in un dato colore concederebbe sogni strani.
**Boss (P80):** **L'Eco Cristallizzata** — una creatura che è l'Eco indurito e ripetuto di un avventuriero perduto da tempo, che riproduce in eterno la sua ultima discesa. *(pilastri 4 + flavor V1/V3: il Pozzo ricorda le persone, letteralmente)*
**Avamposto (post-80):** **ULTIMO CORO** — l'avamposto più profondo, scavato in una cavità risonante, gestito dal Coro delle Maree; luogo di veglia e di avvertimento. **Banca in loco** + partenza avanzata. *«L'ultima voce prima del buio. Oltre, si scende soli.»*
**Modificatori:**
- **Risonanza** — +cristalli rari «cantano» rivelandosi, −fragilità (un incontro può «spezzarsi» in più nemici).
- **Frangiluce** — +essenze di luce, −accecamento (visibilità ridotta dai bagliori).
- **Eco solidificato** — +Echi rari interagibili (drop unici), −presenze ostili risvegliate.
**Semina puntuale:** V1/V3 (il Pozzo conserva le persone).

---

### STRATO 9 — La Penombra · P81–90
**Bioma/atmosfera:** il buio profondo — lo strato **conosciuto** più fondo, dove la luce del Pozzo si spegne quasi del tutto, gli Echi si fanno radi e strani, l'architettura è semi-ricordata, le cose appena intraviste. La frontiera, il bordo del noto. *(meraviglia che sfuma nell'ignoto, sempre in ombre leggere)*
*Quaggiù la luce del Pozzo si arrende, e si scende a memoria, fidandosi dei segni di chi non è più risalito.*
*Gli echi degli altri si fanno radi e lenti, come se anche loro, qui, avessero smesso di avere fretta.*
**Minacce tipiche:** il buio stesso (luce che cede), creature non viste, smarrimento profondo, echi ostili.
**Risorse (categorie):** **essenze/residui** rarissimi (essenze di penombra), **gemme** profonde. Lo strato di frontiera: massimo livello, massimo rischio, nessuna rete.
**Landmark:** **L'Ultima Targa** — la lapide di Prima Discesa più profonda mai posata, oltre cui la parete è nuda; i pellegrini del Nome in Fondo vi portano i loro pegni. Il segno del limite del raggiungimento umano. *(pilastro 6 + usanza Nome in Fondo)*
**Boss (P90):** **Il Confine** — volutamente enigmatico: l'ultimo varco nominato prima dello Strato Sigillato, una vasta presenza che «chiede, prima di lasciarti passare». Il guardiano della soglia verso il mistero.
**Avamposto:** nessuno (frontiera; Ultimo Coro a 80 è l'ultimo approdo).
**Modificatori:**
- **Buio fondo** — +essenze di penombra rare, −visibilità quasi totale (rischio fortissimo).
- **Eco smarrito** — +Segnavia rari e preziosi (chi è arrivato qui ha lasciato molto), −echi ostili attivi.
- **Silenzio del fondo** — +la Spinta cresce molto in fretta (moltiplicatori ricchi), −drop dimessi, tensione massima. *(zona di puro push-your-luck, pilastro 2)*
**Semina puntuale:** V1 + V3 (gli indizi più forti, vicino al fondo).

---

### STRATO 10 — ??? · Lo Strato Sigillato · P91–100
*Oltre la Penombra, il Profondimetro continua a salire, ma nessuna mappa di Ghiera ha più nulla da dire.*
*Ciò che c'è qui non è ancora stato scritto — nel mondo, e nemmeno da noi.*

**[SIGILLATO — endgame futuro.]** Bioma, minacce, risorse, landmark e boss del P100 sono **deliberatamente non definiti**. È qui che convergeranno le Cinque Voci, il fondo non nominato e le tre Verità nascoste. Nessun avamposto, nessun modificatore: tutto riservato a una fase di design dedicata.

---

## 3. Mappa testuale verticale (il telefono è il Pozzo)

```
        ▲  SUPERFICIE — GHIERA (la città-anello)
  ══════╪══  L'ORLO ▸ hub · Mareografo · partenza & banca
        │
   ┌────┴── STRATO 1 · LE FONDAMENTA ········· P1–10
   │   ◈ La Scala Sommersa
   │   ☠ P10 · Il Guardiano di Calce
   ├─────── STRATO 2 · IL FUNGHERETO ········· P11–20
   │   ◈ Il Grande Cappello
   │   ☠ P20 · La Madre delle Spore
   ●═══════ AVAMPOSTO · MEZZILUME ▸ banca in loco
   │
   ├─────── STRATO 3 · LE GALLERIE DEL VENTO ·· P21–30
   │   ◈ L'Arpa di Pietra
   │   ☠ P30 · Lo Stridente Maggiore
   ├─────── STRATO 4 · LE CREPE ROVENTI ······· P31–40
   │   ◈ La Fucina Senza Fabbro
   │   ☠ P40 · Il Cuore di Brace
   ●═══════ AVAMPOSTO · BASSOFUOCO ▸ banca in loco
   │
   ├─────── STRATO 5 · IL BOSCO CAPOVOLTO ····· P41–50
   │   ◈ L'Albero Madre
   │   ☠ P50 · Il Silvano Rovescio   ◂ metà del Pozzo
   ├─────── STRATO 6 · LE ACQUE SOSPESE ······· P51–60
   │   ◈ Il Relitto Sospeso
   │   ☠ P60 · Il Custode delle Acque
   ●═══════ AVAMPOSTO · APPRODO SOSPESO ▸ banca in loco
   │
   ├─────── STRATO 7 · LA BIBLIOTECA FOSSILE ·· P61–70
   │   ◈ La Pagina Vuota
   │   ☠ P70 · Il Glossatore
   ├─────── STRATO 8 · LA CRISTALLERIA ········ P71–80
   │   ◈ Il Prisma Maggiore
   │   ☠ P80 · L'Eco Cristallizzata
   ●═══════ AVAMPOSTO · ULTIMO CORO ▸ ultima voce prima del buio
   │
   ├─────── STRATO 9 · LA PENOMBRA ············ P81–90
   │   ◈ L'Ultima Targa
   │   ☠ P90 · Il Confine          ◂ frontiera del noto
   ╎
   ╎┄┄┄┄┄┄┄ STRATO 10 · ??? · SIGILLATO ······· P91–100
   ╎   ◈ [?]
   ╎   ☠ P100 · [SIGILLATO]
   ▼   il fondo che non si nomina

   Legenda:  ◈ landmark   ☠ piano-boss   ● avamposto (banca in loco)
```

---

## 4. Template di generazione piani (liveops)

Schema con cui generare in fretta piani nuovi (es. per Ondate, eventi, espansioni di Strato), restando dentro i pilastri.

### 4.1 Campi (field reference)

| Campo | Tipo | Note / vincolo |
|---|---|---|
| `piano_id` | string | id stabile, es. `"P-023"`. |
| `profondita` | int 1–100 | determina banda di difficoltà e Strato valido. |
| `strato` | int 1–10 | = `ceil(profondita / 10)`. |
| `archetipo` | enum | `combattimento · raccolta · evento · varco · quiete · tesoro · boss`. |
| `is_boss` | bool | **true sse** `profondita % 10 == 0`. |
| `is_avamposto` | bool | true solo ai landing definiti (post 20/40/60/80). |
| `incontri` | object | `{ numero, banda_difficolta }` — `numero` con cap per sessione breve; banda derivata da `profondita`. |
| `risorse` | array | nodi: `{ categoria, densita, banda_qualita }`; categoria ∈ {metalli, erbe, pelli_fibre, gemme_cristalli, essenze_residui, legni}. |
| `modificatori` | array(string) | **0–2**, dal pool dello Strato o universali; ognuno ha **beneficio + costo**. |
| `punto_spinta` | object | `{ presente, tier_moltiplicatore }` — sempre presente tranne avamposto; boss = salto maggiore. |
| `presenza_asincrona` | object | `{ echi: bassa/media/alta, segnavia: bool, soccorsi: bool }` (pilastro 4). |
| `semina_lore` | object\|null | `{ id: V1/V2/V3, nota }` — opzionale, rate-limited. |
| `reazioni_marea` | object\|null | override testuale per Fioritura/Risacca/Quiete/Vampa/Caligine. |
| `note_fiction` | string | flavor breve. |

### 4.2 Vincoli di validazione

1. **Una sola Spinta per piano** (pilastro 2). `punto_spinta.presente = true` sempre, **tranne** sugli avamposti (porti sicuri).
2. **Boss strutturale:** `is_boss` è vero **solo e sempre** a profondità multiple di 10; mai casuale. Dopo un boss, `tier_moltiplicatore` fa un **salto maggiore**.
3. **Coerenza di profondità:** `risorse.banda_qualita` e `incontri.banda_difficolta` derivano da `profondita`/`strato`. Niente risorse di Strato profondo su piani alti — **eccezione:** Marea **Risacca** attiva (override esplicito in `reazioni_marea`).
4. **Auto-resolve garantito:** nessun piano può bloccarsi su un minigioco; i minigiochi danno **solo bonus** (non-goal 6).
5. **Perdita limitata:** nessun piano genera perdite oltre il bottino non bancato (no equip, no de-level — non-goal 7).
6. **Avamposti:** `is_avamposto = true` ⇒ niente stato di perdita, banca in loco disponibile, **niente boss** sullo stesso piano.
7. **Server autoritativo:** lo schema dichiara **bande/tier**, mai numeri finali; drop, moltiplicatori e validazione bonus restano lato Functions.
8. **Sessione breve, una mano:** `incontri.numero` entro il cap; il piano deve risolversi in pochi tocchi (2–10 min).
9. **Modificatori:** 0–2 per piano, **ciascuno con beneficio + costo**; il modificatore deve essere valido per lo Strato o universale.
10. **Semine puntuali:** `semina_lore` opzionale e a frequenza limitata (mai saturare; coerente con la direzione «semine puntuali»).

### 4.3 Esempio compilato 1 — piano di raccolta normale

```json
{
  "piano_id": "P-023",
  "profondita": 23,
  "strato": 3,
  "archetipo": "raccolta",
  "is_boss": false,
  "is_avamposto": false,
  "incontri": { "numero": 2, "banda_difficolta": "II" },
  "risorse": [
    { "categoria": "pelli_fibre", "densita": "ricca", "banda_qualita": "media" },
    { "categoria": "gemme_cristalli", "densita": "scarsa", "banda_qualita": "media" }
  ],
  "modificatori": ["Corrente ascendente"],
  "punto_spinta": { "presente": true, "tier_moltiplicatore": "standard" },
  "presenza_asincrona": { "echi": "media", "segnavia": true, "soccorsi": false },
  "semina_lore": null,
  "reazioni_marea": {
    "Risacca": "Compaiono nodi di fibre dello Strato 5 e una creatura alata fuori scala.",
    "Caligine": "Silenzio d'aria forzato: nessun preavviso sonoro, agguati più probabili."
  },
  "note_fiction": "Un ponte cantante teso su una corrente ascendente; nastri votivi svolazzano verso il basso."
}
```

### 4.4 Esempio compilato 2 — piano-boss

```json
{
  "piano_id": "P-040",
  "profondita": 40,
  "strato": 4,
  "archetipo": "boss",
  "is_boss": true,
  "is_avamposto": false,
  "incontri": { "numero": 1, "banda_difficolta": "IV", "boss": "Il Cuore di Brace" },
  "risorse": [],
  "modificatori": ["Colata"],
  "punto_spinta": { "presente": true, "tier_moltiplicatore": "salto_boss" },
  "presenza_asincrona": { "echi": "alta", "segnavia": true, "soccorsi": true },
  "semina_lore": null,
  "reazioni_marea": {
    "Vampa": "Il Cuore di Brace è 'incandescente': fase aggiuntiva, drop di forgia potenziato.",
    "Quiete": "Il colosso è dormiente: scontro più breve, ricompensa ridotta."
  },
  "note_fiction": "Sconfiggerlo raffredda una sezione dello Strato e schiude la via all'avamposto BASSOFUOCO, subito sotto."
}
```

---

## 5. Termini introdotti (per il glossario del bible)

**Strati:** Le Fondamenta · Il Funghereto · Le Gallerie del Vento · Le Crepe Roventi · Il Bosco Capovolto · Le Acque Sospese · La Biblioteca Fossile · La Cristalleria · La Penombra · Lo Strato Sigillato.
**Avamposti:** Mezzilume · Bassofuoco · Approdo Sospeso · Ultimo Coro.
**Boss:** Il Guardiano di Calce · La Madre delle Spore · Lo Stridente Maggiore · Il Cuore di Brace · Il Silvano Rovescio · Il Custode delle Acque · Il Glossatore · L'Eco Cristallizzata · Il Confine.
**Landmark:** La Scala Sommersa · Il Grande Cappello · L'Arpa di Pietra · La Fucina Senza Fabbro · L'Albero Madre · Il Relitto Sospeso · La Pagina Vuota · Il Prisma Maggiore · L'Ultima Targa.

---

## 6. Ipotesi fatte

1. Le 6 categorie di risorse (metalli, erbe, pelli/fibre, gemme/cristalli, essenze/residui, legni) sono **placeholder** dei futuri mestieri, mappabili 1:1 nel doc professioni.
2. Biomi **tematicamente indipendenti**; le semine di lore sono **puntuali**, non un sistema «uno strato = un'epoca».
3. Gli avamposti profondi permettono **banca in loco + partenza avanzata**, trasformando le discese profonde in **corse a tappe** (dettaglio meccanico nel doc Spinta/economia). Il **viaggio rapido tra avamposti sbloccati** (audit #12) tiene la risalita entro la sessione breve.
4. Cadenza avamposti (ogni 2 Strati, nessuno negli Strati 9-10) è una proposta v1 di bilanciamento tensione/accessibilità: regolabile.
5. Bande di difficoltà, tier di moltiplicatore e numeri di drop sono **lato server**: qui solo riferiti come bande.
6. I modificatori di piano sono **locali** e distinti dalle Maree globali; una Marea aumenta la frequenza dei modificatori a lei affini.
7. Nomi di boss, landmark, avamposti e modificatori sono **v1 sostituibili**.
8. Lo **Strato 10** è volutamente non definito (endgame).
9. Reattività alle Maree per piano è opzionale (`reazioni_marea`); se assente, il piano usa il comportamento di default dello Strato.

---

## 7. Checklist di coerenza (vs game_bible.md v1.0 e i 6 pilastri)

- [x] **P1 — Telefono = Pozzo:** mappa verticale leggibile dall'alto in basso; Profondimetro implicito in ogni piano; verticalità marcata (Gallerie del Vento, Bosco Capovolto, Scala Sommersa).
- [x] **P2 — La Spinta:** una sola Spinta per piano (vincolo 1); avamposti come porti sicuri che bancano in loco e creano corse a tappe; «Silenzio del fondo» come zona di puro push-your-luck; perdita limitata al non bancato (vincolo 5).
- [x] **P3 — Compagni con Legami:** hotspot di scene (L'Albero Madre, «Radici sussurranti»); semine V1/V2 veicolabili da dialoghi di Cordata.
- [x] **P4 — Presenza asincrona:** `presenza_asincrona` in ogni piano; modificatori dedicati (Eco di scalpello, Scia condivisa, Corrente di echi, Eco smarrito); Caligine come Marea sociale; nessun elemento real-time.
- [x] **P5 — Dungeon vivo:** distinzione netta Maree globali ↔ modificatori locali; `reazioni_marea` per piano; boss-ancora per le Ondate (Il Cuore di Brace, La Madre delle Spore). ⚠️ *Le **cadenze** di Boss/Ondata non sono fissate qui: autoritativo il doc **LiveOps/Maree** (audit #3/Q1, contraddizione 72h vs settimanale / 48h vs bisettimanale tra core_loop e compagnie).*
- [x] **P6 — Prestigio inciso:** boss come ancore di Prima Discesa; L'Ultima Targa e il Nome in Fondo nello Strato 9; «Tempra del Pozzo» lega la Provenienza ai materiali.
- [x] **Vincoli bible:** auto-resolve mai bloccante (vincolo 4); zero pay-to-win (nessun campo lega potere a valuta); niente perdite oltre il non bancato (vincolo 5); server autoritativo (vincolo 7 — solo bande, mai numeri client).
- [x] **Sessioni 2-10 min, una mano:** cap incontri per piano (vincolo 8).
- [x] **Coerenza col worldbuilding:** Maree, Scuole, Voci, distretti e usanze richiamati senza contraddizioni; nessuna Verità nascosta svelata; «Marea» resta termine ombrello (nessun modificatore locale ne riusa il nome). ⚠️ *Distretti: autoritativi i 5 del **worldbuilding** (audit #5/Q6); il rename dei distretti di compagnie non tocca questo doc. **Coro**/**Crogiolo** (audit #6): qui «Coro» indica sempre la **fazione** Coro delle Maree e «Crogioli» il distretto/gilda — l'overlap con le classi omonime è gestito per disambiguazione di contesto.*
- [x] **Mondo 100% originale:** ogni nome inventato per il progetto; nessun riferimento a IP esistenti.
- [x] **Qualità richiesta:** tabella + mappa verticale + template (campi, vincoli, 2 esempi JSON); ipotesi elencate (§6); checklist presente (§7); output in italiano.
- [ ] **Da validare a valle:** mapping categorie→mestieri (doc professioni); meccanica esatta del banca-in-loco e dei tier di moltiplicatore (doc Spinta/economia); design completo dello Strato 10 (fase endgame); **cadenze evento Boss/Ondata** (doc LiveOps/Maree — audit #3/Q1); **cap/tempo della risalita e viaggio rapido tra avamposti** (doc Spinta/economia — audit #12); **finzioni-locali di onboarding** che non insegnino Maree locali (doc narrativi cap. 2-3 — audit Q8).
