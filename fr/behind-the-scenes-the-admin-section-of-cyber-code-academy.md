---
title: "Dans les coulisses : la section admin de Cyber Code Academy"
url: https://blog.mornati.net/fr/behind-the-scenes-the-admin-section-of-cyber-code-academy/
author: Marco Mornati
date: 2025-12-31
language: fr
description: "Les outils d'administration de Cyber Code Academy : création de défis, validation sémantique, traduction, génération par IA et surveillance de l'exécution."
tags: ["ai","code","python","developer","learning"]
translations:
  en: https://blog.mornati.net/behind-the-scenes-the-admin-section-of-cyber-code-academy.md
  it: https://blog.mornati.net/it/dietro-le-quinte-la-sezione-admin-di-cyber-code-academy.md
---

# Dans les coulisses : la section admin de Cyber Code Academy

## Introduction

Cyber Code Academy est une plateforme moderne et ludique pour maîtriser Python à travers des défis interactifs, des compétitions en temps réel et une génération de problèmes alimentée par l'IA. Pendant que les étudiants se concentrent sur la résolution de défis de code, les administrateurs ont besoin d'outils robustes pour créer, gérer et surveiller le contenu et l'infrastructure de la plateforme.

Dans cet article, nous allons explorer la section admin, une suite complète d'outils qui simplifie tout, de la création de défis à la surveillance de l'infrastructure. Nous verrons comment nous exploitons le stockage JSON, la validation sémantique, la génération pilotée par l'IA, les services de traduction et l'exécution basée sur Docker pour créer une plateforme évolutive et maintenable.

> **Mise à jour, décembre 2026 :** Cyber Code Academy n'est plus en ligne. Un an plus tard, [un modèle plus fort a relu toute l'app](https://blog.mornati.net/fr/un-an-apres-un-modele-plus-fort-relit-mon-app-vibe-codee/), et il a trouvé que des endpoints admin n'avaient aucun contrôle d'accès.

![Tableau de bord admin : 160 défis, et des raccourcis pour créer ou gérer les défis, les parcours et le générateur IA](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859953/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/00-55251afa-b32c-4157-afe8-1088f4139e75.png.png)

*Le tableau de bord admin offre une vue centralisée de toutes les opérations de la plateforme*

---

## Gestion des défis : stockage flexible et validation sémantique

### Stockage des tests basé sur JSON

L'une des décisions de conception clés dans Cyber Code Academy était de stocker les tests de défis sous forme de JSON dans les colonnes JSONB de PostgreSQL. Cette approche offre plusieurs avantages :

* **Flexibilité** : Les tests peuvent avoir différentes structures (basés sur des assertions, sur la sortie, ou validation personnalisée)
    
* **Requêtes** : les opérateurs JSONB de PostgreSQL permettent d'interroger et de filtrer les défis par propriétés de test
    
* **Versioning** : Facile de suivre les changements des suites de tests au fil du temps
    
* **Pas de migrations de schéma** : Ajouter de nouveaux types de tests ne nécessite pas de migrations de base de données
    

Chaque défi stocke ses tests dans un tableau JSONB comme ceci :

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

Le modèle de base de données utilise le type `JSONB` de SQLAlchemy pour stocker cette structure flexible :

```python
tests = Column(JSONB, nullable=False)  # Array of test objects
```

![Éditeur de défi avec un formulaire par test à la place du JSON brut](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859954/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/01-1b0a3203-af0e-4d74-b9bc-b69b663cf888.png.png)

*L'éditeur de défi affiche une interface au-dessus de la structure JSON des tests, ce qui facilite la compréhension et la modification des cas de test*

### Validation sémantique : au-delà des résultats de tests

Si les tests unitaires vérifient que le code produit les bonnes sorties, ils ne garantissent pas que les étudiants apprennent les concepts visés. Un étudiant pourrait résoudre un défi en utilisant une solution de contournement ou une approche non prévue qui passe tous les tests mais rate l'objectif éducatif.

C'est ici qu'intervient la **validation sémantique**. Nous avons implémenté un système de validation à deux niveaux :

#### Validation basée sur l'AST (rapide et déterministe)

Pour les défis qui nécessitent des patterns ou structures de code spécifiques, nous utilisons le module **Abstract Syntax Tree (AST)** de Python pour effectuer une validation rapide et déterministe. Le validateur AST peut vérifier :

* Définitions de fonctions requises
    
* Imports ou fonctions interdits
    
* Structures de contrôle requises (boucles, conditionnels)
    
* Contraintes de complexité de code
    
* Exigences d'algorithmes spécifiques
    

Le validateur AST analyse le code en AST et utilise un pattern visitor pour vérifier les contraintes :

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

Cette approche est :

* **Rapide** : Pas d'appels API, parsing Python pur
    
* **Déterministe** : Le même code produit toujours le même résultat
    
* **Précise** : Peut détecter des patterns de code spécifiques avec une haute précision
    

![Réglages de la validation sémantique d'un défi](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859955/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/02-2d1ca894-fd25-42de-8e63-26407cbfadf6.png.png)

*Les admins peuvent configurer les contraintes de validation sémantique pour chaque défi*

Pour les admins, un prompt prédéfini aide à écrire un bon validateur AST en JSON !

#### Validation basée sur LLM (flexible et contextuelle)

Pour les défis où l'objectif d'apprentissage est plus nuancé, nous utilisons des LLM (Large Language Models) pour vérifier que le code suit les instructions du défi. Le validateur LLM :

* Comprend l'objectif éducatif du défi
    
* Vérifie si l'approche du code correspond au parcours d'apprentissage prévu
    
* Fournit des retours sur le style de code et les meilleures pratiques
    
* Détecte les contournements qui passent les tests mais ratent l'essentiel
    

Le validateur LLM envoie l'objectif du défi, le code de solution et le code utilisateur à un modèle IA pour analyse :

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

#### Chaîne de repli LLM : la fiabilité par la redondance

Pour assurer une haute disponibilité et gérer les limites de débit, nous avons mis en place une chaîne de repli entre trois fournisseurs LLM :

1. **Groq** (Primaire) : Inférence rapide avec des modèles comme `llama-3.3-70b-versatile`
    
2. **Google Gemini** (Repli) : `gemini-2.5-flash` pour des performances fiables
    
3. **OpenAI** (Dernier recours) : `gpt-4-turbo-preview` pour une qualité maximale
    

Le système change automatiquement de fournisseur quand :

* La limite de débit est atteinte (HTTP 429)
    
* Des erreurs API se produisent
    
* Le délai d'attente est dépassé
    

```python
class AIModelManager:
    def handle_error(self, error: Exception, current_model: str):
        if is_rate_limit_error(error):
            self.current_index += 1
            next_model = self.get_next_model()
            return True, next_model, retry_after_seconds
        # ... handle other errors
```

Cette approche multi-fournisseurs assure que la validation sémantique reste disponible même quand les fournisseurs individuels ont des problèmes.

---

## Système de traduction : des défis accessibles partout

Créer du contenu éducatif de qualité prend du temps. Traduire ce contenu en plusieurs langues peut être très lent et hors de prix. Pour résoudre cela, nous avons intégré **LibreTranslate** — un service de traduction open-source — pour traduire automatiquement les défis.

### Plusieurs langues avec JSONB

Comme pour les tests, nous utilisons des colonnes JSONB pour stocker les traductions :

```python
title_i18n = Column(JSONB, nullable=True)  # {"en": "...", "fr": "..."}
description_i18n = Column(JSONB, nullable=True)  # Nested structure
hints_i18n = Column(JSONB, nullable=True)  # Array of translated hints
```

Cette structure nous permet de :

* Stocker plusieurs langues dans une seule ligne
    
* Requêter par langue efficacement
    
* Ajouter de nouvelles langues sans changements de schéma
    
* Maintenir l'historique des traductions
    

### Le flux de traduction automatique

Le système de traduction offre un parcours simple aux admins :

1. **Créer le défi en anglais** : Écrivez le défi avec tout le contenu en anglais
    
2. **Auto-traduire** : Cliquez sur un bouton pour traduire vers la langue cible (ex: français)
    
3. **Réviser et modifier** : Révisez le contenu auto-traduit et faites des ajustements manuels
    
4. **Publier** : Le défi est maintenant disponible dans les deux langues
    

Le service de traduction utilise le cache Redis pour éviter les appels API répétés :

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

Cette stratégie de cache :

* Réduit les coûts API
    
* Améliore les temps de réponse
    
* Gère les traductions répétées (ex: phrases communes)
    

![Éditeur de traduction avec le texte original et sa traduction côte à côte](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859955/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/03-fb803d64-928f-47a8-b5ba-c2dc9fd74050.png.png)

*L'éditeur de traduction montre une comparaison côte à côte du contenu original et traduit*

### Quand la traduction ne répond plus

Le système de traduction est conçu pour continuer à fonctionner en mode dégradé :

* Si LibreTranslate est indisponible, les admins peuvent toujours traduire manuellement
    
* Les traductions en cache restent disponibles même si l'API est en panne
    
* Le système journalise les avertissements mais ne bloque pas la création de défis
    

---

## Générateur de défis IA : du concept au défi complet

Créer des défis de code de haute qualité est un art. Cela nécessite :

* Des énoncés de problèmes clairs
    
* Des niveaux de difficulté appropriés
    
* Des cas de test complets
    
* Des récits engageants (dans notre cas, thème cyberpunk)
    
* Des solutions validées
    

Pour créer plus de défis, nous avons construit un **Générateur de défis IA** qui peut créer des défis complets à partir de spécifications simples.

### Comment ça fonctionne

Le générateur demande peu de choses :

* **Catégorie** : ex: "boucles", "fonctions", "listes"
    
* **Difficulté** : "initiate", "hacker", "elite", ou "legend"
    
* **Concept** : Le concept éducatif à enseigner
    
* **Contexte** : Un thème de récit cyberpunk
    
* **Contraintes** : Exigences spéciales optionnelles
    

À partir de là, il génère :

* Une description complète du défi avec le récit
    
* Du code de départ pour les étudiants
    
* Du code solution avec commentaires
    
* Une suite de tests complète (tests visibles et cachés)
    
* Des indices pour les étudiants en difficulté
    

### Le processus de génération

1. **Ingénierie de prompt** : Le système utilise des prompts soigneusement conçus qui demandent à l'IA de :
    
    * Suivre le thème cyberpunk
        
    * Créer une difficulté progressive
        
    * Inclure des tests complets
        
    * Retourner du JSON valide correspondant à notre schéma
        
2. **Validation de schéma** : Le JSON généré est comparé à un JSON Schema pour garantir que :
    
    * Tous les champs requis sont présents
        
    * Les types de données sont corrects
        
    * La structure correspond à notre modèle de défi
        
3. **Test de solution** : Le code solution généré est automatiquement exécuté avec les tests générés pour vérifier que :
    
    * Tous les tests passent
        
    * La solution est correcte
        
    * Il n'y a pas d'erreur de syntaxe
        
4. **Boucle de raffinement** : Si les tests échouent, le système :
    
    * Renvoie l'erreur à l'IA
        
    * Demande des corrections
        
    * Revalide jusqu'à ce que les tests passent (jusqu'à 3 tentatives)
        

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

![Formulaire du générateur de défis IA](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859956/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/04-e17f3549-d532-4602-916c-6886367f7f56.png.png)

*Les admins peuvent générer des défis complets avec juste quelques entrées*

### Un modèle de repli pour la fiabilité

Le générateur utilise le même système de repli multi-fournisseurs que la validation sémantique :

* Essaie Groq en premier (rapide et rentable)
    
* Passe à Gemini si la limite de débit est atteinte
    
* Utilise OpenAI comme dernier recours pour une qualité maximale
    

Cela assure que la génération de défis reste disponible même pendant les pannes de fournisseurs.

---

## Suivi de l'utilisation de l'IA : comprendre les coûts et les performances

Quand on utilise plusieurs fournisseurs d'IA avec différents modèles de tarification, comprendre l'utilisation et les coûts devient critique. Nous avons construit un suivi complet qui journalise chaque appel API IA.

### Ce que nous suivons

Pour chaque appel IA, nous journalisons :

* **Fournisseur et modèle** : Quel service et modèle a été utilisé
    
* **Type d'appel** : Génération, raffinement, ou validation
    
* **Statut** : Succès, erreur, ou limite de débit
    
* **Performance** : Temps de réponse en millisecondes
    
* **Utilisation de tokens** : Tokens d'entrée, tokens de sortie, total de tokens
    
* **Estimation de coût** : Coût estimé basé sur la tarification du fournisseur
    
* **Limite de débit** : en-têtes retry-after et état de la limite
    
* **Métadonnées** : En-têtes de réponse complets, détails d'erreur et contexte
    

Ces données sont stockées dans la table `ai_call_logs` :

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

### Tableau de bord d'utilisation

Le tableau de bord admin fournit des analyses complètes :

* **Utilisation totale** : Appels, tokens et coûts dans le temps
    
* **Répartition par fournisseur** : Quels fournisseurs sont les plus utilisés
    
* **Performance par modèle** : Taux de succès et temps de réponse par modèle
    
* **Analyse des coûts** : Tendances de dépenses et projections
    
* **Suivi des erreurs** : limites de débit, échecs et nouvelles tentatives
    

![Page d'utilisation de l'IA : nombre d'appels, taux de succès, tokens, temps moyen et coût, par modèle et par appel](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859957/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/05-10dc07bb-a5a7-4fde-88e8-5952dc5869c7.png.png)

*Le tableau de bord d'utilisation de l'IA montre des statistiques complètes sur les appels API, les coûts et les performances*

### Suivi automatique

Chaque appel IA est automatiquement suivi sans instrumentation manuelle :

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

Ce suivi automatique assure que nous ne manquons jamais un appel et pouvons analyser précisément les coûts et performances.

---

## Surveillance de l'exécuteur : une exécution de code fiable

L'exécution de code est le cœur d'une plateforme de code. Les étudiants soumettent du code, et le système doit l'exécuter de manière sécurisée et fiable. Nous utilisons des conteneurs Docker pour l'isolation, et une surveillance complète pour assurer que tout fonctionne correctement.

### Exécution sécurisée basée sur Docker

Chaque soumission de code s'exécute dans un conteneur Docker isolé avec :

* **Limites de ressources** : Contraintes CPU et mémoire
    
* **Isolation réseau** : Pas d'accès réseau externe
    
* **Application des timeouts** : Terminaison automatique du code qui s'exécute longtemps
    
* **Environnement propre** : un conteneur neuf à chaque exécution
    

Le service d'exécution maintient un pool de conteneurs pour gérer efficacement les soumissions concurrentes.

### État de santé

La section admin fournit une surveillance en temps réel de l'infrastructure d'exécution :

* **Connexion Docker** : Le daemon Docker est-il accessible ?
    
* **Statut de l'image** : L'image exécuteur est-elle présente et à jour ?
    
* **Métriques du pool** : Taille actuelle du pool, exécutions actives, slots disponibles
    
* **Utilisation** : Pourcentage de capacité du pool en cours d'utilisation
    

![Page de surveillance de l'exécuteur : pool de conteneurs, état de santé, statistiques des sept derniers jours et historique](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859958/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/06-f2d39127-ae43-49ed-9df0-31a72e5fbd06.png.png)

*Surveillance en temps réel de la santé et du statut du pool d'exécuteurs*

### Statistiques d'exécution

Au-delà de l'état de santé, le système suit :

* **Exécutions totales** : Nombre d'exécutions de code dans le temps
    
* **Taux de succès** : Pourcentage d'exécutions réussies
    
* **Temps d'exécution moyen** : Métriques de performance
    
* **Statistiques par utilisateur** : Patterns d'exécution par utilisateur
    
* **Statistiques par défi** : Quels défis ont le plus de soumissions
    

### Débogage des tests échoués

Quand les tests générés par l'IA échouent ou que des élèves signalent un problème, les admins doivent déboguer. Le système de surveillance de l'exécuteur fournit :

* **Historique d'exécution** : Voir toutes les exécutions avec filtres (utilisateur, défi, plage de dates)
    
* **Logs d'exécution échouée** : stdout/stderr complet pour les exécutions en échec
    
* **Résultats de tests** : Sortie de test détaillée montrant quels tests ont passé/échoué
    

Ceci est particulièrement précieux pour les défis générés par l'IA. Même après révision manuelle, certains cas limites pourraient être manqués. Les logs d'exécution aident à identifier :

* Des cas de test trop stricts
    
* Des cas limites non couverts par les tests
    
* Des problèmes de performance avec l'exécution des tests
    
* Des erreurs de syntaxe dans le code de test généré
    

![Logs d'une exécution en échec : la fonction find_max n'est pas définie, donc les deux tests échouent](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859959/blog/blog/behind-the-scenes-the-admin-section-of-cyber-code-academy/07-0afab2a8-3170-4ef2-9c1f-aa7c0b460ffa.png.png)

*Les admins peuvent voir les logs détaillés des exécutions échouées pour déboguer les problèmes de test*

### Exemple : déboguer un test généré par l'IA

Imaginez qu'un défi généré par l'IA ait un test qui échoue de manière inattendue :

1. L'admin voit le défi dans le panneau admin
    
2. Vérifie l'historique d'exécution pour ce défi
    
3. Trouve une exécution échouée
    
4. Voit les logs d'exécution
    
5. Voit l'erreur de test : `AssertionError: Expected [1, 2, 3] but got [1, 2, 3]`
    
6. Réalise que le test compare des listes avec `==` ce qui fonctionne, mais le message d'erreur suggère un problème différent
    
7. Relit le code du test et corrige l'assertion
    
8. Re-teste le défi
    

On peut ainsi repérer et corriger facilement les problèmes du contenu généré par l'IA, et garder la qualité même quand les défis sont créés automatiquement.

---

## Conclusion

La section admin de Cyber Code Academy montre comment des outils bien pensés simplifient la gestion d'une plateforme complexe. En exploitant :

* **Stockage JSONB** pour des structures de données flexibles et interrogeables
    
* **Validation sémantique** (AST + LLM) pour assurer la qualité éducative
    
* **Repli IA multi-fournisseurs** pour la fiabilité
    
* **Auto-traduction** pour proposer le contenu dans plusieurs langues
    
* **Génération IA** pour créer des défis en grand nombre
    
* **Journalisation complète** pour comprendre les coûts et performances
    
* **Surveillance de l'exécuteur** pour assurer une exécution de code fiable
    

Nous avons créé une plateforme qui peut passer de quelques défis à des milliers, d'une langue à plusieurs, et de création manuelle à génération assistée par l'IA — tout en maintenant la qualité et la fiabilité.

Les outils admin ne rendent pas seulement la vie plus facile aux administrateurs ; ils permettent à la plateforme de croître et d'évoluer. Au fur et à mesure que nous ajoutons plus de défis, supportons plus de langues et exploitons davantage l'IA, ces outils nous permettent de gérer la complexité sans sacrifier la qualité.
