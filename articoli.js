/* ==========================================================================
   Archivio articoli — Katwo83 blatera, ma non solo...
   Categorie ufficiali: Attualità, Politica, Videogiochi.
   Per aggiungere un nuovo articolo, copia uno degli oggetti qui sotto
   e inseriscilo in cima all'array `ARTICLES`.
   ========================================================================== */

const ARTICLES = [
  {
    slug: "politica-scorrimento-infinito",
    title: "La politica nell'epoca dello scorrimento infinito",
    subtitle:
      "Quando ogni scelta collettiva viene compressa in quindici secondi di indignazione, la pazienza di leggere diventa quasi un atto controculturale.",
    category: "Attualità · Politica",
    filterKeys: ["attualita", "politica"],
    date: "22 dicembre 2026",
    isoDate: "2026-12-22",
    readingTime: "5 min di lettura",
    cover: "images/politica-cover.jpg",
    coverAlt: "Colonnato cittadino al crepuscolo illuminato da una luce tenue color bronzo",
    coverCaption: "Il dibattito pubblico somiglia sempre più a una piazza attraversata di fretta al tramonto.",
    excerpt:
      "Dallo slogan televisivo al video verticale: come si trasforma il nostro modo di discutere di attualità e politica quando l'attenzione dura meno di un caffè e la complessità fatica a trovare spazio.",
    tags: ["Attualità", "Politica", "Media digitali"],
    body: `
      <p class="has-dropcap">C'è un momento preciso, ormai quotidiano, in cui il dibattito pubblico smette di assomigliare a una conversazione e prende la forma di un nastro trasportatore. Si scorre il pollice verso l'alto e in meno di mezzo minuto passano una crisi internazionale, una polemica su un decreto, la ricetta di un risotto allo zafferano e un commento urlato sull'ultima dichiarazione di giornata. Tutto con lo stesso peso visivo, tutto con la stessa urgenza gridata.</p>

      <p>Non è nostalgia dei tempi passati, sia chiaro: la politica ha sempre amato le semplificazioni, i manifesti d'effetto e la retorica da balcone. Solo che prima esistevano delle cornici. Un giornale aveva pagine diverse, tempi diversi, una gerarchia. Oggi l'unica vera gerarchia è la velocità con cui un contenuto riesce a strappare una reazione istintiva — preferibilmente di rabbia, perché l'indignazione tiene gli occhi incollati allo schermo meglio di qualsiasi argomentazione misurata.</p>

      <h2>Il paradosso dell'iper-informazione</h2>
      <p>Non siamo mai stati così esposti alle notizie e, allo stesso tempo, raramente così stanchi di capirle davvero. La sensazione diffusa è quella di sapere <em>tutto</em> ciò che succede nel mondo senza però avere mai il tempo materiale di collegare i puntini. Ogni giorno ci viene consegnata una nuova emergenza pronta all'uso, completa di due fazioni già preconfezionate tra cui scegliere entro l'ora di pranzo.</p>

      <blockquote>
        “La complessità non fa rumore, non diventa virale e quasi mai funziona in un titolo di sette parole. Eppure è l'unico posto in cui vivono le risposte reali.”
      </blockquote>

      <p>In questo scenario, anche il linguaggio politico si è adeguato con straordinaria rapidità. Non si parla più per convincere chi ha un'idea diversa — operazione faticosa e lenta — ma per confermare le certezze di chi è già convinto. La frase ben ritmata, il taglio montato ad arte, il commento sarcastico valgono più del merito di una proposta. Chi prova a dire “la questione è un po' più sfumata di così” rischia semplicemente di scomparire dal flusso.</p>

      <div class="section-ornament" aria-hidden="true">• • •</div>

      <h2>Riprendersi il tempo del dubbio</h2>
      <p>Forse il vero lusso contemporaneo, quando si parla di attualità e politica, non è avere sempre la risposta pronta ma potersi permettere un dubbio. Sospendere il giudizio per ventiquattr'ore, leggere una fonte che non la pensa esattamente come noi, ammettere che su certi temi ci si può ancora fare un'idea con calma: sono gesti minuscoli, quasi impercettibili, eppure oggi suonano sorprendentemente radicali.</p>

      <p>Un blog come questo nasce proprio da quel bisogno un po' ostinato di rallentare. Non per impartire lezioni — non ho nessuna intenzione di salire in cattedra — ma per continuare a osservare la realtà con lo spirito di chi si ferma un attimo sotto i portici a chiacchierare davvero, senza guardare lo schermo ogni dieci secondi.</p>

      <p>Alla fine, la politica ci riguarda molto più di quanto sembri nei momenti di sfiducia. E forse, per ricominciare a parlarne senza farci venire il mal di testa, il primo passo è semplice: abbassare leggermente il volume e ricominciare a leggere fino in fondo.</p>
    `
  },
  {
    slug: "videogiochi-storie-tempo-libero",
    title: "Quando il controller resta acceso: perché i videogiochi oggi raccontano meglio di ieri",
    subtitle:
      "Tra mondi giganteschi che chiedono troppo tempo e piccoli giochi indipendenti che colpiscono nel segno, il modo di giocare sta cambiando insieme a noi.",
    category: "Videogiochi",
    filterKeys: ["videogiochi"],
    date: "14 dicembre 2026",
    isoDate: "2026-12-14",
    readingTime: "4 min di lettura",
    cover: "images/videogiochi-cover.jpg",
    coverAlt: "Controller minimalista nero opaco appoggiato su una scrivania scura accanto a un taccuino con luce calda",
    coverCaption: "A volte bastano un controller, una buona scrittura e la luce bassa della sera.",
    excerpt:
      "Dai titoli tripla A da cento ore alle gemme indie da una sola serata: perché siamo stanchi di mappe piene di icone e torniamo a cercare storie autentiche nei videogiochi.",
    tags: ["Videogiochi", "Design", "Indie"],
    body: `
      <p class="has-dropcap">Arriva un'età — o forse semplicemente un momento storico — in cui lanciare un nuovo videogioco e vedere una mappa ricoperta da ottanta segnalini non provoca più entusiasmo, ma un leggero senso di fatica. Non perché sia passata la voglia di giocare, tutt'altro: è cambiato il valore che diamo a quelle due ore libere la sera, quando la giornata finalmente si spegne e la testa chiede qualcosa di memorabile, non un secondo lavoro fatto di missioni ripetitive.</p>

      <p>Per anni l'industria ha inseguito una formula rassicurante: più grande è la mappa, più lunga è la durata, più alto è il valore del biglietto. Eppure, guardando cosa resta davvero impresso mesi dopo i titoli di coda, il conteggio delle ore non vince quasi mai.</p>

      <h2>Il fascino delle esperienze curate</h2>
      <p>Negli ultimi tempi, sempre più giocatori si stanno spostando verso produzioni compatte, spesso nate da piccoli studi indipendenti, dove ogni scelta visiva e ogni meccanica esistono per un motivo preciso. Dieci ore scritte con coraggio battono senza sforzo cento ore riempite per dovere di cronaca.</p>

      <blockquote>
        “Un grande videogioco non è quello che ti chiede tutto il tuo tempo libero, ma quello che continua a farti pensare anche quando hai posato il controller.”
      </blockquote>

      <p>La differenza sta anche nella libertà di osare. Dove i progetti milionari devono evitare ogni rischio per non spaventare gli investitori, i team più agili sperimentano con lo stile grafico, con la narrazione ambientale e con temi maturi — lutto, memoria, solitudine, scelte morali senza una risposta giusta — trattando chi gioca come una persona adulta e curiosa.</p>

      <div class="section-ornament" aria-hidden="true">• • •</div>

      <h2>Giocare ancora con stupore</h2>
      <p>Questo non significa rinunciare ai grandi spettacoli tecnologici: quando un kolossal riesce a unire ambizione, cura artigianale e ritmo, resta una delle forme di intrattenimento più potenti che abbiamo. Significa solo smettere di misurare la qualità con il cronometro.</p>

      <p>In fondo, anche qui su questo blog, il criterio sarà sempre lo stesso: meno rumore di fondo, più sostanza. Che si tratti di una notizia di attualità, di una scelta politica o di un videogioco capace di lasciarti il segno a schermo spento, vale sempre la pena fermarsi a capire perché funziona davvero.</p>
    `
  }
];
