---
title: "Perché usare il property testing?"
url: https://blog.mornati.net/it/perche-usare-il-property-testing/
author: Marco Mornati
date: 2022-01-04
language: it
description: "I test basati sulle proprietà (PBT) spiegati con un vero esempio in Java: come jqwik lancia 1000 test da solo, migliora la copertura e rende i test più facili da mantenere."
tags: ["programming","java","development","developer","software-engineering"]
translations:
  en: https://blog.mornati.net/why-we-should-use-property-testing.md
  fr: https://blog.mornati.net/fr/pourquoi-utiliser-le-property-testing.md
---

# Perché usare il property testing?

## Introduzione

Quando si parla di qualità del codice si arriva sempre alla copertura: bisogna essere sicuri di testare tutte le righe con i valori forniti in ingresso.

## Qual è la copertura migliore?

Di solito si parla dell'**80% di copertura**. Sembra ragionevole per avere qualcosa di buono senza perdere troppo tempo... ma basta? Come facciamo a dire che abbiamo "abbastanza copertura" per essere sicuri di **poter andare in produzione, senza paura, dopo ogni modifica**?

Una buona regola semplice è:

> Se cambiamo qualcosa nel codice (un `if`, un ciclo, un valore, l'inizializzazione di una variabile...), da qualche parte un test deve fallire.

Cambiare qualcosa nel codice dovrebbe modificare il funzionamento dell'applicazione: **stesso input, output diverso**.
E se l'output non cambia? Bella domanda. In pratica, quel codice non importa: otteniamo comunque il risultato atteso.

Guardiamo questa funzione:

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

Produce una risposta JSON con la lista dei libri letti dal database. Con il parametro `title` recupera i libri che contengono la o le parole indicate. Se il parametro è vuoto o nullo, recupera tutti i libri.
Poi crea una risposta in base a quello che ha trovato.

Quali test servono per validare questo codice così semplice?
Provo a elencarli:

* con un titolo nullo, verificare che venga chiamato il metodo `findAll`
* con un titolo vuoto, verificare che venga chiamato il metodo `findAll`
* con un titolo valido, verificare che `findByTitleContaining` venga chiamato con il parametro title
* se la `List<Book> books` è vuota, la risposta deve essere `HttpStatus.NO_CONTENT`
* se la `List<Book> books` *non* è vuota, la risposta deve essere `HttpStatus.OK` con la lista dei libri trovati
* se da qualche parte c'è un errore, la risposta deve essere `HttpStatus.INTERNAL_SERVER_ERROR`

Andiamo oltre: quali valori diamo a `title`? Qualsiasi carattere, numero, alfabeto? Quanti test dobbiamo scrivere per essere sicuri di avere una *buona copertura*?

## Il property testing

L'altro problema di quello che abbiamo appena visto è la manutenzione. Immaginiamo di aver scritto *solo* 6 test (con un solo valore del titolo!): se cambiamo qualcosa nel metodo, potremmo doverli cambiare tutti e 6. Ogni modifica richiede allora 6 volte la fatica rispetto a non avere test.

**Però abbiamo una vera copertura**, e posso stare tranquillo che un'altra modifica non romperà questo codice.

Una soluzione semplice è il **PBT**, Property-Based Testing. Si scrive un solo test, che ne lancia centinaia o migliaia con lo stesso codice.

L'esempio che segue usa la libreria [jqwik](https://jqwik.net/):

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

**NOTA**: visto che nel test c'è un `if`, so che dovrebbero essere due test diversi. Volevo esagerare per mostrare quanto può essere semplice. Non volevo fare il purista degli unit test 😅

L'annotazione `@Property` indica che il metodo è un PBT. L'annotazione `@ForAll` su un parametro dice che vogliamo inserire valori diversi in *tutti i test*, e `@WithNull` aggiunge un `title` nullo. Ci sono molti altri parametri e modi di controllare i valori inseriti in `title`.

Con questa configurazione di base, jqwik lancia 1000 test con **1000 valori diversi** (compresi quelli vuoti):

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

Così verifichiamo che venga chiamato il metodo giusto di `bookRepository` in base al titolo, e che la risposta sia vuota con lo stato `NO_CONTENT`.
La risposta è sempre vuota perché `bookRepository` è un mock che non abbiamo inizializzato.

Della prima lista, con questo solo metodo abbiamo testato:

* con un titolo nullo, verificare che venga chiamato il metodo `findAll`
* con un titolo vuoto, verificare che venga chiamato il metodo `findAll`
* con un titolo valido, verificare che `findByTitleContaining` venga chiamato con il parametro title
* se la `List<Book> books` è vuota, la risposta deve essere `HttpStatus.NO_CONTENT`

Poi possiamo crearne un secondo, per esempio per testare che le informazioni tornino corrette quando il repository restituisce libri validi.

## Cambiare il codice

Come detto all'inizio, una buona copertura garantisce che una modifica faccia fallire dei test. Per esempio:

```java
List<Book> books = Optional.ofNullable(title)
                    //.filter(t -> !t.isEmpty())
                    .map(bookRepository::findByTitleContaining)
                    .orElseGet(bookRepository::findAll);
```

Togliere il filtro sui titoli vuoti deve far fallire un test.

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

Ma con il PBT otteniamo anche test che non avevamo previsto. Immaginiamo, per esempio, di voler escludere i titoli più lunghi di 10 caratteri. Il codice può essere:

```java
List<Book> books = Optional.ofNullable(title)
                    .filter(t -> !t.isEmpty())
                    .filter(t -> t.length() <= 10)
                    .map(bookRepository::findByTitleContaining)
                    .orElseGet(bookRepository::findAll);
```

I 1000 test automatici contengono molti titoli di lunghezze diverse. Lanciando il test senza cambiarlo, si vede quindi che il codice non fa più quello che ci aspettavamo:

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

Stiamo chiamando il metodo `findAll` invece di `findByTitleContaining`.

Con dei test manuali questo caso potrebbe essere coperto, ma **per caso**: servirebbe un titolo più lungo di 10 caratteri nel test. Quindi abbiamo in automatico una copertura migliore senza cambiare tutto e, come dicevo, una manutenzione più facile.

## Conclusione

Ho provato a mostrarvi quanto è potente il PBT e perché dovremmo usarlo. È di sicuro un esempio molto semplice. Nella vita reale è molto più complesso: più parametri, oggetti su misura... jqwik gestisce tutto questo.

Come si fa a sapere se scrivere un PBT o un semplice unit test? In pratica, ogni volta che chiamate un metodo con parametri "statici", scrivete piuttosto un test basato sulle proprietà, o un test parametrizzato.

```java
var result = myMethod("xxx");

var result2 = myMethod2(2, new Car("Peugeot"));
```

Secondo me questi sono test da riscrivere, per avere una copertura migliore e automatica.
