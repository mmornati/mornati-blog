---
title: "48 modelli di decisione in tre mesi: Jev non è più solo, né primo"
url: https://blog.mornati.net/it/48-modelli-di-decisione-in-tre-mesi-jev-non-e-piu-solo-ne-primo/
author: Marco Mornati
date: 2026-12-12
language: it
description: "A settembre, Jev era l'unico modello decisionale «System One» su OpenRouter. Il 12 dicembre, il catalogo ne elenca 48, di 18 fornitori, tra cui Google, OpenAI, Microsoft, Perplexity e Cloudflare. Ne ho fatti passare 25 nel benchmark di system-one-router, sugli stessi 80 prompt usati dall'inizio, con dei nuovi controlli. Quello che ogni fornitore pubblica sul proprio modello, quello che dicono le classifiche indipendenti, e quello che misura un benchmark che non si è mosso da tre mesi."
tags: ["ai","llm","ai-routing","openrouter","jev","liquidai","perplexity","benchmark","decision-models"]
translations:
  en: https://blog.mornati.net/48-decision-models-in-three-months-jev-is-no-longer-alone-or-first.md
  fr: https://blog.mornati.net/fr/48-modeles-de-decision-en-trois-mois-jev-nest-plus-seul-ni-premier.md
---

# 48 modelli di decisione in tre mesi: Jev non è più solo, né primo

Da settembre faccio passare gli stessi 80 prompt a ogni nuovo modello decisionale «System One». I prompt non sono cambiati, e nemmeno le loro etichette. È un righello: non è molto lungo, non è perfetto, ma è rimasto lo stesso mentre intorno si muoveva tutto.

E si è mosso parecchio. Quando ho scritto [il primo articolo](https://blog.mornati.net/it/system-one-router-scegliere-llm-giusto-per-ogni-prompt/), Jev di TypeSafe era l'unico modello di questo tipo su OpenRouter. Il 12 dicembre, l'API pubblica di OpenRouter ne elenca **48, di 18 fornitori**. Nella lista: Google, OpenAI, Microsoft, Perplexity, Cloudflare, Liquid AI, Baseten, Upstage. Se ne parla molto meno delle uscite dei modelli di frontiera, eppure non ricordo una categoria che si sia riempita così in fretta.

Quindi ho aperto una sessione di Claude Code sul repository di [system-one-router](https://github.com/mmornati/system-one-router) con un'istruzione breve: *fai una ricerca di mercato su quello che vale la pena aggiungere al progetto, e proponi un piano*. Il piano è tornato con tre filoni di lavoro. Ho risposto *«lancia tutto in ordine»*. Il risultato è in [mmornati/system-one-router#16](https://github.com/mmornati/system-one-router/pull/16): 25 modelli decisionali ospitati misurati accanto a Jev, dei nuovi controlli nel benchmark, e un pool di modelli aggiornato.

Questo è l'ottavo articolo della serie. Se arrivate qui adesso:

1.  [system-one-router](https://blog.mornati.net/it/system-one-router-scegliere-llm-giusto-per-ogni-prompt/): un gateway in Go che fa quattro domande tipizzate a un modello decisionale su ogni prompt (argomento, complessità, rischio, dati privati) e sceglie l'LLM più economico in grado di rispondere, con un benchmark da 80 prompt;
2.  [Jev in Home Assistant](https://blog.mornati.net/it/jev-home-assistant-un-modello-decisionale-per-le-mie-automazioni/) e il suo [seguito](https://blog.mornati.net/it/jev-home-assistant-storico-feedback-e-la-questione-del-modello-locale/);
3.  [Laya contro Jev, dieci giorni dopo](https://blog.mornati.net/it/laya-vs-jev-dieci-giorni-dopo-fine-tuning-su-un-macbook/);
4.  [Clef-flash contro Jev](https://blog.mornati.net/it/clef-flash-contro-jev-il-modello-decisionale-di-cloudflare-su-un-macbook/);
5.  [Laya 0.4.2 e VegaML](https://blog.mornati.net/it/laya-0-4-2-e-vegaml-un-modello-decisionale-a-motore-fisico-su-un-macbook/);
6.  [Jev 1.14 e Kev-4B](https://blog.mornati.net/it/jev-1-14-e-kev-4b-un-classificatore-migliore-e-il-modello-aperto-piu-vicino/);
7.  [LiquidAI d1, Olala e Kev-4B a 4 bit](https://blog.mornati.net/it/d1-olala-e-kev-4b-a-4-bit-un-modello-di-chat-puo-essere-un-system-one/).

> **La pagina dei risultati è aggiornata.** I test di dicembre sono su [**/system-one-benchmark/**](https://blog.mornati.net/system-one-benchmark/), in una scheda a parte.

> **Cosa è confrontabile con gli articoli precedenti, e cosa no.** I prompt e le etichette sono gli stessi: l'accuratezza su argomento, complessità e rischio si confronta quindi direttamente con settembre. La percentuale di «route identiche al riferimento» e i costi, no: il pool di modelli è cambiato in questa PR. Sugli stessi prompt, Jev 1.13 passa dal 72% al 61% di route uguali al riferimento, solo perché i modelli dietro il router e i loro prezzi non sono più gli stessi.

## Tre mesi di mercato, in date

Le date qui sotto vengono dalle date di pubblicazione nell'API pubblica di OpenRouter (`/api/v1/models?output_modalities=decisions`), letta il 12 dicembre, e dagli annunci dei fornitori quando li ho trovati.

| Data | Cosa arriva |
| --- | --- |
| 15 settembre | TypeSafe rilascia Jev in accesso anticipato |
| 18 settembre | `typesafe/jev-1.13`, primo modello decisionale elencato su OpenRouter |
| 25-30 settembre | I primi altri: Kev-4B, Respan, Upstage Solar Decide, Together |
| 1° ottobre | Cloudflare [Clef e Clef-flash](https://blog.cloudflare.com/clef-decision-models/), sotto Apache-2.0 |
| 6 ottobre | `openai/gpt-6-luna-decisions` |
| 10 ottobre | `microsoft/microsoft-decision-1` |
| 14 e 15 ottobre | I Decider di Perplexity, poi Jev 1.14 |
| 16 ottobre | Liquid AI `d1-ultra` |
| 22-29 ottobre | Baseten: Elephant, Mammoth, Joey |
| 11 novembre | Google [Gemini Decision 1](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/) |
| 12 e 13 novembre | Perplexity Decider v1.3, HeyGen Decision 1 |
| 16 e 17 novembre | Liquid d1.2, Microsoft-Decision-1.1 |
| 20 novembre | Baseten Bison e Groundhog |
| 1° dicembre | `liquid/d1.3-ultra` |
| 11 dicembre | Cloudflare Clef 2 |

![Numero di voci e di fornitori nel catalogo dei modelli decisionali di OpenRouter, da fine settembre al 12 dicembre 2026](https://blog.mornati.net/it/48-modelli-di-decisione-in-tre-mesi-jev-non-e-piu-solo-ne-primo/catalogue.png "Il catalogo «decisions» di OpenRouter, ricostruito a partire dalle date di pubblicazione. I modelli ritirati nel frattempo non compaiono: sono dei minimi.")

Il conto, ricostruito a partire da queste date: **8 voci di 5 fornitori** a fine settembre, 26 di 12 fornitori il 16 ottobre, 32 di 13 a fine ottobre, **48 di 18** il 12 dicembre. Il numero include gli alias `~latest`, le varianti `:free` e un modello di estrazione (Clairic di Cloudflare). Il giorno del test, l'11 dicembre, la sessione ne contava 45.

E questa è solo la parte ospitata. Una [lista della community](https://github.com/AnotiaWang/awesome-decision-models) elenca da parte sua una cinquantina di modelli a pesi aperti.

Un altro segnale: il routing stesso ha adottato l'idea. OpenRouter ha [annunciato il 6 novembre](https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/) dei nuovi router Auto e Auto Code costruiti su un modello decisionale veloce, con un costo dichiarato del 74% più basso di Opus 5.5 a punteggio comparabile su cinque benchmark. È un numero del fornitore, senza dati pubblici per verificarlo. vLLM Semantic Router ha fatto la stessa scelta nella sua [versione 0.5](https://vllm.ai/blog/2026-12-02-v0.5-vllm-sr-ariadne-release) del 2 dicembre.

## Ho il diritto di pubblicare questi numeri?

Prima di andare avanti, una verifica che avrei dovuto fare a settembre.

Preparando questo articolo, mi sono imbattuto in [un'analisi](https://wunderlandmedia.com/typesafe-ai-jev-terms-of-service-gdpr) del contratto di TypeSafe datata 18 settembre. Cita una clausola 2.3(f) del Master Customer Agreement: il cliente non deve *«publish benchmarks or performance information about the Services»*. Un [altro articolo](https://darkfactory.dev/news/2026-09-19-extra/story-2) del 19 settembre cita la stessa clausola, nella versione del contratto datata 27 agosto.

Pubblicare benchmark di Jev è più o meno tutto quello che fa questa serie. Quindi ho letto il [contratto attuale](https://typesafe.ai/legal/mca) per intero, il 12 dicembre. È datato 23 settembre 2026, e **quella clausola non c'è più**. La clausola 2.3(f) adesso è *«interfere with the operation of the Services»*. La parola «benchmark» non compare da nessuna parte nel contratto, né nella [policy di uso accettabile](https://typesafe.ai/legal/acceptable-use-policy). Diverse fonti secondarie dicono che la clausola è stata tolta il 19 settembre, pochi giorni dopo il lancio. Non ho trovato un annuncio di TypeSafe in merito.

Quello che resta, e che conta per questo progetto, è la clausola 2.3(b): niente distillazione, niente addestramento di un modello per imitare gli output di Jev, niente sviluppo di un prodotto concorrente a partire dal servizio. È il motivo per cui non uso le risposte di Jev come etichette per addestrare un modello locale. Due precisazioni: chiamo Jev attraverso OpenRouter, non con un account TypeSafe, e non sono un giurista. Se pubblicate le vostre misure, leggete la versione del contratto che vale per voi.

## Cosa ha guadagnato il benchmark prima di misurare

La ricerca di mercato ha fatto emergere due articoli indipendenti che mi hanno fatto cambiare il benchmark prima di lanciare un solo modello.

Il primo, [«Dynamic LLM Routers are Often Misguided»](https://arxiv.org/abs/2610.02762) (ottobre 2026), analizza sei router commerciali in 14 configurazioni. La sua conclusione: nessuno fa meglio di un router che sceglie a caso tra due modelli scelti bene, a parità di costo. Il secondo, una [valutazione di quattro router open source](https://arxiv.org/abs/2608.14641) (luglio 2026), trova che un controllo «sempre la fascia media» eguaglia il miglior router su tre benchmark su quattro, e raccomanda di aggiungere sistematicamente questi controlli a ogni valutazione di router.

I due articoli riguardano la generazione precedente di router, non quelli che usano un modello decisionale. Ma la domanda vale anche per il mio benchmark: il mio «72% di route uguali al riferimento» misurava il modello decisionale, o semplicemente la scelta del pool? Il benchmark ha quindi guadagnato:

*   **Il «modello adeguato».** La quota di prompt mandati a un modello che raggiunge il livello di qualità richiesto dalle etichette. «Route = riferimento» conta solo il modello esatto. Un modello più caro del riferimento è uno spreco, ma è adeguato.
*   **Dei controlli.** «Sempre X» manda tutti i prompt allo stesso modello. «Rimescolato» tiene la ripartizione di modelli di un provider, ma la distribuisce ai prompt a caso (media di 2.000 estrazioni).
*   **Una temperatura adattata per modello**, quella che minimizza la log-loss sull'argomento. È il trucco degli articoli precedenti, ora calcolato dal benchmark.
*   **L'ordine delle opzioni.** Ogni prompt viene posto una seconda volta con le opzioni di argomento in ordine inverso, e il report dice quante volte la risposta resta la stessa.
*   **Un secondo insieme di prompt.** 138 nuovi prompt, nello stesso formato. Le loro etichette sono una prima stesura che nessun altro ha riletto: è una verifica della classifica, non un riferimento.

## Anche il pool è cambiato

Il secondo filone riguardava i modelli che *rispondono*, quelli dietro il router.

| Prima | Adesso | Perché |
| --- | --- | --- |
| `deepseek/deepseek-v4.1-flash` | `deepseek/deepseek-v4.1-flash-1017` | Versione più recente |
| `openai/gpt-5.6-luna` (0,20 $ / 1,20 $) | `openai/gpt-6-luna` (0,10 $ / 0,50 $) | Il successore, a metà prezzo |
| `anthropic/claude-sonnet-5` | `anthropic/claude-sonnet-5.5` (sempre 2 $ / 10 $) | Il successore. Il suo ragionamento non si può disattivare |
| Sforzo di ragionamento `low` come minimo | `none` a complessità 0 | Vedi la misura qui sotto |

Due errori nel mio modello di costo sono stati corretti strada facendo.

Il primo: `qwen/qwen3.7-flash` costa 0,03 $ / 0,13 $ per milione di token solo sotto i 32.000 token di prompt. Oltre, sono 0,10 $ / 0,40 $, e 0,20 $ / 0,80 $ a partire da 256.000. Il mio file di configurazione conosceva solo la prima fascia.

Il secondo è più interessante. Il prezzo di listino dice poco su quanto costa davvero un modello economico su un prompt banale, perché ragiona prima di rispondere. Otto prompt banali, misurati con un piccolo script:

| Modello | Sforzo | Token di output | di cui ragionamento | Costo per 1.000 prompt |
| --- | --- | --- | --- | --- |
| `qwen/qwen3.7-flash` | low | 685 | 562 | 0,090 $ |
| `qwen/qwen3.7-flash` | none | 80 | 0 | **0,011 $** |
| `deepseek/deepseek-v4.1-flash-1017` | low | 152 | 88 | 0,068 $ |
| `deepseek/deepseek-v4.1-flash-1017` | none | 92 | 0 | 0,044 $ |
| `openai/gpt-6-luna` | low / none | 39 / 39 | 0 / 0 | 0,022 $ |

Con lo sforzo `low` che il gateway mandava finora, Qwen 3.7 Flash, il modello più economico del mio pool sulla carta, era **il più caro dei cinque** su un «ciao»: 562 token di ragionamento per 80 token di risposta. Il gateway adesso manda `none` quando la complessità è 0. Sonnet 5.5 e Opus 5.5 rifiutano `none` con un errore HTTP 400, quindi tengono `low` come minimo.

### Una correzione su DeepSeek

Il resoconto della PR dice che «il prezzo di DeepSeek è aumentato il giorno dopo». È falso, e l'errore è mio: non l'avevo verificato prima di fare il merge.

Quello che è cambiato tra l'11 e il 12 dicembre è il prezzo *mostrato da OpenRouter* per questo modello: da 0,045 $ / 0,25 $ a 0,15 $ / 0,60 $ per milione di token. Il primo prezzo era quello di un provider terzo. Il secondo è la tariffa di DeepSeek stesso, così come compare sulla sua [pagina dei prezzi](https://api-docs.deepseek.com/quick_start/pricing): 0,15 $ / 0,60 $ nelle ore non di punta, il doppio nelle ore di punta (dalle 01:00 alle 04:00 e dalle 06:00 alle 10:00 UTC, dal lunedì al venerdì). Queste ore di punta esistono da agosto.

Questo non cambia niente nelle tabelle, che usano tutte i prezzi dell'11 dicembre. Ma cambia la lezione: il prezzo di un modello su un aggregatore dipende dal provider che lo serve quel giorno, e **un prezzo adesso può dipendere dall'ora**. Il mio gateway legge il prezzo base all'avvio. Non applica ancora le tariffe orarie.

## I risultati: 25 modelli ospitati accanto a Jev

80 prompt, il nuovo pool, ogni modello con la sua temperatura adattata. Ecco la parte alta della tabella, ordinata per route uguali al riferimento. Le 26 righe, con l'ECE, la latenza e il test sull'ordine delle opzioni, sono in [docs/benchmark.md](https://github.com/mmornati/system-one-router/blob/main/docs/benchmark.md) e sulla [pagina dei risultati](https://blog.mornati.net/system-one-benchmark/).

| Modello | Argomento | Complessità | Rischio | Route = riferimento | Adeguato (rimescolato) | Più economico / più caro del riferimento | Costo stimato dei modelli | $ per 1.000 decisioni |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `liquid/d1.3-ultra`, T = 0,33 | **95%** | **76%** | **82%** | **65%** | 86% (65%) | 11 / 17 | 1,10 $ | 0,022 $ |
| `upstage/solar-decide-flash`, T = 1,25 | 82% | 66% | 60% | 64% | 81% (62%) | 16 / 13 | 1,13 $ | 0,112 $ |
| **Jev 1.14** | 88% | 69% | 65% | 62% | 96% (69%) | 4 / 26 | 1,46 $ | 0,038 $ |
| `pplx-decider-latest`, T = 0,65 | 90% | 74% | 75% | 62% | **99%** (72%) | 1 / 29 | 1,48 $ | 0,012 $ |
| `baseten/mammoth-1`, T = 0,66 | 91% | 68% | 76% | 60% | 94% (69%) | 5 / 27 | 1,41 $ | 0,070 $ |
| `pplx-decider-flash-v1.3:free`, T = 0,72 | 89% | 69% | **82%** | 59% | 89% (68%) | 8 / 25 | 1,17 $ | **0 $** |
| `baseten/joey-1`, T = 0,60 | 90% | 62% | 62% | 57% | 91% (70%) | 7 / 27 | 1,25 $ | 0,007 $ |
| `liquid/d1.2`, T = 0,51 | **95%** | 71% | 74% | 57% | 90% (68%) | 8 / 26 | 1,24 $ | 0,010 $ |
| `microsoft/microsoft-decision-1.1` | 89% | 66% | 74% | 56% | 91% (69%) | 7 / 28 | 1,29 $ | 0,023 $ |
| `openai/gpt-6-luna-decisions`, T = 0,74 | 84% | 61% | 81% | 56% | 84% (64%) | 14 / 21 | 0,95 $ | 0,088 $ |
| `cloudflare/clef-flash`, T = 0,58 | 88% | 64% | 78% | 54% | 94% (71%) | 5 / 32 | 1,39 $ | 0,032 $ |

I controlli, sugli stessi prompt, senza nessun modello decisionale. La route di riferimento costa 1,16 $ ed è adeguata al 100% per definizione.

| Sempre | Adeguato | Costo stimato |
| --- | --- | --- |
| `deepseek-v4.1-flash-1017` | 52% | 0,03 $ |
| `gpt-6-luna` | 65% | 0,06 $ |
| `claude-sonnet-5.5` | 88% | 1,15 $ |
| `claude-opus-5.5` | 100% | 2,29 $ |

Cosa ci leggo:

*   **Jev non è più solo, né primo.** `liquid/d1.3-ultra` è davanti a Jev 1.14 su argomento, complessità, rischio e route uguali al riferimento. Sul secondo insieme di prompt, resta davanti su complessità, rischio e route (67% contro 60%). E una decisione costa circa la metà: i due modelli hanno lo stesso prezzo di listino, 0,042 $ per milione di token di input, ma la bolletta misurata non è la stessa.
*   **Gli serve la sua temperatura.** Così com'è, d1.3-ultra è sicuro solo sul 48% delle sue risposte e scende al 44% di route uguali al riferimento. Con T = 0,33, passa al 65%. È la stessa storia di Kev, Clef-flash e d1-2B negli articoli precedenti: un modello che ha ragione ma è timido.
*   **Sottodimensiona più di Jev.** 11 prompt mandati a un modello troppo economico, contro 4 per Jev. È quello che fa scendere la sua bolletta, ed è anche il suo rischio.
*   **Il gruppo è compatto.** Tutti i modelli ospitati misurati sono a meno di sei punti da Jev sull'argomento (dall'82% al 95%), e 18 su 25 fanno meglio di lui sul rischio. Quello che li separa è la complessità e la calibrazione della confidenza.
*   **`pplx-decider` è la scelta sicura, non la più economica.** 99% di route adeguate, un solo prompt sottodimensionato. Sul secondo insieme, è anche quello che sovradimensiona di più: 3,25 $ per una route di riferimento da 2,00 $.
*   **Il gratuito funziona.** `pplx-decider-flash-v1.3:free` non costa niente per decisione e resta a pochi punti da Jev sui due insiemi. Le route gratuite hanno un limite di frequenza: la variante gratuita non flash ha risposto HTTP 429 su 34 degli 80 prompt.
*   **L'ordine delle opzioni conta poco.** Tra il 94% e il 100% di risposte identiche per la maggior parte. Un po' meno per `solar-decide-flash` (86%), `scaledown/classify-1` (88%), `span-02` e `kev-4b` (90%).

Tre modelli non hanno potuto essere misurati. `google/gemini-decision-1` ha risposto HTTP 404: la policy sui dati del mio account non autorizza nessuno dei suoi endpoint. `morph/reflex` ha risposto 424, e `togethercomputer/tev1-4b-experimental` non era servito.

## Cosa pubblica ogni fornitore, accanto a quello che ho misurato

Volevo sapere cosa dice ogni fornitore del proprio modello, e se il mio piccolo benchmark racconta la stessa cosa. I numeri «del fornitore» qui sotto sono dichiarati dai loro autori, sui loro insiemi di test. Li cito, non li ho riprodotti.

### Liquid AI: d1.3-ultra e d1.2

Liquid non pubblica né la dimensione, né il modello di base, né i pesi di d1.3-ultra, e non ho trovato un annuncio specifico per questa versione. Per d1.2, [il suo articolo del 16 novembre](https://www.liquid.ai/blog/d1-2) dà un errore di calibrazione misurato su 13 benchmark e 22.505 domande: 0,8 punti per d1.2-ultra, 1,2 per d1.2, 2,7 per Jev 1.14, 3,7 per il Decider v1.3 di Perplexity, 7,2 per GPT-6 Luna.

Sul fronte indipendente, [Artificial Analysis](https://artificialanalysis.ai/decision-models/d1-3-ultra) gli dà 76 sul suo Decision Index, terzo su 30 modelli, a 191 ms per task. E [ClaimBench](https://www.vals.ai/benchmarks/claimbench) di Vals AI (verifica di affermazioni su report finanziari) lo mette secondo su 33, al 99,85%.

Sul mio benchmark: primo. Le tre fonti sono d'accordo.

La famiglia aperta, che ho testato [nell'articolo precedente](https://blog.mornati.net/it/d1-olala-e-kev-4b-a-4-bit-un-modello-di-chat-puo-essere-un-system-one/), resta sotto LFM Open License, che limita l'uso commerciale alle organizzazioni sotto i 10 milioni di dollari di fatturato annuo.

### Perplexity: Decider v1.3 e Flash

[L'articolo di Perplexity](https://www.perplexity.ai/hub/blog/perplexity-decider) è il più dettagliato del gruppo. Decider v1.3 è costruito su Qwen3.8-27B, e Flash è distillato a partire da lui su Qwen3.5-4B. Perplexity dichiara il 91,6% di accuratezza media su 63 task di classificazione, 6,54 punti sopra i propri classificatori di produzione. E un numero che mi interessa per il routing: riordinando e rinominando le opzioni, Decider v1.3 cambia risposta sullo 0,27% delle domande, contro il 2,69-4,84% di Jev 1.14.

Sul mio benchmark, il test sull'ordine delle opzioni non mostra questa distanza: 94% di argomenti identici per `pplx-decider-latest`, 96% per Jev. Il mio test è più piccolo (80 prompt, una sola trasformazione), quindi non posso né confermare né smentire.

L'articolo dice che i due modelli sono disponibili su Hugging Face sotto licenza Apache. La [scheda del modello](https://huggingface.co/perplexity-ai/pplx-decider-flash-v1.3) mostra in effetti `apache-2.0`, ma precisa che il repository è privato e richiede un token con accesso. Non ho provato a scaricarlo.

### Upstage: Solar Decide Flash

È la sorpresa della mia tabella: secondo sulle route uguali al riferimento. Ed è il modello su cui le fonti divergono di più. Upstage non pubblica nessun benchmark. Su ClaimBench, è 32° su 33, all'82,45%.

La spiegazione è nelle colonne accanto. Anche sul mio benchmark è uno dei meno precisi: 82% sull'argomento, 60% sul rischio. Arriva secondo sulle route perché sceglie economico: 16 prompt sottodimensionati, il valore più alto della tabella, e solo l'81% di route adeguate. «Route = riferimento» conta i modelli esatti, e un router che punta in basso ci azzecca spesso sui prompt facili. È esattamente per questo che adesso esiste la colonna «adeguato».

### Microsoft, OpenAI, Google

**Microsoft-Decision-1.1** dichiara un punteggio di 68 sull'indice di Artificial Analysis, cosa che l'indice conferma. La sua documentazione avverte che i punteggi si muovono con la formulazione e l'ordine delle opzioni. Sui miei prompt, è uno dei cinque modelli al 100% di argomenti identici quando l'ordine è invertito.

**OpenAI** serve GPT-6 Luna attraverso un'API Decisions e non pubblica nessun numero di qualità o di calibrazione. Artificial Analysis gli dà 60. Sul mio benchmark: 84% sull'argomento, 61% sulla complessità, ma 81% sul rischio, tra i migliori.

**Google** dichiara per Gemini Decision 1 una latenza da 150 a 250 ms da un capo all'altro, 0,10 $ per milione di token di input, e l'errore di calibrazione più basso sulla propria suite. Non ho potuto misurarlo.

### Baseten, Cloudflare, Nace, HeyGen

**Baseten** ha cinque modelli, tutti a pesi aperti, su basi Qwen e Gemma 4. La [scheda di bison-1](https://huggingface.co/baselabs/bison-1) dichiara 76 sull'indice di Artificial Analysis e lo presenta come il modello meglio calibrato di quell'indice (punteggio di Brier di 0,14). Sul mio benchmark, i cinque sono tra il 50% e il 60% di route uguali al riferimento. Il più piccolo, `joey-1` (2B), fa il 90% sull'argomento per 0,007 $ ogni 1.000 decisioni.

**Cloudflare** non pubblica nessun numero di calibrazione per la famiglia Clef. Eppure è `clef-flash` ad avere **la migliore calibrazione della mia tabella** (ECE di 0,030 con la sua temperatura). A ottobre l'avevo [fatto girare in locale](https://blog.mornati.net/it/clef-flash-contro-jev-il-modello-decisionale-di-cloudflare-su-un-macbook/) a 4 secondi per decisione. Ospitato: 355 ms.

**Nace.AI** pubblica un [report tecnico](https://arxiv.org/abs/2611.07854) che dichiara un'ECE dell'1,40% per Drex Max. Sul mio benchmark, è uno dei tre modelli al 99% di route adeguate, ma anche uno dei più lenti (882 ms).

**HeyGen** dichiara [la migliore ECE di cinque modelli](https://www.heygen.com/research/heygen-decision-1) per la sua versione Turbo (0,0155). Sul mio benchmark, 0,038: buono, non il migliore.

Forse avete notato una cosa. Liquid, Google, Baseten, Nace e HeyGen dichiarano ciascuno la migliore calibrazione, ciascuno sulla propria suite di test. Non possono avere tutti ragione nello stesso momento. È la migliore ragione che conosco per tenersi un benchmark proprio.

## La classifica neutrale esiste, e racconta la stessa storia

Adesso c'è una classifica indipendente: il [Decision Index di Artificial Analysis](https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index). Combina sei valutazioni, di cui una di simmetria (la risposta deve restare la stessa quando la domanda viene riformulata), e il suo punteggio è l'accuratezza meno il punteggio di Brier: un modello deve avere ragione *e* sapere quando ce l'ha.

Nella sua prima versione, il 13 ottobre, Jev 1.13 era in testa su 11 modelli. Oggi l'indice copre 30 modelli e la parte alta della classifica mostrata è:

| Modello | Punteggio |
| --- | --- |
| GLiDE v1.3 (Fastino) | 79 |
| SubQ Snap 1.3 (Subquadratic) | 77 |
| d1.3-ultra (Liquid AI) | 76 |
| Bison 31B (Baseten) | 76 |
| Decider v1.3 (Perplexity) | 70 |
| Microsoft-Decision-1.1 | 68 |
| Jev 1.14, Gemini Decision 1 | 66 |
| GPT-6 Luna (Decisions) | 60 |

Il metodo dell'indice è cambiato tra le due date, quindi i punteggi di ottobre e di dicembre non si confrontano. La classifica sì: Jev è passato da primo alla seconda metà della tabella.

Il mio benchmark non misura la stessa cosa. L'indice fa domande generali, il mio fa quattro domande di routing su prompt da sviluppatore, in più lingue. Eppure i due dicono la stessa cosa sull'ordine: d1.3-ultra davanti, Decider e Microsoft sopra Jev, GPT-6 Luna dietro. Quando un benchmark da 80 prompt fatto in casa e un indice professionale sono d'accordo, mi fido un po' di più di entrambi.

Un punto da tenere a mente: secondo Artificial Analysis, gli LLM generalisti fanno ancora meglio dei modelli decisionali su queste domande, ma a un costo per task da dieci a cento volte più alto. I modelli decisionali non vincono sull'intelligenza. Vincono sul prezzo e sul tempo.

## E su un portatile?

Il terzo filone, più breve: quello che gira in locale, sullo stesso M4 da 16 GB.

| | Argomento | Complessità | Rischio | ECE | Route = riferimento | Latenza p50 |
| --- | --- | --- | --- | --- | --- | --- |
| d1-Omni-2B, T = 0,65 (MPS) | **84%** | **68%** | 56% | **0,064** | **49%** | 488 ms |
| Strands Decider 2B v21 (MPS) | 81% | 51% | **66%** | 0,075 | 41% | 1.665 ms |
| GLiNER2.5-Decide inglese, T = 0,36 (CPU) | 75% | 45% | 25% | 0,107 | 22% | 450 ms |
| GLiNER2.5-multi-Decide, 287M (CPU) | 55% | 36% | 25% | 0,245 | 15% | **185 ms** |

*   **d1-Omni-2B** è il miglior modello locale di questo giro sulla complessità (68%, Jev: 69%), proprio dove quasi tutti i modelli aperti falliscono.
*   **Strands Decider 2B**, di AWS, è l'unico modello locale calibrato così com'è, ed è sotto Apache-2.0. Ma quattro domande richiedono 1,7 secondi sul mio M4, lontano dai 153 ms che la sua scheda dichiara su un M3 Pro con MLX.
*   **GLiNER2.5-Decide** è un classificatore di argomento, non un router. Dà al rischio il livello 1 su tutti gli 80 prompt. È piccolo, sotto Apache-2.0, e ha un percorso di fine-tuning documentato: è una base da addestrare, non un modello da usare così com'è.
*   **Laya 0.6.0 e VegaML 0.20.8**: le stesse risposte di ottobre e di novembre. Le teste «model-routing» distribuite con Laya 0.6 non si trasferiscono alle mie domande: rispondono «frontier» su 69 prompt su 80.

La distanza tra il locale e l'ospitato si è allargata. A novembre, il miglior modello locale era a una decina di punti da Jev. A dicembre, il miglior modello ospitato è passato *davanti* a Jev, e il locale non ha tenuto il passo.

## Allora, fa risparmiare soldi?

È la parte che avrei preferito non trovare, ed è la più utile.

![Costo stimato dei modelli e quota di route adeguate, per i modelli decisionali e i controlli «sempre X»](https://blog.mornati.net/it/48-modelli-di-decisione-in-tre-mesi-jev-non-e-piu-solo-ne-primo/cost.png "Ogni punto è un modo di instradare gli 80 prompt. In alto a sinistra è meglio: adeguato ed economico.")

Guardate il controllo «sempre Sonnet 5.5»: adeguato sull'88% dei prompt per 1,15 $. Jev fa routing per 1,46 $, con il 96% di route adeguate. Sul secondo insieme, stessa cosa: 2,01 $ per il controllo, 2,71 $ per Jev.

In altre parole: contro un modello intermedio fisso, **il mio router non compra una bolletta più bassa. Compra qualità sui prompt difficili**, quelli che hanno bisogno di Opus, e la paga sovradimensionando una parte dei prompt facili. Il confronto con «sempre Opus» (2,29 $) che mettevo in evidenza da settembre è vero, ma è il più lusinghiero.

Due cose sfumano questa constatazione.

Primo, le decisioni portano un'informazione vera. Ogni modello ospitato fa da 15 a 27 punti meglio del proprio controllo «rimescolato». Se il routing fosse solo un effetto del pool, come negli audit citati sopra, le due colonne sarebbero vicine. Non lo sono.

Secondo, la bolletta scende quando il modello decisionale sovradimensiona meno. È quello che fa d1.3-ultra: 1,10 $ e 2,10 $ sui due insiemi, sotto il controllo Sonnet sul primo, con l'86% e l'88% di route adeguate. Il prezzo da pagare sono i suoi 11 prompt sottodimensionati.

Non cambio ancora il modello predefinito del progetto. Un test su 80 prompt e uno su 138 con etichette non rilette non bastano per questo. Ma Jev non è più la scelta ovvia che era.

## I limiti

*   80 e 138 prompt, **un solo test** per modello.
*   Le temperature sono adattate sugli 80 prompt stessi. Solo il secondo insieme è fuori campione.
*   Le etichette del secondo insieme sono una prima stesura, senza rilettura da parte di una seconda persona.
*   L'offset di rischio (`risk_offset: -0.3`) è stato regolato per Jev ed è applicato a tutti.
*   La latenza è misurata da un solo posto, in una sola serata.
*   Quattro righe della tabella completa sono state rilanciate il 12 dicembre, dopo che l'account è rimasto senza crediti, con i prezzi dell'11 per restare su un solo listino.
*   I numeri dei fornitori citati qui vengono dalle loro pagine, lette il 12 dicembre. Quelli di Artificial Analysis sono pubblicati solo come grafici.

## Lezioni imparate

1.  **Un righello fisso vale più di un righello preciso.** I miei 80 prompt non sono un grande benchmark. Ma non si sono mossi da settembre, ed è questo che permette di vedere Jev passare da solo a terzo.
2.  **Aggiungete i controlli prima di farvi i complimenti.** «Sempre il modello medio» e «rimescolato» richiedono un'ora per essere scritti e cambiano la lettura di tutti gli altri numeri.
3.  **Il routing è reale, il risparmio è più piccolo di quanto annunciato.** Le decisioni battono nettamente il caso. Contro un modello intermedio fisso, comprano qualità, non dollari.
4.  **Tutti sono i meglio calibrati, sul proprio test.** Cinque fornitori, cinque primi posti. Misurate sui vostri prompt.
5.  **Il prezzo di listino mente due volte.** Una volta con il ragionamento nascosto (Qwen a `low`), una volta con il provider e l'ora (DeepSeek).
6.  **Il mercato dei modelli piccoli avanza veloce quanto quello dei grandi.** Da 8 a 48 voci in dieci settimane, con Google, OpenAI e Microsoft dentro. Se ne parla meno perché questi modelli non fanno paura a nessuno.
7.  **Rileggete il contratto, e rileggetelo ancora.** La clausola che vietava di pubblicare benchmark di Jev è esistita, poi è sparita. Quella sulla distillazione c'è ancora.
8.  **Verificate quello che l'agente ha scritto prima di fare il merge.** La frase su DeepSeek nella PR era falsa, e l'avevo lasciata passare.

Il codice e le tabelle complete sono in [mmornati/system-one-router#16](https://github.com/mmornati/system-one-router/pull/16) e in [docs/benchmark.md](https://github.com/mmornati/system-one-router/blob/main/docs/benchmark.md). Se avete fatto girare uno di questi modelli sui vostri prompt, o se leggete in un altro modo il controllo «sempre Sonnet», mi piacerebbe molto leggerlo nei commenti.

## Come è stato fatto

Una sessione di Claude Code sul repository di system-one-router, in una serata e una notte. Le ho chiesto una ricerca di mercato e un piano: cinque agenti hanno cercato in parallelo (nuovi modelli, nuove versioni dei modelli già testati, pool di modelli, router e dataset), ed è tornato un report con un piano in tre priorità. Ho risposto «lancia tutto in ordine», poi, strada facendo, «alla fine, pulisci per bene la macchina». La sessione ha aggiunto i controlli e le fasce di prezzo, lanciato i 25 modelli ospitati e i modelli locali, scritto la documentazione e aperto la PR.

Per questo articolo, una seconda sessione ha letto il report, la PR e le tabelle, cercato quello che ogni fornitore pubblica, poi riletto alla fonte i punti delicati: il contratto di TypeSafe, la pagina dei prezzi di DeepSeek, l'API di OpenRouter, i due articoli arXiv e le classifiche citate. È lei che ha trovato l'errore su DeepSeek e la storia della clausola sui benchmark. La mia parte: la domanda di partenza, «lancia tutto», e «verifica nel dettaglio, soprattutto per Jev».
