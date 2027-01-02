---
title: "Dietro le quinte: la sezione admin di Cyber Code Academy"
url: https://blog.mornati.net/it/dietro-le-quinte-la-sezione-admin-di-cyber-code-academy/
author: Marco Mornati
date: 2025-12-31
language: it
description: "Gli strumenti di amministrazione di Cyber Code Academy: creazione delle sfide, validazione semantica, traduzioni, generazione con l'IA e monitoraggio dell'esecuzione."
tags: ["ai","code","python","developer","learning"]
translations:
  en: https://blog.mornati.net/behind-the-scenes-the-admin-section-of-cyber-code-academy.md
  fr: https://blog.mornati.net/fr/behind-the-scenes-the-admin-section-of-cyber-code-academy.md
---

# Dietro le quinte: la sezione admin di Cyber Code Academy

## Introduzione

Cyber Code Academy è una piattaforma moderna e giocosa per imparare Python con sfide interattive, gare in tempo reale ed esercizi generati dall'IA. Mentre gli studenti pensano a risolvere le sfide, gli amministratori hanno bisogno di strumenti solidi per creare, gestire e tenere d'occhio i contenuti e l'infrastruttura.

In questo articolo esploriamo la sezione admin, una serie completa di strumenti che semplifica tutto, dalla creazione delle sfide al monitoraggio dell'infrastruttura. Vedremo come usiamo lo storage JSON, la validazione semantica, la generazione con l'IA, i servizi di traduzione e l'esecuzione in Docker per avere una piattaforma scalabile e facile da mantenere.

> **Aggiornamento, dicembre 2026:** Cyber Code Academy non è più online. Un anno dopo, [un modello più forte ha rivisto tutta l'app](https://blog.mornati.net/it/un-anno-dopo-un-modello-piu-forte-rivede-la-mia-app-vibe-coded/), e ha scoperto che alcuni endpoint admin non avevano nessun controllo degli accessi.

![Dashboard admin: 160 sfide, e scorciatoie per creare o gestire le sfide, i percorsi e il generatore IA](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859953/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/00-55251afa-b32c-4157-afe8-1088f4139e75.png.png)

*La dashboard admin offre una vista centrale di tutte le operazioni della piattaforma*

---

## Gestione delle sfide: test flessibili e validazione semantica

### I test salvati in JSON

Una delle scelte di progetto principali di Cyber Code Academy è stata salvare i test delle sfide in JSON, nelle colonne JSONB di PostgreSQL. Questo approccio ha diversi vantaggi:

* **Flessibilità**: i test possono avere strutture diverse (basati su assert, sull'output o su una validazione personalizzata)
* **Interrogazioni**: gli operatori JSONB di PostgreSQL permettono di cercare e filtrare le sfide in base alle proprietà dei test
* **Versioni**: è facile seguire le modifiche ai test nel tempo
* **Nessuna migrazione dello schema**: aggiungere nuovi tipi di test non richiede migrazioni del database

Ogni sfida salva i suoi test in un array JSONB come questo:

```json
{
  "tests": [
    {
      "name": "test_basic",
      "code": "assert solve([1, 2, 3]) == 6",
      "hidden": false
    },
    {
      "name": "test_edge_case",
      "code": "assert solve([]) == 0",
      "hidden": true
    }
  ]
}
```

Il modello del database usa il tipo `JSONB` di SQLAlchemy per questa struttura flessibile:

```python
tests = Column(JSONB, nullable=False)  # Array of test objects
```

![Editor delle sfide con un modulo per ogni test al posto del JSON grezzo](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859954/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/01-1b0a3203-af0e-4d74-b9bc-b69b663cf888.png.png)

*L'editor delle sfide mostra un'interfaccia sopra la struttura JSON dei test, così è facile capirli e modificarli*

### Validazione semantica: oltre il risultato dei test

I test unitari verificano che il codice produca l'output giusto, ma non garantiscono che gli studenti imparino i concetti voluti. Uno studente può risolvere una sfida con un trucco o con un approccio imprevisto, che supera tutti i test ma manca l'obiettivo didattico.

Qui entra in gioco la **validazione semantica**. Abbiamo realizzato un sistema a due livelli:

#### Validazione con l'AST (veloce e deterministica)

Per le sfide che richiedono strutture di codice precise, usiamo il modulo **Abstract Syntax Tree (AST)** di Python per una validazione veloce e deterministica. Il validatore AST può controllare:

* Le definizioni di funzione richieste
* Gli import o le funzioni vietati
* Le strutture di controllo richieste (cicli, condizioni)
* I vincoli sulla complessità del codice
* I requisiti su algoritmi specifici

Il validatore trasforma il codice in un AST e usa un visitor per controllare i vincoli:

```python
class ASTValidator:
    def validate(self, code: str, constraints: Dict[str, Any]) -> ValidationResult:
        tree = ast.parse(code)
        visitor = ASTConstraintVisitor(constraints)
        visitor.visit(tree)
        return ValidationResult(
            passed=len(visitor.errors) == 0,
            errors=visitor.errors,
            warnings=visitor.warnings
        )
```

Questo approccio è:

* **Veloce**: nessuna chiamata API, solo parsing in Python
* **Deterministico**: lo stesso codice dà sempre lo stesso risultato
* **Preciso**: riconosce schemi di codice specifici con grande accuratezza

![Impostazioni della validazione semantica di una sfida](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859955/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/02-2d1ca894-fd25-42de-8e63-26407cbfadf6.png.png)

*Gli admin possono configurare i vincoli della validazione semantica per ogni sfida*

Per gli admin c'è un prompt predefinito che aiuta a scrivere un buon validatore AST in JSON!

#### Validazione con un LLM (flessibile e consapevole del contesto)

Quando l'obiettivo didattico ha più sfumature, usiamo dei Large Language Model (LLM) per verificare che il codice segua le istruzioni della sfida. Il validatore LLM:

* Capisce l'obiettivo didattico della sfida
* Controlla che l'approccio corrisponda al percorso previsto
* Dà un parere sullo stile del codice e sulle buone pratiche
* Scopre i trucchi che superano i test ma mancano il punto

Il validatore invia l'obiettivo della sfida, il codice della soluzione e il codice dell'utente a un modello di IA:

```python
class LLMValidator:
    async def validate(self, code: str, challenge: Challenge, db: AsyncSession):
        system_prompt = """You are a code validator for a Python learning platform.
        Check if the user's code follows the challenge instructions exactly."""
        
        user_prompt = f"""Challenge Objective: {challenge.description['objective']}
        Expected Approach: {challenge.solution_code}
        User Code: {code}
        
        Analyze if the user's code follows the challenge instructions."""
        
        # Call LLM with automatic usage tracking
        response = await self._call_llm_with_tracking(...)
        return self._parse_response(response)
```

#### La catena di riserva tra LLM: affidabilità grazie alla ridondanza

Per garantire la disponibilità e gestire i limiti di frequenza, abbiamo creato una catena di riserva tra tre fornitori:

1. **Groq** (principale): inferenza veloce con modelli come `llama-3.3-70b-versatile`
2. **Google Gemini** (riserva): `gemini-2.5-flash` per prestazioni affidabili
3. **OpenAI** (ultima risorsa): `gpt-4-turbo-preview` per la massima qualità

Il sistema cambia fornitore da solo quando:

* Si raggiunge il limite di frequenza (HTTP 429)
* L'API restituisce un errore
* Scade il tempo di attesa

```python
class AIModelManager:
    def handle_error(self, error: Exception, current_model: str):
        if is_rate_limit_error(error):
            self.current_index += 1
            next_model = self.get_next_model()
            return True, next_model, retry_after_seconds
        # ... handle other errors
```

Così la validazione semantica resta disponibile anche quando un singolo fornitore ha problemi.

---

## Il sistema di traduzione: sfide accessibili a tutti

Creare buoni contenuti didattici richiede tempo. Tradurli in più lingue può essere lento e costosissimo. Per questo abbiamo integrato **LibreTranslate**, un servizio di traduzione open source, che traduce le sfide in automatico.

### Più lingue con JSONB

Come per i test, usiamo delle colonne JSONB per salvare le traduzioni:

```python
title_i18n = Column(JSONB, nullable=True)  # {"en": "...", "fr": "..."}
description_i18n = Column(JSONB, nullable=True)  # Nested structure
hints_i18n = Column(JSONB, nullable=True)  # Array of translated hints
```

Questa struttura ci permette di:

* Salvare più lingue in una sola riga
* Fare ricerche efficienti per lingua
* Aggiungere nuove lingue senza cambiare lo schema
* Conservare la storia delle traduzioni

### Il flusso della traduzione automatica

Per gli admin il percorso è semplice:

1. **Creare la sfida in inglese**: si scrive tutto il contenuto in inglese
2. **Tradurre in automatico**: un clic per tradurre nella lingua scelta (per esempio il francese)
3. **Rileggere e correggere**: si controlla la traduzione e si fanno gli aggiustamenti a mano
4. **Pubblicare**: la sfida è disponibile in entrambe le lingue

Il servizio di traduzione usa una cache Redis per evitare chiamate API ripetute:

```python
class TranslationService:
    async def translate(self, text: str, target_lang: str, source_lang: str):
        # Check Redis cache first
        cache_key = f"translation:{source_lang}:{target_lang}:{hash(text)}"
        cached = await self.redis.get(cache_key)
        if cached:
            return cached.decode('utf-8')
        
        # Call LibreTranslate API
        translated = await self._call_libretranslate(text, source_lang, target_lang)
        
        # Cache the result
        await self.redis.setex(cache_key, ttl, translated)
        return translated
```

Questa cache:

* Riduce i costi delle API
* Migliora i tempi di risposta
* Gestisce le traduzioni ripetute (per esempio le frasi comuni)

![Editor delle traduzioni con il testo originale e la traduzione affiancati](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859955/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/03-fb803d64-928f-47a8-b5ba-c2dc9fd74050.png.png)

*L'editor delle traduzioni mostra il contenuto originale e quello tradotto affiancati*

### Quando la traduzione non risponde

Il sistema è pensato per continuare a funzionare anche in condizioni ridotte:

* Se LibreTranslate non è disponibile, gli admin possono sempre tradurre a mano
* Le traduzioni in cache restano disponibili anche se l'API è ferma
* Il sistema registra gli avvisi ma non blocca la creazione delle sfide

---

## Il generatore di sfide con l'IA: dall'idea alla sfida completa

Creare buone sfide di programmazione è un'arte. Servono:

* Enunciati chiari
* Livelli di difficoltà adeguati
* Test completi
* Storie coinvolgenti (nel nostro caso, a tema cyberpunk)
* Soluzioni verificate

Per crearne di più abbiamo costruito un **generatore di sfide con l'IA**, che parte da indicazioni semplici e produce sfide complete.

### Come funziona

Il generatore chiede poche cose:

* **Categoria**: per esempio "cicli", "funzioni", "liste"
* **Difficoltà**: "initiate", "hacker", "elite" o "legend"
* **Concetto**: il concetto didattico da insegnare
* **Contesto**: un tema narrativo cyberpunk
* **Vincoli**: eventuali requisiti particolari

A partire da questo genera:

* Una descrizione completa della sfida, con la sua storia
* Il codice di partenza per gli studenti
* Il codice della soluzione, con i commenti
* Una serie completa di test (visibili e nascosti)
* Dei suggerimenti per chi è in difficoltà

### Il processo di generazione

1. **Prompt engineering**: prompt scritti con cura chiedono all'IA di:
    * Seguire il tema cyberpunk
    * Creare una difficoltà progressiva
    * Includere test completi
    * Restituire un JSON valido, conforme al nostro schema

2. **Validazione dello schema**: il JSON generato viene confrontato con un JSON Schema per garantire che:
    * Tutti i campi obbligatori siano presenti
    * I tipi di dati siano corretti
    * La struttura corrisponda al nostro modello di sfida

3. **Prova della soluzione**: il codice della soluzione viene eseguito con i test generati per verificare che:
    * Tutti i test passino
    * La soluzione sia corretta
    * Non ci siano errori di sintassi

4. **Ciclo di correzione**: se i test falliscono, il sistema:
    * Rimanda l'errore all'IA
    * Chiede una correzione
    * Ripete la verifica finché i test passano (al massimo 3 tentativi)

```python
async def generate_challenge(self, category, difficulty, concept, context):
    for attempt in range(max_retries):
        # Call AI with model fallback
        response = await self._call_llm(messages, model=current_model)
        challenge_json = self._extract_json(response)
        
        # Validate schema
        self._validate_schema(challenge_json)
        
        # Test solution
        test_result = await self._test_solution(challenge_json)
        if not test_result["passed"]:
            # Request correction
            messages.append({"role": "user", "content": refinement_prompt})
            continue
        
        return challenge_json
```

![Modulo del generatore di sfide con l'IA](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859956/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/04-e17f3549-d532-4602-916c-6886367f7f56.png.png)

*Gli admin possono generare sfide complete con poche informazioni*

### Un modello di riserva per l'affidabilità

Il generatore usa la stessa catena di riserva della validazione semantica:

* Prova prima con Groq (veloce ed economico)
* Passa a Gemini se si raggiunge il limite di frequenza
* Usa OpenAI come ultima risorsa, per la massima qualità

Così la generazione resta disponibile anche quando un fornitore è fuori servizio.

---

## Monitorare l'uso dell'IA: capire costi e prestazioni

Quando si usano più fornitori di IA, ognuno con i suoi prezzi, capire consumi e costi diventa fondamentale. Abbiamo costruito un sistema che registra ogni chiamata alle API di IA.

### Che cosa registriamo

Per ogni chiamata salviamo:

* **Fornitore e modello**: quale servizio e quale modello sono stati usati
* **Tipo di chiamata**: generazione, correzione o validazione
* **Stato**: successo, errore o limite di frequenza
* **Prestazioni**: tempo di risposta in millisecondi
* **Token**: in input, in output e totali
* **Stima del costo**: in base ai prezzi del fornitore
* **Limiti di frequenza**: header retry-after e stato del limite
* **Metadati**: header di risposta completi, dettagli degli errori e contesto

Questi dati finiscono nella tabella `ai_call_logs`:

```python
class AICallLog(Base):
    provider = Column(String(50), nullable=False, index=True)
    model = Column(String(100), nullable=False, index=True)
    call_type = Column(String(50), nullable=False)
    status = Column(String(20), nullable=False, index=True)
    response_time_ms = Column(Integer, nullable=True)
    input_tokens = Column(Integer, nullable=True)
    output_tokens = Column(Integer, nullable=True)
    total_tokens = Column(Integer, nullable=True)
    cost_estimate = Column(Numeric(10, 6), nullable=True)
    # ... more fields
```

### La dashboard dei consumi

La dashboard admin offre analisi complete:

* **Uso totale**: chiamate, token e costi nel tempo
* **Ripartizione per fornitore**: quali fornitori si usano di più
* **Prestazioni per modello**: percentuali di successo e tempi di risposta
* **Analisi dei costi**: andamento della spesa e proiezioni
* **Errori**: limiti di frequenza, fallimenti e nuovi tentativi

![Pagina sull'uso dell'IA: numero di chiamate, percentuale di successo, token, tempo medio e costo, per modello e per chiamata](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859957/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/05-10dc07bb-a5a7-4fde-88e8-5952dc5869c7.png.png)

*La dashboard sull'uso dell'IA mostra statistiche complete su chiamate, costi e prestazioni*

### Tracciamento automatico

Ogni chiamata all'IA viene tracciata in automatico, senza strumentazione manuale:

```python
async def _call_llm_with_tracking(self, provider, model, prompts, db):
    # Create call log entry
    call_log = AICallLog(
        provider=provider_name,
        model=model_name,
        status=CallStatus.PENDING.value
    )
    db.add(call_log)
    await db.flush()
    
    try:
        # Make API call
        response = await provider.generate_text(...)
        
        # Update with success data
        call_log.status = CallStatus.SUCCESS.value
        call_log.input_tokens = response.usage.input_tokens
        call_log.output_tokens = response.usage.output_tokens
        call_log.cost_estimate = calculate_cost(...)
    except Exception as e:
        # Update with error data
        call_log.status = CallStatus.ERROR.value
        call_log.error_message = str(e)
    
    return response
```

Così nessuna chiamata va persa, e possiamo analizzare con precisione costi e prestazioni.

---

## Monitorare l'esecutore: eseguire il codice in modo affidabile

L'esecuzione del codice è il cuore di una piattaforma di programmazione. Gli studenti inviano il codice, e il sistema deve eseguirlo in modo sicuro e affidabile. Usiamo container Docker per l'isolamento, e un monitoraggio completo per essere certi che tutto funzioni.

### Esecuzione sicura con Docker

Ogni invio gira in un container Docker isolato con:

* **Limiti di risorse**: vincoli su CPU e memoria
* **Isolamento di rete**: nessun accesso alla rete esterna
* **Tempo massimo**: il codice troppo lungo viene interrotto
* **Ambiente pulito**: un container nuovo per ogni esecuzione

Il servizio di esecuzione gestisce un pool di container, per servire più invii in contemporanea.

### Stato di salute

La sezione admin mostra in tempo reale lo stato dell'infrastruttura di esecuzione:

* **Connessione a Docker**: il daemon Docker è raggiungibile?
* **Stato dell'immagine**: l'immagine dell'esecutore è presente e aggiornata?
* **Metriche del pool**: dimensione attuale, esecuzioni attive, posti liberi
* **Utilizzo**: percentuale della capacità in uso

![Pagina di monitoraggio dell'esecutore: pool di container, stato di salute, statistiche degli ultimi sette giorni e cronologia](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859958/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/06-f2d39127-ae43-49ed-9df0-31a72e5fbd06.png.png)

*Lo stato del pool di esecutori in tempo reale*

### Statistiche di esecuzione

Oltre allo stato di salute, il sistema segue:

* **Esecuzioni totali**: quante volte è stato eseguito del codice nel tempo
* **Percentuale di successo**: quante esecuzioni riescono
* **Tempo medio di esecuzione**: per misurare le prestazioni
* **Statistiche per utente**: come ogni utente esegue il codice
* **Statistiche per sfida**: quali sfide ricevono più invii

### Capire perché un test fallisce

Quando i test generati dall'IA falliscono o gli studenti segnalano un problema, gli admin devono fare debug. Il monitoraggio dell'esecutore offre:

* **Cronologia delle esecuzioni**: tutte le esecuzioni, con filtri (utente, sfida, periodo)
* **Log delle esecuzioni fallite**: stdout e stderr completi
* **Risultati dei test**: output dettagliato, con i test superati e quelli falliti

È utile soprattutto per le sfide generate dall'IA. Anche dopo una revisione manuale, qualche caso limite può sfuggire. I log aiutano a trovare:

* Test troppo severi
* Casi limite non coperti dai test
* Problemi di prestazioni nell'esecuzione dei test
* Errori di sintassi nel codice dei test generati

![Log di un'esecuzione fallita: la funzione find_max non è definita, quindi entrambi i test falliscono](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859959/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/07-0afab2a8-3170-4ef2-9c1f-aa7c0b460ffa.png.png)

*Gli admin possono leggere i log dettagliati delle esecuzioni fallite per correggere i test*

### Esempio: correggere un test generato dall'IA

Immaginiamo che una sfida generata dall'IA abbia un test che fallisce in modo inatteso:

1. L'admin apre la sfida nel pannello admin
2. Controlla la cronologia delle esecuzioni di quella sfida
3. Trova un'esecuzione fallita
4. Apre i log
5. Vede l'errore del test: `AssertionError: Expected [1, 2, 3] but got [1, 2, 3]`
6. Capisce che il test confronta le liste con `==`, che funziona, ma il messaggio d'errore fa pensare a un altro problema
7. Rilegge il codice del test e corregge l'assert
8. Riprova la sfida

Così è facile trovare e correggere i problemi nei contenuti generati dall'IA, e la qualità resta alta anche quando le sfide sono create in automatico.

---

## Conclusione

La sezione admin di Cyber Code Academy mostra come degli strumenti ben pensati possano semplificare la gestione di una piattaforma complessa. Grazie a:

* **Lo storage JSONB**, per strutture di dati flessibili e interrogabili
* **La validazione semantica** (AST + LLM), per garantire la qualità didattica
* **La riserva tra più fornitori di IA**, per l'affidabilità
* **La traduzione automatica**, per offrire i contenuti in più lingue
* **La generazione con l'IA**, per creare molte sfide
* **Log completi**, per capire costi e prestazioni
* **Il monitoraggio dell'esecutore**, per un'esecuzione affidabile del codice

abbiamo creato una piattaforma che può passare da poche sfide a migliaia, da una lingua a molte, e dalla creazione manuale a quella assistita dall'IA, senza perdere in qualità e affidabilità.

Gli strumenti di amministrazione non rendono solo la vita più facile agli admin: permettono alla piattaforma di crescere ed evolvere. Più aggiungiamo sfide, lingue e IA, più questi strumenti ci aiutano a gestire la complessità senza sacrificare la qualità.
