---
title: "E se parlassero? Ho dato una voce ai personaggi del mio gioco"
categories:
- ai-coding-agents
- programming
tags:
- ai
- text-to-speech
- elevenlabs
- gemini
- music
- game
- javascript
- open-source
date: '2027-01-20T09:00:00+01:00'
draft: false
slug: dare-una-voce-ai-personaggi-voci-e-musica-ia
translationKey: ai-voices-and-music-for-a-game
cover: cover.jpg
showHero: true
keyfigure: '775.000 caratteri da dire, circa 62 $ di voci'
description: "Una scena del mio gioco d'avventura, recitata da ElevenLabs, da Gemini e da borbottii calcolati nel browser, con tre valzer a scelta. La pagina d'ascolto è dentro l'articolo, così giudicate voi. Con i prezzi dei servizi di voce e musica, le licenze, chi li usa nei videogiochi, e cosa ne dicono giocatori, attori e sviluppatori."
summary: "È facile dare una voce ai personaggi di un piccolo gioco? Ho preso una scena di The Lost Property Office e l'ho fatta recitare a ElevenLabs, a Gemini e a un sintetizzatore di borbottii, con tre versioni del valzer del ballo. Potete ascoltare tutto nell'articolo. Ho anche calcolato quanto costerebbe il gioco intero, in soldi, ore d'ascolto e megabyte, e vi dico cosa ho preferito."
---

[The Lost Property Office](https://odilon.insertnocoin.eu/) è un piccolo gioco d'avventura, gratuito e [open source](https://github.com/mmornati/odilon), che si gioca nel browser. I suoi personaggi parlano molto, ma solo nei fumetti. E la musica è calcolata dal browser, nota per nota.

Mi sono chiesto se potevo facilmente andare oltre e dare loro una voce. Ho quindi fatto una prova, su una sola scena, con gli strumenti del momento.

Per ora non aggiungo queste voci al gioco. Non è un fallimento, è lo scopo di questo tipo di progetto: il gioco mi serve soprattutto come terreno per provare cose. Sarebbe facile da aggiungere più avanti, e vi mostro come. Intanto i suoni c'erano, e lasciarli in una cartella sarebbe stato un peccato.

## Prima ascoltate

La scena viene dal secondo atto. Odilon, che non sa mentire, chiede a quattro abitanti di raccontare la stessa notte, uno alla volta. Ci sono cinque personaggi, dodici battute e una frase di narrazione, che resta muta. Le registrazioni sono in francese, con i sottotitoli.

{{< voices >}}

Ho scelto una scena in cui parlano quasi tutti e poi, per ogni personaggio, una voce adatta all'idea che ne avevo. Tutto è stato fatto con il piano gratuito di ElevenLabs.

Le versioni da confrontare sono quattro:

- **due versioni di ElevenLabs**, con il modello Eleven v4, sullo stesso testo;
- **una versione di Gemini 3.8 Flash TTS**, il modello vocale di Google;
- **dei borbottii**: una piccola voce sintetica per personaggio, che segue le vocali del testo senza mai dire una parola.

Per la musica, il valzer del ballo esiste in tre versioni: quella del gioco, una versione di Flow Music a partire dalla nostra melodia, e un altro valzer di Flow Music.

Ho messo tutte le versioni più o meno allo stesso volume, perché la più forte sembra spesso la migliore.

Ascoltate le due versioni di ElevenLabs una dopo l'altra. Il testo è identico, la recitazione no. È la prima cosa da sapere su questi strumenti: **non ordinate una voce, scegliete una registrazione**.

## Quello che posso misurare

Lascio a voi giudicare se il sindaco fa ridere. Ma si può verificare una cosa più concreta: si capisce il testo? Ho fatto trascrivere i 36 file da Whisper, un modello di riconoscimento vocale, nella sua versione piccola, e ho contato le parole diverse dal testo del gioco.

| Versione | Durata delle 12 battute | Parole diverse, su 161 |
| --- | ---: | ---: |
| ElevenLabs, versione 1 | 48,1 s | 4 |
| ElevenLabs, versione 2 | 47,9 s | 5 |
| Gemini | 49,3 s | 10 |

È un test modesto: una scena, una sola registrazione per Gemini, e una macchina che ascolta. Alcuni errori sono di Whisper, che scrive « Filibert » per Philibert. Due parole tornano in tutte e tre le versioni: **beffroi** (il campanile) e **battant** (il batacchio della campana). La prima diventa « béfroid », la seconda « bâtan » o « bâton ». Non sempre so chi sbaglia, la voce o l'orecchio, ma so quali parole riascoltare per prime.

Una volta, Whisper sente da Gemini un « Moi, » che nel testo non c'è. È esattamente quello che si vuole scoprire prima di pubblicare, ed è facile da automatizzare.

## E per il gioco intero?

Una scena non costa nulla. La vera domanda riguarda il gioco completo. Ho contato, nei file del gioco, tutte le frasi dette da un personaggio, narrazione compresa:

| | Battute | Caratteri in francese | Caratteri in inglese |
| --- | ---: | ---: | ---: |
| Episodio 1 | 1.094 | 77.016 | 74.464 |
| Episodio 2 | 896 | 57.141 | 54.265 |
| Episodio 3 | 797 | 47.164 | 45.852 |
| Episodio 4 | 741 | 45.377 | 44.251 |
| Episodio 5 | 712 | 48.560 | 47.456 |
| Episodio 6 | 674 | 39.449 | 37.459 |
| Episodio 7 | 741 | 47.461 | 45.118 |
| Episodio 8 | 514 | 32.543 | 31.250 |

In totale fanno **775.000 caratteri**, cioè circa tredici ore e mezza di voce al ritmo della scena. Ecco il prezzo di una sola registrazione di ogni battuta, nelle due lingue:

| Servizio | Prezzo pubblico | Il gioco intero |
| --- | --- | ---: |
| [ElevenLabs v4](https://elevenlabs.io/pricing/api) | 0,08 $ per 1.000 caratteri | circa 62 $ |
| ElevenLabs v4 Turbo | 0,04 $ per 1.000 caratteri | circa 31 $ |
| [Gemini 3.8 Flash TTS](https://aistudio.google.com/docs/pricing) | 0,0045 $ per 10 s | circa 22 $ |
| [Google Chirp 3 HD](https://cloud.google.com/text-to-speech/pricing) | 30 $ al milione, il primo milione del mese è gratuito | 0 $ |
| [Voxtral Mini TTS 3.1](https://docs.mistral.ai/inference/pricing) (Mistral) | 13 $ al milione | circa 10 $ |

*Prezzi letti il 26 dicembre 2026, senza tasse né abbonamenti. Quello di Gemini è la tariffa in vigore dal 1° gennaio 2027: quel giorno è raddoppiata. Ho provato solo v4 e Gemini 3.8 Flash. La pagina di Mistral non dice se Voxtral 3.1 parla francese.*

Con tre registrazioni per battuta, il più caro arriva intorno ai 190 $. Per un doppiaggio in due lingue è pochissimo. Per un gioco gratuito, che non fa guadagnare nulla, è già una spesa che non ho voglia di fare solo per aggiungere delle voci.

E i soldi non sono l'unico costo:

- **Le orecchie.** Per controllare una sola registrazione bisogna ascoltare tredici ore e mezza. Con tre, si passa a una quarantina di ore, prima di qualsiasi correzione.
- **Il peso.** Alla qualità dei miei file, l'episodio 1 peserebbe circa 84 MB di voci, per una sola lingua. Tutte le sue immagini ne fanno 2,8, in formato AVIF. Si può comprimere di più, e caricare battuta per battuta, ma l'ordine di grandezza cambia.
- **La regolarità.** Odilon da solo dice metà del testo. La sua voce deve restare la stessa su centinaia di richieste separate.
- **Il testo si blocca.** Oggi correggo una battuta cambiando una riga. Con le voci, ogni correzione richiede una nuova registrazione, per ogni lingua.

## Quale servizio scegliere

Per le voci libere da far girare in casa, e per quelle che si ha il diritto di pubblicare, avevo già fatto il giro nell'[articolo sui video narrati](/it/video-narrati-senza-file-video-canvas-javascript/). Per un gioco con dei personaggi, guarderei soprattutto questi:

- **ElevenLabs** per la recitazione. Il modello v4 accetta indicazioni come `[whispering]` nel testo, e sa generare un dialogo a più voci. Il piano gratuito non permette l'uso commerciale, e [chiede di citare « elevenlabs.io » nel titolo](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform.md). Il primo abbonamento costa 6 $ al mese. Da sapere: un suono creato fuori abbonamento non diventa commerciale se vi abbonate dopo.
- **Gemini** per il prezzo e la prova gratuita. Una richiesta accetta [due voci al massimo](https://aistudio.google.com/docs/speech-generation), quindi la mia scena con cinque personaggi va divisa. Ogni suono porta SynthID, una filigrana che non si sente.
- **Qwen3-TTS** (licenza Apache 2.0) se volete tenere tutto in casa. Parla francese, ma qui non l'ho provato.

Attenzione ai vecchi confronti, questo mercato si muove in fretta. [OpenAI ha spento](https://developers.openai.com/api/docs/deprecations) tts-1 e gpt-4o-mini-tts il 6 gennaio, e [Hume ha chiuso](https://hume.ai/blog/octave-the-first-text-to-speech-model-that-understands-what-its-saying) l'API di Octave a novembre. Se il vostro gioco genera le voci al volo, quella data diventa un vostro problema. I file già registrati, invece, non si fermano.

Sulla qualità, la [classifica di Artificial Analysis](https://artificialanalysis.ai/text-to-speech/leaderboard) metteva a fine dicembre cinque modelli quasi alla pari in testa, tra cui i due Eleven v4, con Gemini 3.8 Flash all'undicesimo posto. Riguarda l'inglese. Non ho trovato **nessuna classifica indipendente per il francese**, un motivo in più per ascoltare di persona.

## E la musica?

Il valzer del gioco è codice. Otto accordi, una melodia di clarinetto, un ciclo di 24 tempi che dura undici secondi. Non pesa quasi nulla, e soprattutto si adatta: lo stesso valzer passa da uno strumento all'altro secondo il luogo. Alla locanda si sente l'arpa. In municipio, il fagotto.

[Flow Music](https://www.flowmusic.app/pricing), lo strumento di Google, sa partire da una melodia che gli date. Ho fatto due prove. Per « la nostra melodia », ho dato il file originale e chiesto un valzer sulla stessa aria. Per « un altro valzer », ho semplicemente chiesto un valzer. Per non far sentire la giuntura, la pagina taglia il file a esattamente sei giri di valzer, cioè 65,45 secondi a 132 battiti al minuto. In cambio, è un blocco unico: non si può più togliere il clarinetto quando si entra nella locanda.

Il mio parere dopo l'ascolto: il valzer creato da zero è un po' troppo ricco per una musica di sottofondo. E quello rifatto sulla nostra melodia non porta nulla di davvero diverso, a parte 0,9 MB da caricare. Per la musica, quindi, tengo il codice.

| Servizio | Prezzo | Per un piccolo gioco |
| --- | --- | --- |
| [Flow Music](https://www.flowmusic.app/pricing) | gratuito con crediti giornalieri, poi da 8 $ al mese | accetta la vostra melodia; la pagina dei prezzi non è chiara sull'uso commerciale |
| [Lyria 4, tramite API](https://aistudio.google.com/docs/pricing) | 0,10 $ a brano | il meno caro per singolo brano |
| [ElevenLabs Music](https://elevenlabs.io/music-terms) | da 6 $ al mese | le condizioni definiscono il « gioco indipendente » e lo autorizzano, sotto una soglia di ricavi |
| [Suno](https://suno.com/pricing) | da 10 $ al mese | diritti commerciali sui piani a pagamento, 20 download al mese sul primo |
| [Stable Audio 3](https://stability.ai/license), modelli piccoli | gratuito in casa sotto 1 M$ di ricavi | addestrato su suoni con licenza |
| [ACE-Step 1.5](https://github.com/ace-step/ACE-Step-1.5) | gratuito, licenza MIT | gira in casa, dati di addestramento non descritti |

Attenzione alle clausole in piccolo. Da [Mubert](https://mubert.com/render/pricing), solo il piano più caro copre i giochi. Da [AIVA](https://www.aiva.ai/pricing), il piano intermedio si limita ai social network.

Il diritto non è ancora stabile. Il 31 luglio 2026, il [tribunale di Monaco](https://www.justiz.bayern.de/gerichte-und-behoerden/landgericht/muenchen-1/presse/2026/16.php) ha dato in gran parte ragione alla GEMA, la SIAE tedesca, contro Suno. La sentenza riguarda Suno e non i suoi utenti, e non è definitiva. Negli Stati Uniti, una musica ottenuta con un semplice prompt [non è protetta](https://newsroom.loc.gov/news/copyright-office-releases-part-2-of-artificial-intelligence-report/s/f3959c36-d616-498d-b8f9-67641fd18bab) dal diritto d'autore: chiunque può riprenderla. Partire dalla propria melodia dà quindi almeno un argomento giuridico.

## Chi li usa, e come vengono accolti

**Arc Raiders** è il caso da conoscere. Embark aveva pagato degli attori per usare la loro voce in sintesi. Il gioco è stato un enorme successo, e le voci sono state criticate lo stesso, al punto che lo studio ne ha registrata di nuovo una parte con esseri umani. Il suo capo [ha riassunto così](https://www.engadget.com/gaming/arc-raiders-replaced-some-of-its-ai-generated-voice-lines-with-professional-actors-184915627.html): « A real professional actor is better than AI ». Un vero attore è meglio.

**Stellaris** ha avuto vita più facile. Lì l'IA dà la voce a... un'IA, più un consigliere, e gli attori d'origine [ricevono delle royalty](https://www.gamingonlinux.com/2024/05/stellaris-devs-clarify-ethical-ai-use-in-the-stellaris-the-machine-age-dlc/) su ogni battuta.

**EA Sports FC 27** ha ricreato la voce di John Motson, telecronista morto nel 2023, [con l'accordo della famiglia](https://www.ggrecon.com/articles/ea-fc-27-john-motson-ai-commentary/), che viene pagata. L'accoglienza è divisa.

**In Francia** il tema è più teso. Alcuni giochi sono usciti [senza doppiaggio francese](https://www.jeuxonline.info/actualite/65797/doublage-francais-absent-plusieurs-jeux-microsoft-ea-suite-clauses-liees-ia), perché gli attori rifiutavano delle clausole sull'IA. A gennaio 2026, otto doppiatori hanno [diffidato](https://www.france24.com/fr/info-en-continu/20260203-clonage-de-voix-deux-soci%C3%A9t%C3%A9s-d-ia-dans-le-viseur-de-huit-doubleurs-fran%C3%A7ais) due società per delle voci clonate.

E qualche numero:

- Nell'[indagine della GDC](https://gdconf.com/state-of-the-game-industry-november-2026/) di novembre 2026, il 55% dei professionisti del settore giudica negativo l'effetto dell'IA generativa, e il 40% la usa nel proprio lavoro.
- [Steam](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) chiede di dichiarare i contenuti IA consegnati con il gioco, e cita il suono. L'aiuto a scrivere codice non gli interessa.
- [Deezer](https://newsroom-deezer.com/2026/07/ai-music-exceeds-50-percent-daily-uploads-deezer/) riceve circa 90.000 brani fatti dall'IA al giorno. Rappresentano dall'1 al 3% degli ascolti. Nel suo test alla cieca, il 97% delle persone non sapeva distinguerli tutti.

**Dal lato degli strumenti**, le lamentele si somigliano. Sul [forum di Google](https://discuss.ai.google.dev/t/gemini-3-8-tts-voice-consistency-issue/186103), alcuni sviluppatori vedono la voce di Gemini 3.8 cambiare nel mezzo di una registrazione, e il team dice di stare indagando. Su [Trustpilot](https://www.trustpilot.com/review/elevenlabs.io), ElevenLabs ha 2,7 su 5, con quasi tante cinque stelle quante una stella, e critiche su crediti e fatturazione. [Suno](https://www.trustpilot.com/review/www.suno.ai) è a 1,6. Questi voti vengono da chi aveva voglia di scrivere, quindi prendeteli come un elenco di cose da verificare.

## I borbottii, l'altra strada

I Sims parlano il simlish, e i personaggi di Celeste cinguettano su un sintetizzatore. Si sente l'umore, si legge il senso. È una vecchia idea dei videogiochi, e risolve quasi tutti i problemi della mia lista.

Il codice della pagina sta in un file da 11 KB. Ogni personaggio è una riga di impostazioni:

```js
m: { pitch: 88, range: 1.5, mouth: 0.86, speed: 0.84, drawl: 1.7, says: 'bmbrpvl' }, // il sindaco
p: { pitch: 146, range: 1.7, mouth: 1.05, speed: 1.36, crack: 0.16, says: 'tfpskzt' }, // il postino
```

Il sindaco è grave, lento, e trascina la fine delle parole. Il postino ha fretta e la sua voce si spezza. Le vocali vengono dal testo, una domanda sale, un punto scende. Non c'è nulla da scaricare, una correzione non costa niente, e la lingua conta poco. Ascoltate la capra, c'è anche lei nell'elenco.

## Come lo aggiungerei

Il gioco si presta bene, perché ogni battuta ha già un indirizzo. Nel codice, `'b:ordre.ouvert'` vuol dire: Barnabé dice la frase `ordre.ouvert`. La frase vera e propria sta in un file per lingua. Basterebbe quindi:

1. salvare ogni suono con lo stesso nome, per esempio `fr/ordre.ouvert.mp3`;
2. riprodurlo se esiste, altrimenti borbottare, altrimenti tenere solo il fumetto;
3. conservare un'impronta del testo, per rigenerare solo le frasi cambiate;
4. far rileggere ogni suono a Whisper, e ascoltare per primi solo i sospetti;
5. lasciare un'impostazione per spegnere le voci, e dire chiaramente che sono sintetiche.

La pagina d'ascolto qui sopra fa già la parte più divertente: la bocca dei personaggi si apre secondo il volume del suono.

## Cosa mi porto a casa

- **Per le voci, ElevenLabs è la mia preferita.** È ottima. Ma non ho voglia di pagare per far parlare i personaggi di un gioco gratuito.
- **Gemini è un'ottima alternativa**, a circa un terzo del prezzo.
- **Per la musica, basta il codice.** I valzer generati non aggiungevano nulla al gioco.
- **Sì, è facile.** Una scena recitata da cinque voci, in una pagina web, è alla portata di un progetto serale.
- **Un attore resta un attore.** Per un gioco in vendita, farei come ha finito per fare Embark. Per un progetto gratuito, una voce sintetica ben dichiarata mi sembra onesta.
- **Lo strumento più piccolo non è ridicolo.** I borbottii vincono quasi su tutto, tranne che sull'emozione di una frase vera.

Ora tocca a voi. Quale versione scegliereste per il gioco: la prima, la seconda, Gemini, i borbottii o il silenzio? E quale valzer? Ditemelo nei commenti, forse sarà quello a decidere il seguito.
