---
title: "Pourquoi utiliser le property testing ?"
url: https://blog.mornati.net/fr/pourquoi-utiliser-le-property-testing/
author: Marco Mornati
date: 2022-01-04
language: fr
description: "Les tests basés sur les propriétés (PBT) expliqués avec un vrai exemple en Java : comment jqwik lance 1000 tests tout seul, améliore la couverture et rend vos tests plus faciles à maintenir."
tags: ["programmation","java","developpement","developpeur","genie-logiciel"]
translations:
  en: https://blog.mornati.net/why-we-should-use-property-testing.md
  it: https://blog.mornati.net/it/perche-usare-il-property-testing.md
---

# Pourquoi utiliser le property testing ?

## Introduction

Quand on parle de qualité du code, on arrive toujours à la couverture de code : il faut être sûr de tester toutes les lignes avec les valeurs fournies en entrée.

## Quelle est la meilleure couverture de code ?

On parle le plus souvent de **80 % de couverture**. Cela semble raisonnable pour avoir quelque chose de bien sans perdre trop de temps... mais est-ce suffisant ? Comment savoir si on a « assez de couverture » pour être sûr de **pouvoir mettre en production, sans peur, après chaque changement** ?

Une bonne règle simple :

> Si on change quelque chose dans le code (un `if`, une boucle, une valeur, l'initialisation d'une variable...), un test doit échouer quelque part.

Changer quelque chose dans le code devrait modifier le fonctionnement de l'application : **même entrée, sortie différente**.
Et si la sortie ne change pas ? Bonne question. En gros, peu importe ce code : on obtient toujours le résultat attendu.

Regardons cette fonction :

```java
@GetMapping
public ResponseEntity<List<Book>> getAllBooks(@RequestParam(required = false) String title) {
    try {
        List<Book> books = Optional.ofNullable(title)
               .filter(t -> !t.isEmpty())
               .map(bookRepository::findByTitleContaining)
               .orElseGet(bookRepository::findAll);
        if (books.isEmpty()) {
           return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }

        return new ResponseEntity<>(books, HttpStatus.OK);
    } catch (Exception e) {
        return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
```

Elle produit une réponse JSON avec la liste des livres lus dans la base de données. Avec le paramètre `title`, elle récupère les livres qui contiennent le ou les mots donnés. Si le paramètre est vide ou nul, elle récupère tous les livres.
Elle crée ensuite une réponse à partir de ce qu'elle a trouvé.

Quels tests faut-il écrire pour valider ce code tout simple ?
J'essaie d'en faire la liste :

* avec un titre nul, vérifier que la méthode `findAll` est appelée
* avec un titre vide, vérifier que la méthode `findAll` est appelée
* avec un titre valide, vérifier que `findByTitleContaining` est appelée avec le paramètre title
* si la `List<Book> books` est vide, la réponse doit être `HttpStatus.NO_CONTENT`
* si la `List<Book> books` n'est *pas* vide, la réponse doit être `HttpStatus.OK` avec la liste des livres trouvés
* si une erreur survient quelque part, la réponse doit être `HttpStatus.INTERNAL_SERVER_ERROR`

Allons plus loin : quelles valeurs donner à `title` ? N'importe quel caractère, chiffre, alphabet ? Combien de tests faut-il écrire pour être sûr d'avoir une *bonne couverture* ?

## Le property testing

L'autre problème de ce que nous venons de voir est la maintenance. Imaginez que nous ayons écrit *seulement* 6 tests (avec une seule valeur de titre !) : si on change quelque chose dans la méthode, il faudra peut-être changer les 6 tests. Chaque changement demande alors 6 fois plus d'efforts que sans test.

**Mais nous avons une vraie couverture**, et je peux être sûr qu'un autre changement ne cassera pas ce code.

Une solution simple est le **PBT**, Property-Based Testing. On écrit un seul test, qui en déclenche des centaines ou des milliers avec le même code.

L'exemple suivant utilise la bibliothèque [jqwik](https://jqwik.net/) :

```java
@Property
public void testReadAllBooksEmpty(@WithNull @ForAll String title) {
    ResponseEntity<List<Book>> response = cut.getAllBooks(title);
    if (title != null && !title.isEmpty()) {
        verify(bookRepository).findByTitleContaining(title);
        verify(bookRepository, never()).findAll();
    } else {
        verify(bookRepository).findAll();
        verify(bookRepository, never()).findByTitleContaining(title);
    }
    assertEquals("Unexpected HTTP Status Code", HttpStatus.NO_CONTENT, response.getStatusCode());
}
```

**NOTE** : comme il y a un `if` dans le test, je sais qu'il faudrait deux tests différents. Je voulais pousser l'exemple pour montrer à quel point c'est simple. Je ne voulais pas jouer au puriste du test unitaire 😅

L'annotation `@Property` indique que la méthode est un PBT. L'annotation `@ForAll` sur un paramètre dit que nous voulons injecter des valeurs différentes dans *tous les tests*, et `@WithNull` ajoute un `title` nul. Il y a beaucoup d'autres paramètres et de façons de contrôler les valeurs injectées dans `title`.

Avec cette configuration de base, jqwik lance par défaut 1000 tests avec **1000 valeurs différentes** (y compris vides) :

```text
timestamp = 2021-12-31T17:40:22.380933, BookControllerTest:testReadAllBooks = 
                              |-------------------jqwik-------------------
tries = 1000                  | # of calls to property
checks = 1000                 | # of not rejected calls
generation = RANDOMIZED       | parameters are randomly generated
after-failure = PREVIOUS_SEED | use the previous seed
when-fixed-seed = ALLOW       | fixing the random seed is allowed
edge-cases#mode = MIXIN       | edge cases are mixed in
edge-cases#total = 3          | # of all combined edge cases
edge-cases#tried = 3          | # of edge cases tried in current run
seed = -8434577657060517927   | random seed to reproduce generated values
```

On vérifie ainsi que la bonne méthode de `bookRepository` est appelée selon le titre, et que la réponse est vide avec le statut `NO_CONTENT`.
La réponse est toujours vide, parce que `bookRepository` est un mock que nous n'avons pas initialisé.

De la première liste, cette seule méthode de test a couvert :

* avec un titre nul, vérifier que la méthode `findAll` est appelée
* avec un titre vide, vérifier que la méthode `findAll` est appelée
* avec un titre valide, vérifier que `findByTitleContaining` est appelée avec le paramètre title
* si la `List<Book> books` est vide, la réponse doit être `HttpStatus.NO_CONTENT`

On peut ensuite en créer une deuxième, par exemple pour tester que les informations sont bien renvoyées quand le repository donne des livres valides.

## Changer le code

Comme dit au début, une bonne couverture garantit qu'un changement fait échouer des tests. Par exemple :

```java
List<Book> books = Optional.ofNullable(title)
                    //.filter(t -> !t.isEmpty())
                    .map(bookRepository::findByTitleContaining)
                    .orElseGet(bookRepository::findAll);
```

Enlever le filtre sur les titres vides doit faire échouer un test.

```text
timestamp = 2021-12-31T17:57:31.304953, BookControllerTest:testReadAllBooksEmpty = 
  org.mockito.exceptions.verification.WantedButNotInvoked:
    Wanted but not invoked:
    bookRepository.findAll();
    -> at net.mornati.springnativepoc.controller.BookControllerTest.testReadAllBooksEmpty(BookControllerTest.java:36)
    However, there was exactly 1 interaction with this mock:
    bookRepository.findByTitleContaining("");
    -> at java.base/java.util.Optional.map(Optional.java:260)
```

🤩😎

Mais avec le PBT, on obtient aussi des tests que nous n'avions pas prévus. Imaginons, par exemple, que nous voulions écarter les titres de plus de 10 caractères. Le code pourrait être :

```java
List<Book> books = Optional.ofNullable(title)
                    .filter(t -> !t.isEmpty())
                    .filter(t -> t.length() <= 10)
                    .map(bookRepository::findByTitleContaining)
                    .orElseGet(bookRepository::findAll);
```

Les 1000 tests automatiques contiennent beaucoup de titres de longueurs différentes. En lançant le test sans rien y changer, on voit donc que le code ne fait plus ce qui était prévu :

```text
 org.mockito.exceptions.verification.WantedButNotInvoked:
    Wanted but not invoked:
    bookRepository.findByTitleContaining(
        "        "
    );
    -> at net.mornati.springnativepoc.controller.BookControllerTest.testReadAllBooksEmpty(BookControllerTest.java:33)
    However, there was exactly 1 interaction with this mock:
    bookRepository.findAll();
    -> at java.base/java.util.Optional.orElseGet(Optional.java:364)
```

On appelle la méthode `findAll` au lieu de `findByTitleContaining`.

Avec des tests manuels, ce cas pourrait aussi être couvert, mais **par chance** : il faudrait un titre de plus de 10 caractères dans le test. Nous avons donc automatiquement une meilleure couverture sans tout changer et, comme je l'ai dit, une maintenance plus simple.

## Conclusion

J'ai essayé de vous montrer la puissance du PBT et pourquoi l'utiliser. C'est bien sûr un exemple très simple. Dans la vraie vie, c'est beaucoup plus complexe : plusieurs paramètres, des objets sur mesure... jqwik gère tout cela.

Comment savoir s'il faut écrire un PBT ou un simple test unitaire ? En gros, chaque fois que vous appelez une méthode avec des paramètres « statiques », écrivez plutôt un test basé sur les propriétés, ou un test paramétré.

```java
var result = myMethod("xxx");

var result2 = myMethod2(2, new Car("Peugeot"));
```

À mon avis, ce sont des tests à réécrire pour avoir une couverture meilleure et automatique.
