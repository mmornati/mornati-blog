---
title: "Tests de pénétration personnalisés en vibe coding : quand l'IA devient votre partenaire sécurité"
url: https://blog.mornati.net/fr/vibe-coding-custom-penetration-tests-when-ai-becomes-your-security-partner/
author: Marco Mornati
date: 2026-01-10
language: fr
description: "Comment l'IA peut vous aider à écrire des tests de pénétration sur mesure, adaptés aux risques propres à votre application."
tags: ["ai","security","developer","pentesting","vibecoding"]
translations:
  en: https://blog.mornati.net/vibe-coding-custom-penetration-tests-when-ai-becomes-your-security-partner.md
  it: https://blog.mornati.net/it/penetration-test-su-misura-in-vibe-coding-quando-lia-diventa-il-vostro-partner-di-sicurezza.md
---

# Tests de pénétration personnalisés en vibe coding : quand l'IA devient votre partenaire sécurité

Quand j'ai commencé à construire [Cyber Code Academy](https://blog.mornati.net/fr/building-cyber-code-academy-a-pure-vibe-coding-experiment/), une plateforme de défis de code où les utilisateurs soumettent du code Python qui s'exécute sur mon serveur, je savais que je jouais avec le feu. Permettre à des inconnus d'exécuter du code sur votre infrastructure, c'est pratiquement une invitation au désastre. Mais voilà : je ne suis pas un expert en sécurité. Je suis juste un développeur qui voulait construire quelque chose de cool pour son fils.

Alors j'ai fait ce que tout développeur moderne ferait : j'ai demandé de l'aide à mes assistants de code IA.

Et la suite a été assez remarquable.

## Le problème : les outils de sécurité génériques ne comprennent pas votre application

Si vous avez déjà exécuté un scanner de sécurité comme OWASP ZAP ou Burp Suite contre votre application, vous connaissez la routine : vous obtenez un tas de remarques sur des en-têtes manquants, des vecteurs XSS potentiels, et peut-être des avertissements d'injection SQL. Ces outils sont excellents. Sérieusement. Utilisez-les.

Mais voici ce qu'ils *ne comprennent pas* :

- **Votre logique métier** : Un utilisateur peut-il manipuler son score XP en soumettant la même solution deux fois ?
- **Votre surface d'attaque personnalisée** : Quelqu'un peut-il échapper à votre sandbox Python en accédant à `__builtins__` ?
- **Votre architecture** : Votre exécuteur Docker isole-t-il correctement l'accès réseau ?

Les scanners génériques testent les vulnérabilités génériques. Mais quand vous construisez quelque chose d'unique — comme une plateforme qui exécute du code Python non fiable — vous avez besoin de tests personnalisés qui comprennent VOS risques spécifiques.

C'est ce manque que je devais combler.

## Le "vibe coding" appliqué à la sécurité

Si vous avez lu mon [article précédent sur la construction de Cyber Code Academy](https://blog.mornati.net/fr/building-cyber-code-academy-a-pure-vibe-coding-experiment/), vous savez que je suis un grand fan de ce que j'appelle le "vibe coding" : décrire ce que vous voulez à un assistant IA (Cursor, GitHub Copilot ou, dans ce cas, Antigravity) et le laisser générer le code.

Et cette approche marche *à merveille* pour les tests de sécurité.

Voici pourquoi : les connaissances en sécurité sont vastes et spécialisées. La plupart des développeurs (moi y compris) n'ont pas de connaissance encyclopédique de chaque vecteur d'attaque. Mais les assistants IA, eux, les ont. Ils ont été entraînés sur les guides OWASP, les articles de recherche en sécurité, et d'innombrables exemples d'attaques et de défenses.

Alors au lieu d'essayer de mémoriser chaque payload d'injection SQL possible, j'ai simplement décrit ce que je voulais :

```
"J'ai besoin de tester si quelqu'un peut échapper à mon sandbox Python en utilisant 
getattr() pour accéder à __builtins__ puis appeler exec(). Génère 
un test qui tente cela et rapporte si cela réussit."
```

Et l'IA a répondu :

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

Je n'avais pas besoin de connaître la syntaxe exacte de ces techniques de contournement : l'IA l'a apportée. J'avais juste besoin de savoir *quel aspect* je voulais tester.

## Construire une suite complète de tests de sécurité

Au fil de plusieurs sessions, j'ai construit une suite complète de tests de sécurité organisée en catégories qui avaient du sens pour mon application :

```
security-tests/production/
├── recon.py              # Découverte d'endpoints
├── test_auth.py          # Attaques JWT, contournement de token, politique de mot de passe
├── test_authz.py         # IDOR, escalade de rôle, contrôle d'accès
├── test_injection.py     # Injection SQL, XSS, injection de commandes
├── test_code_exec.py     # Évasion de sandbox, contournement Docker, DoS
├── test_api_security.py  # Limitation de débit, headers, CORS
├── test_business_logic.py # Manipulation XP, triche aux scores
└── run_tests.py          # Orchestrateur avec exécution par phases
```

Voici quelques-uns des tests les plus intéressants.

### Manipulation de token JWT

L'une des attaques classiques contre l'authentification basée sur JWT est l'attaque par algorithme "none". Voici ce que l'IA a généré :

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

Honnêtement, je ne connaissais pas cette attaque avant que l'IA ne génère ce test. Maintenant mon application rejette correctement ces tokens ✓

### Payloads d'injection SQL

Pour les tests de validation d'entrée, l'IA a généré une liste complète de payloads d'injection SQL :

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

### Évasion du sandbox Docker

Puisque ma plateforme exécute du code utilisateur dans des conteneurs Docker, j'avais besoin de tester les évasions de conteneur :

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

## Exécuter les tests : les résultats réels

Voyons ce qui se passe quand on les lance contre le site de production. Voici la sortie réelle d'une série de tests que j'ai faite aujourd'hui :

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

Après environ 68 secondes de tests automatisés, voici le résumé du rapport :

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

### Ce que les tests ont trouvé

La suite de tests génère automatiquement des rapports en JSON et Markdown. Voici ce qu'elle a trouvé :

| Sévérité | Résultat | Description |
|----------|---------|-------------|
| Moyenne | Pas de limite de débit à l'inscription | L'endpoint d'inscription accepte des requêtes en rafale |
| Moyenne | En-têtes de sécurité manquants | CSP, HSTS, X-XSS-Protection non définis |
| Moyenne | Documentation OpenAPI exposée | L'endpoint `/docs` est accessible à tous |

Zéro problème de sévérité critique ou haute. Le sandbox tient bon : aucune évasion Docker, aucune injection SQL, aucun contournement JWT. Mais j'ai un peu de ménage à faire sur ces en-têtes de sécurité.

## Ce que l'IA fait bien (et moins bien)

Après cette expérience, voici mon évaluation honnête :

### L'IA excelle dans :

✅ **Générer des attaques connues** — OWASP Top 10, techniques de contournement communes, payloads d'injection. L'IA a vu des milliers d'exemples.

✅ **Structurer des suites de tests** — Organisation, gestion des erreurs, logs. Le code de base est solide.

✅ **Documentation** — Chaque test inclut des docstrings expliquant ce qu'il teste et pourquoi.

✅ **Couvrir les cas limites** — L'IA suggère souvent des cas de test auxquels je n'aurais pas pensé.

### Où les humains restent essentiels :

⚠️ **Comprendre VOTRE modèle de menace** — Vous devez encore dire à l'IA ce qui est important à tester.

⚠️ **Interpréter les résultats** — Cette trouvaille "Données sensibles dans /docs" est-elle réellement un problème ? (Dans mon cas, c'est une fonctionnalité intentionnelle pour les développeurs.)

⚠️ **Tests responsables** — N'exécutez jamais ces tests contre des systèmes que vous ne possédez pas ou sans autorisation.

⚠️ **Penser en post-exploitation** — Si une attaque réussit, quel est l'impact réel ? L'IA ne fait pas toujours le lien.

## Essayez vous-même : un guide de démarrage rapide

Vous voulez vibe-coder vos propres tests de sécurité ? Voici comment commencer :

### 1. Définissez votre surface d'attaque

Commencez par lister ce qui rend votre application unique :
- "Mon application exécute du code soumis par les utilisateurs"
- "J'utilise des tokens JWT avec des claims personnalisés"
- "Les utilisateurs peuvent modifier leur profil, y compris envoyer un avatar"

### 2. Un prompt par catégorie

Parcourez les catégories de sécurité une par une :

```
"Génère des tests de sécurité d'authentification pour une application FastAPI 
qui utilise des tokens JWT. Teste : attaque par algorithme none, manipulation 
de token, contournement d'authentification et acceptation de mot de passe faible."
```

### 3. Itérez et affinez

Après la première génération, demandez des améliorations :

```
"Ajoute un test qui tente d'accéder aux données d'autres utilisateurs en 
modifiant le user_id dans le payload JWT"
```

### 4. Relisez et comprenez

Ne lancez pas les tests aveuglément. Lisez le code. Comprenez pourquoi chaque attaque fonctionne (ou devrait être bloquée). Vous en sortirez meilleur développeur.

### 5. Testez de manière responsable

Testez toujours d'abord dans un environnement de développement. N'attaquez jamais les systèmes de production sans autorisation explicite. Et supprimez ces comptes de test quand vous avez terminé.

## Conclusion : la sécurité pour tous

Voici ce que j'ai appris : vous n'avez pas besoin d'être un expert en sécurité pour écrire des tests de sécurité. Vous avez juste besoin de savoir quelles questions poser et d'avoir un assistant IA qui peut fournir les réponses.

La barrière d'entrée pour les tests de sécurité vient de baisser considérablement. Et c'est une bonne chose — car la sécurité ne devrait pas être un luxe réservé aux entreprises avec des équipes de pentest dédiées. Si vous construisez un logiciel, vous devriez tester sa sécurité. Et maintenant, avec l'IA en binôme, vous le pouvez.

Si vous voulez la suite complète de tests décrite ici, demandez-la-moi (voir la fin de l'article). Cyber Code Academy a été arrêtée en décembre 2026 : vous ne pouvez donc plus essayer de la casser.

---

*La suite de tests de cet article n'est pas publiée. Si vous voulez voir les plus de 24 scripts de test, contactez-moi : je les partage volontiers avec les développeurs intéressés.*

---

**Articles connexes :**
- [Créer Cyber Code Academy : une expérience de "vibe coding pur"](https://blog.mornati.net/fr/building-cyber-code-academy-a-pure-vibe-coding-experiment/)
- [Sécuriser l'exécution de code Python : comment nous avons protégé notre serveur contre le code non fiable](https://blog.mornati.net/fr/securing-python-code-execution-how-we-protected-our-server-from-untrusted-code/)

---

*Vous avez des questions sur les tests de sécurité assistés par IA ? Vous avez trouvé une vulnérabilité que j'ai manquée ? Dites-le-moi dans les commentaires ou sur* [*Mastodon*](https://mastodon.social/@mmornati)*.*
