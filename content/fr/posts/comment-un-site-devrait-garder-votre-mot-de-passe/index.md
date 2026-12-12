---
title: "Attaques ordinaires, épisode 32 : comment un site devrait garder votre mot de passe"
categories:
- security
tags:
- security
- passwords
- hashing
- password-manager
- ordinary-attacks
date: '2027-02-16T08:00:00+01:00'
draft: false
slug: comment-un-site-devrait-garder-votre-mot-de-passe
translationKey: ordinary-attacks-32
series:
- Attaques ordinaires
series_order: 32
cover: cover.jpg
showHero: true
description: "Un jour, une copie de la table des utilisateurs d'un site sort de la maison : une sauvegarde, un vieil export, un fichier de journal. Tout dépend alors d'une colonne : en clair, les mots de passe se lisent en une seconde ; en empreinte lente et salée, il faut des années. En 2024, un réseau social a reçu en Europe une amende de 91 millions d'euros pour des mots de passe gardés en clair sur des systèmes internes, et en 2022 un gestionnaire de mots de passe s'est fait voler des sauvegardes des coffres de ses clients. Comment un site devrait garder votre mot de passe (une empreinte, salée, lente exprès), et ce que vous pouvez faire de votre côté."
summary: "Un site ne devrait jamais garder votre mot de passe, seulement une empreinte lente et salée. Une amende de 91 millions d'euros pour des mots de passe en clair, des sauvegardes de coffres volées chez un gestionnaire de mots de passe, et les règles de stockage qui rendent une copie volée presque inutile."
---

{{< badge >}}Équipes tech{{< /badge >}}

*Épisode 32 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Un jour, une copie de la table des utilisateurs d'un site sort de la maison. Pas besoin d'une attaque spectaculaire : une sauvegarde sur un partage oublié, un vieil export pour une migration, un fichier de journal envoyé à un prestataire pour déboguer.

À partir de là, tout dépend d'**une colonne** : comment les mots de passe ont été écrits.

- **En clair**, on les lit en une seconde.
- En **empreinte rapide**, la plupart sont retrouvés en quelques heures.
- En **empreinte lente et salée**, il faut des années, pour chacun.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-32-le-coffre/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 32 : comment un site devrait garder votre mot de passe" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 93 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Meta, sanctionné en 2024.** En 2019, Meta a signalé à l'autorité irlandaise de protection des données que des mots de passe d'utilisateurs de Facebook avaient été **stockés en clair** sur ses systèmes internes. En septembre 2024, l'autorité [lui a infligé 91 millions d'euros d'amende](https://www.dataprotection.ie/en/news-media/press-releases/DPC-announces-91-million-fine-of-Meta), en rappelant qu'il est « largement admis » que les mots de passe ne doivent pas être stockés en clair.
- **LastPass, 2022.** Le gestionnaire de mots de passe a annoncé qu'un attaquant avait copié **des sauvegardes des coffres de ses clients**. Le contenu des coffres était chiffré : leur protection dépendait alors **du mot de passe maître de chaque client** et de la lenteur de la dérivation de la clé. En 2023, [des chercheurs en sécurité ont soupçonné](https://krebsonsecurity.com/2023/09/experts-fear-crooks-are-cracking-keys-stolen-in-lastpass-breach/) que certains de ces coffres étaient en train d'être cassés, après une série de vols de cryptomonnaies.

La première histoire, c'est ce qu'un site ne doit jamais faire. La seconde montre que même quand les choses sont bien faites, la solidité de la protection dépend encore de quelques réglages et du mot de passe de l'utilisateur.

## Le mécanisme, sans jargon

Un site ne devrait **jamais garder votre mot de passe**. Il devrait garder seulement une **empreinte** : une valeur calculée à partir du mot de passe, qu'on ne peut pas retransformer en mot de passe. Quand vous vous connectez, le site recalcule l'empreinte et compare.

```mermaid
flowchart LR
  P[Votre mot de passe] --> F[Machine à empreinte lente]
  S[Une pincée de sel, différente pour chaque compte] --> F
  F --> H[Empreinte stockée]
  H -. copie volée .-> A[Attaquant : des milliards d'essais, chacun lent]
```

Deux détails font toute la différence :

1. **Une pincée de sel.** Une valeur aléatoire ajoutée à chaque mot de passe avant de calculer l'empreinte, pour que deux mots de passe identiques donnent deux empreintes différentes, et que les tables précalculées ne servent à rien.
2. **Lente exprès.** La machine à empreinte est conçue pour prendre une fraction de seconde : rien pour vous à la connexion, mais énorme pour qui essaie des milliards de combinaisons.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Algorithmes** : Argon2id d'abord ; scrypt ou bcrypt là où Argon2 n'est pas disponible ; PBKDF2 avec un grand nombre d'itérations seulement si la conformité FIPS l'impose. Jamais MD5, SHA-1 ni un SHA-256 simple, même salé : ils sont conçus pour être rapides. Le [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) donne les paramètres actuels.
- **Sel** : unique par mot de passe, aléatoire, stocké à côté de l'empreinte (c'est normal). Un **poivre** optionnel (un secret gardé hors de la base, dans un HSM ou un gestionnaire de secrets) protège en plus si seule la base fuit.
- **Montée de version** : stocker l'algorithme et les paramètres avec chaque empreinte ; recalculer à la prochaine connexion réussie quand on augmente les paramètres ; pour les vieilles empreintes rapides, les envelopper (hacher l'ancienne empreinte) tout de suite plutôt que d'attendre.
- **Journaux et télémétrie** : ne jamais journaliser le corps des requêtes de connexion, d'inscription ou de réinitialisation ; masquer les champs password, secret, token ; tester qu'ils n'apparaissent pas dans les traces d'erreur.
- **Sauvegardes** : chiffrées, avec des clés stockées séparément ; l'accès aux sauvegardes surveillé comme la production.
- **Coffres côté client** : une dérivation de clé robuste, avec des paramètres relevés au fil du temps, et la migration des paramètres des anciens comptes.
</details>

## Pourquoi ça marche

- **Le clair, c'est pratique.** Le débogage, le support, les mails « rappel de mot de passe ».
- **Rapide par défaut.** Beaucoup de développeurs prennent la fonction de hachage qu'ils connaissent, pas celle faite pour les mots de passe.
- **Les vieux réglages restent.** Des paramètres choisis il y a dix ans sont rarement relevés.
- **Les copies se multiplient.** Sauvegardes, exports, bases de test, journaux : chacune est une nouvelle porte.
- **Les gens réutilisent leurs mots de passe.** Un mot de passe cassé en ouvre d'autres ([épisode 6](/fr/un-mot-de-passe-mille-portes/)).

## Les signaux

- Un site qui peut **vous renvoyer votre mot de passe** par mail : il le garde sous une forme lisible.
- Une **longueur maximale** de mot de passe courte, ou des caractères interdits.
- Des extractions de base ou des exports dans des **dossiers partagés** ou des tickets.
- Des journaux qui contiennent **le corps des requêtes** de la page de connexion.
- Personne ne sait **quel algorithme** stocke les mots de passe, ni avec quels paramètres.

## Ce qu'on fait

**Pour vous**
1. **Un mot de passe par site**, généré et gardé dans un gestionnaire de mots de passe.
2. Protégez le gestionnaire par une **longue phrase maître** (plusieurs mots sans lien) et un **deuxième facteur** ([épisode 12](/fr/la-double-authentification-nest-pas-magique/)).
3. Si un site vous renvoie votre mot de passe par mail, **changez-le** et mettez-en un unique.

**Pour votre équipe ou votre entreprise**
1. Demandez à chaque fournisseur **comment il stocke les mots de passe**. En clair ou en empreinte rapide : refusez.
2. Préférez **l'authentification unique (SSO)**, pour que moins d'applications gardent des mots de passe.
3. Traitez les **exports et les sauvegardes** de base comme aussi sensibles que la production.

**Pour la plateforme**
1. **Un algorithme lent et salé** (Argon2id, scrypt, bcrypt), avec un chemin de montée de version.
2. **Aucun mot de passe dans les journaux**, jamais : masquer et tester.
3. **Des sauvegardes chiffrées**, avec des clés rangées à part et des accès surveillés.

## Si c'est déjà arrivé

- **Établissez ce qui a fuité** : quelle table, quelle colonne, quel algorithme, quels paramètres.
- Si les mots de passe étaient en clair ou en empreinte rapide, **forcez la réinitialisation** de tous les comptes touchés.
- **Invalidez les sessions et les jetons** liés à ces comptes.
- **Notifiez** la CNIL sous 72 h et les personnes concernées, en leur disant de changer le mot de passe partout où elles l'ont réutilisé.
- Ensuite, **corrigez le stockage** et les copies (journaux, sauvegardes, exports) qui l'ont permis.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le hors-série **le Coffre** se passe dans une petite mutuelle : **1. La copie oubliée**, **2. Le lien qui se devine** et **3. Un coffre lent**, où vous migrez vers un stockage lent et salé, sans jamais chercher le mot de passe d'un adhérent. Dans la boutique communautaire, le **Dossier 18 : la clé à la maison** s'inspire du vol des sauvegardes d'un gestionnaire de mots de passe en 2022 : **1. Ce qui reste en clair**, **2. 3 heures du matin** et **3. Les clés à part**.

{{< alert "circle-info" >}}
**À retenir**

- Un jour, la copie sortira.
- Ne gardez qu'une empreinte lente et salée, jamais le mot de passe.
- De votre côté : un mot de passe par site, un gestionnaire, un deuxième facteur.
{{< /alert >}}

*Prochain épisode, jeudi : quand l'outil de confiance est piégé.*

## Sources

- Data Protection Commission (Irlande), [Irish Data Protection Commission fines Meta Ireland €91 million](https://www.dataprotection.ie/en/news-media/press-releases/DPC-announces-91-million-fine-of-Meta) (septembre 2024)
- KrebsOnSecurity, [Experts fear crooks are cracking keys stolen in LastPass breach](https://krebsonsecurity.com/2023/09/experts-fear-crooks-are-cracking-keys-stolen-in-lastpass-breach/) (septembre 2023)
- OWASP, [Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
