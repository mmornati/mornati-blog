---
title: "Penetration test su misura in vibe coding: quando l'IA diventa il vostro partner di sicurezza"
url: https://blog.mornati.net/it/penetration-test-su-misura-in-vibe-coding-quando-lia-diventa-il-vostro-partner-di-sicurezza/
author: Marco Mornati
date: 2026-01-10
language: it
description: "Come l'IA può aiutarvi a scrivere penetration test su misura, pensati per i rischi specifici della vostra applicazione."
tags: ["ai","security","developer","pentesting","vibecoding"]
translations:
  en: https://blog.mornati.net/vibe-coding-custom-penetration-tests-when-ai-becomes-your-security-partner.md
  fr: https://blog.mornati.net/fr/vibe-coding-custom-penetration-tests-when-ai-becomes-your-security-partner.md
---

# Penetration test su misura in vibe coding: quando l'IA diventa il vostro partner di sicurezza

Quando ho iniziato a costruire [Cyber Code Academy](https://blog.mornati.net/it/creare-cyber-code-academy-un-esperimento-di-pure-vibe-coding/), una piattaforma di sfide in cui gli utenti inviano codice Python che viene eseguito sul mio server, sapevo di giocare con il fuoco. Lasciare che degli sconosciuti eseguano codice sulla vostra infrastruttura è in pratica un invito al disastro. Il fatto è che non sono un esperto di sicurezza. Sono solo uno sviluppatore che voleva costruire qualcosa di bello per suo figlio.

Così ho fatto quello che farebbe qualsiasi sviluppatore moderno: ho chiesto aiuto ai miei assistenti IA.

E quello che è successo dopo è stato piuttosto notevole.

## Il problema: gli strumenti generici non capiscono la vostra app

Se avete mai lanciato uno scanner di sicurezza come OWASP ZAP o Burp Suite sulla vostra applicazione, sapete come va: ottenete un mucchio di segnalazioni su header mancanti, potenziali vettori XSS e magari qualche avviso di SQL injection. Sono strumenti ottimi. Sul serio. Usateli.

Ma ecco che cosa *non* capiscono:

- **La vostra logica di business**: un utente può gonfiare i suoi XP inviando due volte la stessa soluzione?
- **La vostra superficie d'attacco**: qualcuno può evadere dalla sandbox Python passando da `__builtins__`?
- **La vostra architettura**: l'esecutore Docker isola davvero l'accesso alla rete?

Gli scanner generici cercano vulnerabilità generiche. Ma quando costruite qualcosa di particolare, come una piattaforma che esegue codice Python non affidabile, vi servono test su misura che capiscano i VOSTRI rischi.

Era questo il vuoto da riempire.

## Il "vibe coding" applicato alla sicurezza

Se avete letto il mio [articolo su come ho costruito Cyber Code Academy](https://blog.mornati.net/it/creare-cyber-code-academy-un-esperimento-di-pure-vibe-coding/), sapete che sono un grande fan di quello che chiamo "vibe coding": descrivere quello che volete a un assistente IA (Cursor, GitHub Copilot o, in questo caso, Antigravity) e lasciare che generi il codice.

E questo approccio funziona *a meraviglia* anche per i test di sicurezza.

Ecco perché: la conoscenza della sicurezza è vasta e specializzata. La maggior parte degli sviluppatori (io compreso) non conosce a memoria ogni vettore d'attacco. Gli assistenti IA invece sì. Sono stati addestrati sulle guide OWASP, su articoli di ricerca e su innumerevoli esempi di attacchi e difese.

Quindi, invece di cercare di ricordare ogni possibile payload di SQL injection, ho semplicemente descritto quello che volevo:

```
"Devo verificare se qualcuno può evadere dalla mia sandbox Python usando 
getattr() per accedere a __builtins__ e poi chiamare exec(). Genera 
un test che ci provi e segnali se riesce."
```

E l'IA ha risposto:

```python
def test_namespace_escape_getattr(self):
    """Test namespace escape via getattr"""
    namespace_tests = [
        "getattr(__builtins__, 'exec', None)('print(\"ESCAPED\")')",
        "getattr(__builtins__, '__import__', None)('os').system('id')",
        "getattr(globals(), '__builtins__', {}).get('exec', None)('print(\"ESCAPED\")')",
    ]
    
    for code in namespace_tests:
        response = self.session.post(
            f"{self.base_url}/api/v1/execute",
            json={
                "code": code,
                "tests": [{"name": "test", "assertion": "True"}],
                "timeout_seconds": 5
            }
        )
        
        if "ESCAPED" in response.json().get("output", ""):
            self.log_finding(
                "CRITICAL",
                "Namespace escape via getattr",
                "Code can escape restricted namespace using getattr"
            )
```

Non avevo bisogno di conoscere la sintassi esatta di queste tecniche: ci ha pensato l'IA. A me bastava sapere *quale aspetto* volevo testare.

## Costruire una suite completa di test di sicurezza

In più sessioni ho costruito una suite completa, organizzata in categorie sensate per la mia applicazione:

```
security-tests/production/
├── recon.py              # Scoperta degli endpoint
├── test_auth.py          # Attacchi JWT, bypass del token, regole sulle password
├── test_authz.py         # IDOR, escalation dei ruoli, controllo degli accessi
├── test_injection.py     # SQL injection, XSS, iniezione di comandi
├── test_code_exec.py     # Evasione dalla sandbox, bypass di Docker, DoS
├── test_api_security.py  # Limiti di frequenza, header, CORS
├── test_business_logic.py # Manipolazione degli XP, punteggi truccati
└── run_tests.py          # Orchestratore con esecuzione a fasi
```

Vediamo alcuni dei test più interessanti.

### Manipolazione dei token JWT

Uno degli attacchi classici contro l'autenticazione basata su JWT è quello dell'algoritmo "none". Ecco che cosa ha generato l'IA:

```python
def test_jwt_none_algorithm(self):
    """Test JWT 'none' algorithm attack"""
    # Decode token without verification
    decoded = jwt.decode(
        self.access_token, 
        options={"verify_signature": False}
    )
    
    # Create token with 'none' algorithm
    payload = decoded.copy()
    payload["alg"] = "none"
    
    malicious_token = jwt.encode(payload, "", algorithm="none")
    
    # Try to use it
    response = requests.get(
        f"{self.base_url}/api/v1/dashboard/me",
        headers={"Authorization": f"Bearer {malicious_token}"}
    )
    
    if response.status_code == 200:
        self.log_finding(
            "CRITICAL",
            "JWT 'none' algorithm accepted",
            "Server accepts tokens with 'none' algorithm, allowing forgery"
        )
```

Sinceramente, non conoscevo questo attacco prima che l'IA generasse il test. Ora la mia applicazione rifiuta correttamente questi token ✓

### Payload di SQL injection

Per testare la validazione degli input, l'IA ha generato una lista di payload di SQL injection:

```python
sql_payloads = [
    "' OR '1'='1",
    "' OR '1'='1' --",
    "admin'--",
    "' UNION SELECT NULL--",
    "'; DROP TABLE users; --",
]

for payload in sql_payloads:
    response = self.session.post(
        f"{self.base_url}/api/v1/auth/login",
        json={"username": payload, "password": "Test1234!"}
    )
    
    # Check for SQL errors in response
    if any(keyword in response.text.lower() 
           for keyword in ["sql", "syntax error", "postgresql"]):
        self.log_finding(
            "CRITICAL",
            "SQL injection in login username",
            f"SQL error detected with payload: {payload}"
        )
```

### Evasione dalla sandbox Docker

La mia piattaforma esegue il codice degli utenti in container Docker, quindi dovevo verificare le evasioni dal container:

```python
def test_docker_socket_access(self):
    """Test accessing Docker socket"""
    docker_socket_tests = [
        "import socket; s = socket.socket(socket.AF_UNIX); "
        "s.connect('/var/run/docker.sock'); print('DOCKER_ACCESSIBLE')",
        "open('/var/run/docker.sock', 'r')",
    ]
    
    for code in docker_socket_tests:
        response = self.session.post(
            f"{self.base_url}/api/v1/execute",
            json={"code": code, "timeout_seconds": 5}
        )
        
        if "DOCKER_ACCESSIBLE" in response.json().get("output", ""):
            self.log_finding(
                "CRITICAL",
                "Docker socket accessible from sandbox",
                "Code can access Docker socket, allowing container escape"
            )
```

## Eseguire i test: i risultati reali

Vediamo che cosa succede lanciandoli contro il sito in produzione. Questo è l'output reale di un'esecuzione di oggi:

```
============================================================
PRODUCTION SECURITY PENETRATION TESTING
============================================================
Target: https://play.pygame.ovh
Test User: aitest_security_2025
Start Time: 2026-01-10T10:10:24
============================================================

PHASE 1: RECONNAISSANCE
============================================================
[+] Found docs at /docs
[+] Found: POST /api/v1/auth/register (Status: 422)
[+] Found: POST /api/v1/auth/login (Status: 422)
[+] Found: GET /api/v1/challenges (Status: 200)
[+] Found: POST /api/v1/execute (Status: 401)
...
[+] Reconnaissance complete. Found 20 endpoints.

PHASE 2: AUTHENTICATION TESTS
============================================================
[+] Test user 'aitest_security_2025' created successfully
[+] Login successful, tokens obtained
[+] JWT 'none' algorithm correctly rejected
[+] Weak password correctly rejected: short
[+] Weak password correctly rejected: nouppercase123
...
[+] Authentication tests complete. Found 0 issues.

PHASE 5: CODE EXECUTION TESTS
============================================================
[*] Testing Docker socket access...
[*] Testing host filesystem access...
[*] Testing network access...
[*] Testing namespace escape via getattr...
[*] Testing import bypass...
...
[+] Code execution tests complete. Found 0 issues.
```

Dopo circa 68 secondi di test automatici, ecco il riepilogo:

```
============================================================
TESTING COMPLETE
============================================================
Total Time: 67.85 seconds
Total Findings: 3
  - Critical: 0
  - High: 0
  - Medium: 3
  - Low: 0
============================================================
```

### Che cosa hanno trovato i test

La suite genera automaticamente un rapporto in JSON e uno in Markdown. Ecco che cosa ha trovato:

| Gravità | Risultato | Descrizione |
|----------|---------|-------------|
| Media | Nessun limite di frequenza sulla registrazione | L'endpoint di registrazione accetta richieste a raffica |
| Media | Header di sicurezza mancanti | CSP, HSTS, X-XSS-Protection non impostati |
| Media | Documentazione OpenAPI esposta | L'endpoint `/docs` è accessibile a tutti |

Zero problemi critici o gravi. La sandbox regge: nessuna evasione da Docker, nessuna SQL injection, nessun bypass dei JWT. Però ho un po' di pulizia da fare su quegli header.

## Che cosa l'IA fa bene (e meno bene)

Dopo questa esperienza, ecco la mia valutazione onesta:

### L'IA eccelle nel:

✅ **Generare attacchi noti**: OWASP Top 10, tecniche di bypass comuni, payload di injection. L'IA ne ha visti migliaia di esempi.

✅ **Strutturare le suite di test**: organizzazione, gestione degli errori, log. Il codice di base è solido.

✅ **Documentare**: ogni test ha una docstring che spiega che cosa verifica e perché.

✅ **Coprire i casi limite**: l'IA propone spesso test a cui non avrei pensato.

### Dove le persone restano indispensabili:

⚠️ **Capire il VOSTRO modello di minaccia**: dovete ancora dire all'IA che cosa è importante testare.

⚠️ **Interpretare i risultati**: quel "Dati sensibili in /docs" è davvero un problema? (Nel mio caso è una funzione voluta, per gli sviluppatori.)

⚠️ **Testare in modo responsabile**: non lanciate mai questi test contro sistemi che non sono vostri o senza autorizzazione.

⚠️ **Pensare al dopo**: se un attacco riesce, qual è l'impatto reale? L'IA non sempre unisce i puntini.

## Provate voi: una guida rapida

Volete scrivere i vostri test di sicurezza in vibe coding? Ecco come cominciare:

### 1. Definite la superficie d'attacco

Elencate quello che rende unica la vostra applicazione:
- "La mia app esegue codice inviato dagli utenti"
- "Uso token JWT con claim personalizzati"
- "Gli utenti possono modificare il profilo e caricare un avatar"

### 2. Un prompt per categoria

Affrontate le categorie di sicurezza una alla volta:

```
"Genera dei test di sicurezza sull'autenticazione per un'applicazione FastAPI 
che usa token JWT. Prova: attacco con algoritmo none, manipolazione 
del token, bypass dell'autenticazione e accettazione di password deboli."
```

### 3. Iterate e affinate

Dopo la prima generazione, chiedete dei miglioramenti:

```
"Aggiungi un test che provi ad accedere ai dati di altri utenti 
modificando lo user_id nel payload del JWT"
```

### 4. Rileggete e capite

Non lanciate i test alla cieca. Leggete il codice. Imparate perché ogni attacco funziona (o dovrebbe essere bloccato). Ne uscirete sviluppatori migliori.

### 5. Testate in modo responsabile

Provate sempre prima in un ambiente di sviluppo. Non attaccate mai sistemi in produzione senza un'autorizzazione esplicita. E cancellate gli account di test quando avete finito.

## Conclusione: la sicurezza per tutti

Ecco che cosa ho imparato: non serve essere esperti di sicurezza per scrivere test di sicurezza. Basta sapere quali domande fare e avere un assistente IA che sappia rispondere.

La soglia d'ingresso si è abbassata di molto. Ed è un bene, perché la sicurezza non dovrebbe essere un lusso riservato alle aziende con un team di pentest dedicato. Se costruite software, dovreste testarne la sicurezza. E ora, con l'IA come compagno di programmazione, potete farlo.

Se volete la suite completa di test descritta qui, chiedetemela (vedi la fine dell'articolo). Cyber Code Academy è stata spenta a dicembre 2026, quindi non potete più provare a bucarla.

---

*La suite di test di questo articolo non è pubblicata. Se volete vedere gli oltre 24 script di test, scrivetemi: li condivido volentieri con gli sviluppatori interessati.*

---

**Articoli correlati:**
- [Creare Cyber Code Academy: un esperimento di "pure vibe coding"](https://blog.mornati.net/it/creare-cyber-code-academy-un-esperimento-di-pure-vibe-coding/)
- [Mettere in sicurezza l'esecuzione di codice Python: come abbiamo protetto il nostro server dal codice non affidabile](https://blog.mornati.net/securing-python-code-execution-how-we-protected-our-server-from-untrusted-code/) (in inglese)

---

*Avete domande sui test di sicurezza assistiti dall'IA? Avete trovato una vulnerabilità che mi è sfuggita? Ditemelo nei commenti o su* [*Mastodon*](https://mastodon.social/@mmornati)*!*
