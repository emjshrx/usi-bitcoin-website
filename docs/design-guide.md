# Guida di design: bitcoinclub.ch

Versione 1, 16 dicembre 2026. Ricavata dal codice del sito (commit `1968ece` del repo di test), dal brand del club (`docs/reference/brand-palette-inter.png`) e da tre siti di riferimento scelti da Luca.

**A chi serve.** A chiunque modifichi il sito, persone o agenti AI. Ogni modifica deve rispettare questa guida. Se una richiesta la contraddice, segui la richiesta di Luca e segnala il conflitto in una riga, così la guida si aggiorna.

**Cosa non è.** Non è un progetto di restyling. Descrive il sito com'è oggi e fissa le regole per non rovinarlo. I punti deboli del sito attuale sono nella sezione 10, come proposte da approvare.

---

## 1. Principi

1. **Un messaggio per schermata.** Ogni sezione ha un titolo, un testo breve e al massimo un'azione principale.
2. **L'arancione è un evidenziatore, non uno sfondo.** Serve per l'azione principale e per piccoli accenti. Se è dappertutto, non indica più niente.
3. **Spazio prima di decorazione.** Quando una sezione sembra vuota, aggiungi spazio o accorcia il testo. Non aggiungere ornamenti.
4. **Si cambia solo ciò che è stato chiesto.** Niente pulsanti, icone, animazioni o effetti in più "per migliorare".
5. **Stesso layout su telefono e computer.** Il telefono non è una versione ridotta: è la vista principale. Si controlla sempre per prima.

---

## 2. Colori

### Palette (in `tailwind.config.mjs`)

| Token Tailwind | Valore | Uso |
|---|---|---|
| `brand` | `#FB5E12` | Pulsante principale, accenti piccoli (linea sopra i gruppi del Team, dettagli nei loghi). |
| `brand-dark` | `#E0500C` | **Solo** hover del pulsante principale. Mai come colore a sé. |
| `brand-light` | `#FDA67D` | Testo arancione sopra foto o sfondo scuro, se serve. Oggi non è usato. |
| `black` / `ink` | `#111111` | Testo principale su chiaro, sfondo delle sezioni scure e del footer. |
| `graphite` | `#333333` | Riquadri segnaposto e superfici scure secondarie. |
| `page` | `#F2F2F2` | Sfondo delle sezioni chiare alternate (Cosa facciamo, Report) e delle card del Team. |
| `white` / `card` | `#FFFFFF` | Sfondo delle sezioni chiare principali e delle card su `page`. |
| `accent` | `#EBEBEB` | Grigio chiaro di riserva. Oggi non è usato. |

### Regole

- **Solo questi token.** Vietati i colori standard di Tailwind (`orange-500`, `slate-*`, `gray-*`, `zinc-*`, `blue-*`…) e qualsiasi codice esadecimale nuovo nel codice.
- **Niente gradienti nuovi**, niente bagliori colorati, niente arancione sfumato in rosa o giallo.
- **Un solo elemento arancione pieno per blocco visibile.** Se in una schermata ci sono due pulsanti, uno è pieno arancione e l'altro è a contorno.
- **Testo arancione su sfondo chiaro: mai per testo normale.** Su bianco ha contrasto 3,1:1 e su `page` 2,8:1, sotto il minimo di leggibilità. Va bene solo per elementi grafici o per titoli molto grandi (≥ 24 px in grassetto).
- **Trasparenze del testo ammesse** (contrasto misurato):

| Su sfondo chiaro | Contrasto | Uso |
|---|---|---|
| `text-ink` | 18:1 | Titoli, nomi |
| `text-ink/80` | 10:1 | Testo in evidenza |
| `text-ink/70` | 7:1 | Testo di paragrafo (standard) |
| `text-ink/60` | 4,8:1 | **Minimo** per testo secondario |

| Su sfondo scuro `#111111` | Contrasto | Uso |
|---|---|---|
| `text-white` | 18:1 | Titoli |
| `text-white/80` | 12:1 | Paragrafi |
| `text-white/55`–`/65` | 6–8:1 | Testo secondario |
| `text-white/50` | 5,3:1 | **Minimo** (copyright, note) |

Sotto questi minimi non si scende. `text-ink/55` e `text-white/40`, usati oggi in qualche punto, sono sotto la soglia: non usarli nel lavoro nuovo.

### Contrasto del pulsante arancione

Testo bianco su `#FB5E12` = 3,1:1. Il minimo per testo piccolo è 4,5:1. Il testo nero sulla stessa base arriva a 6:1. Cambiarlo tocca il brand, quindi è una decisione di Luca (sezione 10). Finché non decide: il testo dei pulsanti resta bianco, in grassetto (`font-bold`), mai più piccolo di `text-sm`.

---

## 3. Tipografia

**Font:** Inter, da Google Fonts, pesi 400, 500, 600, 700, 800, 900 e corsivo 600/700. Nessun altro font, nemmeno per i titoli.

### Scala in uso (non aggiungere altre misure)

| Ruolo | Classi | Dove |
|---|---|---|
| Titolo hero (H1) | `text-6xl md:text-8xl lg:text-9xl font-medium uppercase leading-none tracking-tight` | Solo la hero. Unico H1 della pagina. |
| Titolo di sezione (H2) | `text-3xl md:text-4xl font-black tracking-tight text-ink` | Chi siamo, Cosa facciamo, Report, Team. **Standard per ogni sezione nuova.** |
| Titolo display scuro (H2) | `text-4xl md:text-6xl font-black uppercase leading-tight tracking-tight` + una parola in riquadro bianco | Solo "Come facciamo comunità". Non replicarlo. |
| Titolo blocco CTA | `text-xl md:text-2xl font-black tracking-tight` | Blocco finale su nero. |
| Titolo di gruppo (H3) | `text-sm font-black uppercase tracking-[0.15em]` | Gruppi del Team. Valido anche come etichetta sopra un titolo. |
| Sottotitolo hero | `text-base md:text-lg font-extrabold tracking-wide` | Solo la hero. |
| Paragrafo grande | `text-lg leading-relaxed text-ink/70` | Primo paragrafo di una sezione. |
| Paragrafo | `text-base leading-relaxed` | Testo normale. |
| Titolo card | `font-bold text-ink` (16 px) | Card eventi, nomi. |
| Testo card | `text-sm leading-relaxed text-ink/70` | Descrizioni brevi. |
| Etichetta / meta | `text-xs` | Date, ruoli, badge. **Misura minima: 12 px.** |

### Regole

- **Pesi:** `font-black` (900) solo per i titoli H2/H3, `font-bold` (700) per pulsanti e titoli card, `font-semibold` (600) per dettagli in evidenza, `font-medium` (500) per menu e titolo hero, regolare (400) per il testo.
- **Al massimo tre misure di testo per sezione** (titolo, testo, etichetta).
- **Lunghezza delle righe:** i paragrafi stanno dentro `max-w-2xl` (circa 70 caratteri). Mai un paragrafo a tutta larghezza.
- **Maiuscolo** solo per titolo hero, titolo display scuro, etichette e badge. Mai per paragrafi o pulsanti.
- **Niente misure arbitrarie** (`text-[0.85rem]`, `text-[15px]`). Ce ne sono tre nel codice attuale: nel lavoro nuovo usa `text-sm` o `text-base`.
- **A capo:** usa `text-balance` per i titoli. Non mettere a capo forzati nel testo dei file `site*.json`: su telefono creano righe orfane.

---

## 4. Spazi e layout

La spaziatura usa la scala di Tailwind (multipli di 4 px). Niente valori arbitrari tipo `mt-[13px]`.

| Elemento | Classi standard |
|---|---|
| Contenitore | `mx-auto max-w-6xl px-4 md:px-8` |
| Sezione chiara | `py-20` |
| Sezione scura | `py-16 md:py-24` |
| Titolo → contenuto | `mb-8` (con paragrafo), `mb-12` (con griglia) |
| Griglia di card | `gap-5` o `gap-6` |
| Interno card | `p-5` (`sm:p-6` per card larghe) |
| Due colonne | `grid md:grid-cols-2 gap-10 md:gap-12 lg:gap-14` |
| Ancora di sezione | `scroll-mt-24 md:scroll-mt-28` (per l'header fisso) |

### Ritmo degli sfondi

Oggi la pagina alterna: hero foto → bianco (Chi siamo) → `page` (Cosa facciamo) → scuro (Come facciamo comunità) → `page` (Report) → bianco (Team) → nero (CTA + footer).

Una sezione nuova deve continuare l'alternanza. Due sezioni vicine con lo stesso sfondo vanno evitate, a meno che non siano davvero la stessa sezione.

### Telefono e computer

- **Punti di rottura:** `sm` 640 px, `md` 768 px, `lg` 1024 px. Sotto `md` tutto va su una colonna.
- **Allineamento:** testo a sinistra. Centrati solo hero e blocchi CTA.
- **Aree da toccare:** pulsanti, link e icone almeno 44 × 44 px (`min-h-[44px]`).
- **Nessuno scorrimento laterale** della pagina, nemmeno a 320 px. Lo scorrimento laterale è ammesso solo dentro una riga dichiarata (Supporters, righe del Team).
- **Larghezze da controllare sempre:** 390 px (iPhone), 360 px (Android piccolo), 1440 px (computer).

---

## 5. Componenti

### Pulsanti

| Tipo | Classi | Quando |
|---|---|---|
| Principale | `inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand` | L'azione più importante del blocco (Unisciti, Scarica il report). |
| Secondario su scuro | `… rounded-xl border-2 border-white px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-black` | Seconda azione su sfondo nero. |
| Secondario su chiaro | `… rounded-xl border-2 border-ink px-6 py-3 text-sm font-bold text-ink hover:bg-ink hover:text-white` | Oggi non esiste. Usare queste classi se serve. |
| Link testuale | `text-sm font-bold` + ` →` | Dentro una card ("Scopri →"). |

- Le classi pronte sono in `HomePage.astro` (`primaryBtnClass`, `outlineBtnClass`) e in `HeroParallax.astro` (`joinBtnClass`). Riusale, non riscriverle.
- **Etichetta:** un verbo, una o due parole ("Unisciti", "Candidati", "Scarica il report"). Niente parentesi né punti esclamativi.
- **Nell'header** il pulsante è più basso (`min-h-[40px] px-4 py-2`). Resta un'eccezione.

### Card

| Contesto | Classi |
|---|---|
| Card su sfondo `page` | `rounded-xl bg-white shadow-card` |
| Card su sfondo bianco | `rounded-xl border border-ink/10 bg-page` |
| Card su sfondo scuro | `rounded-xl border border-white/10 bg-white/5 hover:border-white/50` |

- **Hover** solo per le card cliccabili: `hover:-translate-y-0.5` più bordo o ombra. Le card non cliccabili non reagiscono.
- **Ombra:** solo `shadow-card`. Niente `shadow-lg`, `shadow-2xl` o ombre colorate.
- **Immagine della card:** `aspect-video object-cover` in alto, oppure colonna laterale fissa.

### Badge ed etichette

- **Pillola:** `rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-widest text-black`. Si usa su sfondo scuro o su foto ("SUPPORTERS", "COMING SOON").
- **Etichetta di gruppo:** H3 maiuscolo spaziato, sopra una linea grigia di 2 px con i primi 48 px arancioni (`.team-group` in `HomePage.astro`). È il modo per introdurre un sottogruppo.

### Altri elementi

- **Angoli:** `rounded-xl` per card, pulsanti e immagini grandi; `rounded-lg` per foto piccole (Team); `rounded-full` per pillole e icone rotonde. Niente angoli vivi né `rounded-3xl`.
- **Icone:** SVG in linea, `currentColor`, 16–24 px, tratto 2 o piene come le icone social esistenti. Nessuna libreria di icone e nessuna emoji nell'interfaccia.
- **Foto del Team:** riquadro 80 × 80 px, file quadrato di circa 480 × 480 px, primo piano.
- **Loghi Supporters:** PNG o SVG trasparente, ritagliato ai bordi. Il sito li rende bianchi con CSS.

---

## 6. Immagini

- **Formato:** WebP (o JPG) ridimensionato alla misura in cui appare, al massimo 2× per gli schermi retina. Niente PNG da 1 MB per uno sfondo.
- **Testo alternativo:** descrittivo nelle immagini di contenuto, `alt=""` in quelle decorative.
- **Niente segnaposto pubblicati:** né screenshot di app con l'interfaccia visibile, né disegni provvisori, né card "?". Se manca la foto, si chiede a Luca.
- **Foto con testo sopra:** velo nero (`bg-black/35` o più) e testo bianco. Niente testo direttamente su una foto chiara.

---

## 7. Movimento

Animazioni esistenti: parallasse della hero, fascia Supporters che scorre, numeri che contano nella hero, leggero sollevamento delle card al passaggio del mouse.

- **Nessuna animazione nuova** se non è stata chiesta.
- **Transizioni:** brevi (Tailwind `transition`, ≤ 300 ms), solo su colore, opacità e spostamenti di 2 px.
- **Ogni animazione** deve fermarsi con `prefers-reduced-motion: reduce`.

---

## 8. Cosa non fare

Ogni punto viene da un errore reale. Le date indicano quando è successo.

| ❌ Non fare | ✅ Invece | Caso |
|---|---|---|
| Aggiungere elementi visibili che nessuno ha chiesto: pulsanti, frecce, icone. | Se serve per l'accessibilità, scegli una soluzione invisibile (es. la fascia si ferma al tocco) e mostra prima uno screenshot. | 16 dic: pulsante ⏸ sulla fascia Supporters, giudicato "orribile" e tolto. Freccia nel Team, tolta. |
| Prendere alla lettera una parola vaga di design ("sfocata", "più leggera", "più moderna"). | Se ha due letture, chiedi in una frase, oppure mostra due varianti affiancate in uno screenshot. | 16 dic: "sfocata" applicata come sfocatura del testo. Luca intendeva "meno opaca". |
| Applicare `filter: blur` o `backdrop-blur` al testo o a elementi nuovi. | La sfocatura resta solo dove c'è già: velo dell'header, sfondo decorativo della sezione scura. | 16 dic. |
| Usare colori fuori palette (`orange-500`, grigi Tailwind, gradienti nuovi). | Solo i token della sezione 2. | Prima del passaggio a Inter c'erano grigi e arancioni non del brand. |
| Pubblicare una prova alla volta quando si esplorano più alternative. | Prepara 2–4 varianti in un'unica immagine di confronto (telefono e computer) e pubblica solo quella scelta. | 16 dic: 5 prove del titolo hero in 5 anteprime, poi tutte annullate. |
| Cambiare più cose in una sola anteprima. | Una modifica per anteprima, oppure un elenco chiaro di cosa è cambiato. | — |
| Scendere sotto i contrasti minimi della sezione 2 o sotto 12 px di testo. | Scurisci o ingrandisci. | Review mobile 16 dic: etichette hero a 10 px, ruoli del Team a 4:1. |
| Introdurre effetti alla moda: vetro smerigliato, ombre pesanti, testo a gradiente, monete 3D, bagliori. | Il sito è piatto: colori pieni, una sola ombra leggera. | — |
| Aggiungere librerie, font, tracker o script esterni. | Tailwind e Astro bastano. Se serve davvero, si chiede prima. | — |

---

## 9. Riferimenti visivi

Tre siti scelti da Luca. Si prende il metodo, non l'aspetto: niente loro colori, font, illustrazioni o frasi.

### Lugano's Plan ₿ (planb.lugano.ch)

Hero scura, titolo arancione enorme a sinistra, testo a destra, numeri grandi in riquadri con bordo.

- **Da prendere:**
  - Gerarchia netta: il titolo è di gran lunga l'elemento più grande e si legge in un secondo.
  - Una sola parola del titolo in un colore diverso, per dare l'accento.
  - Numeri come elemento grafico: cifre molto grandi, etichetta piccola sotto.
  - Su computer, titolo a sinistra e spiegazione a destra.
- **Da non prendere:** gradiente arancio-rosa, monete 3D, paragrafi bianchi lunghi e larghi (righe oltre 80 caratteri, faticose da leggere).

### BitPolito (bitpolito.it)

Club universitario come il nostro. Fondo chiaro, un solo colore d'accento, struttura molto ordinata.

- **Da prendere:**
  - Etichetta sopra il titolo: piccola, maiuscola, spaziata, nel colore d'accento. Dice di cosa parla la sezione prima del titolo.
  - Titolo grande con spaziatura stretta, sottotitolo di una riga.
  - Coppia di pulsanti: principale pieno e secondario a contorno, della stessa altezza, affiancati.
  - Riga di numeri con divisori verticali sottili ed etichette maiuscole spaziate.
  - Card "in evidenza" con data in maiuscolo sopra il titolo dell'evento.
  - Disciplina cromatica: un colore più bianco o nero, niente altro.
- **Da non prendere:** il blu, il font pixel del logo, i bordi colorati attorno a ogni elemento.

### Prem (premai.io)

Hero a tutto schermo con foto di montagne, titolo centrato, molto spazio vuoto.

- **Da prendere:**
  - Titolo centrale grande, in maiuscolo e minuscolo, con spaziatura stretta. Si legge meglio del tutto maiuscolo.
  - Sottotitolo corto, su due righe al massimo, in un bianco attenuato.
  - Due pulsanti arrotondati, uno pieno e uno più discreto.
  - Riga di loghi monocromi tutti alla stessa opacità in fondo alla hero, con un'etichetta ("Trusted by"). È la stessa idea della nostra fascia Supporters.
  - Velo scuro sulla foto, che rende il testo bianco leggibile ovunque.
- **Da non prendere:** il pulsante semitrasparente con effetto vetro (noi usiamo il contorno), la barra di annuncio sopra l'header.

### Cosa hanno in comune

1. Un solo messaggio nella prima schermata, detto con un titolo corto.
2. Un colore d'accento, usato poco.
3. Una sola azione principale evidente.
4. Numeri usati come prova, grandi e semplici.
5. Molto spazio vuoto attorno al titolo.

Il sito del club segue già 1, 2 e 4 nella hero e assomiglia molto a Prem nella struttura. Le differenze sono nella sezione 10.

---

## 10. Punti aperti (proposte, non applicate)

Sono incoerenze del sito attuale. Ognuna tocca design o sezioni esistenti, quindi va proposta a Luca e applicata solo dopo il suo sì.

1. **Contrasto dei pulsanti arancioni** (3,1:1). Opzioni: testo nero su arancione (6:1), oppure testo più grande (≥ 19 px grassetto).
2. **Tre stili di titolo H2** (normale, display maiuscolo con riquadro, CTA). Valutare se "Come facciamo comunità" deve tornare allo stile standard.
3. **Sezione scura marrone.** Il colore nasce dalla foto sfocata sullo sfondo e non è nella palette. Alternativa: nero `#111111` pieno.
4. **Etichetta sopra i titoli di sezione** (idea da BitPolito): piccola, arancione, maiuscola. Darebbe ritmo senza aggiungere decorazioni.
5. **Titolo hero tutto maiuscolo a peso medio.** Prem e BitPolito usano maiuscolo/minuscolo con peso più alto. Luca ha deciso di tenere il titolo com'è (16 dic): da riaprire solo se lo chiede lui.
6. **Pulizia tecnica** (non cambia l'aspetto): misure di testo arbitrarie, `text-ink/55` e `text-white/40` sotto soglia, componenti `ContentCard` e `SectionBlock` non usati, token `accent` e `brand-light` non usati.

---

## 11. Controllo prima di mostrare una modifica

1. La modifica fa solo ciò che è stato chiesto? Nessun elemento in più?
2. Colori, misure del testo, spazi e angoli sono tutti presenti in questa guida?
3. Screenshot a 390 px e a 1440 px, in italiano e in inglese se il testo cambia. Guardati davvero, non solo generati.
4. Nessuno scorrimento laterale a 360 px. Aree da toccare di almeno 44 px.
5. Contrasti sopra i minimi della sezione 2.
6. Critica con la skill di design (`design:design-critique`) sugli screenshot, e correzione di ciò che emerge, prima di mandare il link.
7. Nel messaggio a Luca: cosa è cambiato, dove guardarlo, cosa è stato interpretato (se la richiesta era ambigua).
