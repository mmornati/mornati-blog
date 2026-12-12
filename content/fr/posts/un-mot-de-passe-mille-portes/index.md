---
title: "Attaques ordinaires, épisode 6 : un mot de passe, mille portes"
categories:
- security
tags:
- security
- cybersecurity
- passwords
- credential-stuffing
- password-manager
- mfa
- ordinary-attacks
date: '2026-12-26T08:00:00+01:00'
draft: false
slug: un-mot-de-passe-mille-portes
translationKey: ordinary-attacks-06
series:
- Attaques ordinaires
series_order: 6
cover: cover.jpg
showHero: true
description: "Un forum que vous aviez oublié vous écrit : sa base d'utilisateurs a fuité. Le mot de passe dedans, c'est celui de votre messagerie, de vos achats et de la caméra du salon. En 2023, environ 14 000 comptes d'un service de tests ADN ont été ouverts comme ça, et à travers eux les informations de près de sept millions de cousins ; en 2019, des inconnus ont parlé à travers des caméras de maison ouvertes avec des mots de passe réutilisés. Aucun serveur forcé. Comment les listes de mots de passe volés sont essayées partout, pourquoi un mot de passe unique et une deuxième étape l'arrêtent, et ce qu'on fait."
summary: "Personne n'a forcé le service de tests ADN, ni le fabricant de caméras. Quelqu'un a simplement essayé, sur toutes les portes, la clé que vous aviez laissée à un forum oublié. Comment les listes de mots de passe volés sont rejouées sur des centaines de sites, pourquoi un gestionnaire de mots de passe et une deuxième étape l'arrêtent, et quoi faire après un avis de fuite."
---

{{< badge >}}Pour tout le monde{{< /badge >}}

*Épisode 6 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Lundi matin, un e-mail d'un site que vous aviez oublié : un vieux forum sur un loisir abandonné depuis des années.

> *Nous avons détecté un accès non autorisé à notre base d'utilisateurs. Des adresses e-mail et des mots de passe ont pu être exposés. Merci de changer votre mot de passe.*

Vous haussez les épaules : vous n'y êtes pas allé depuis des années. Sauf que le mot de passe que vous y utilisiez, c'est celui de toujours. Celui de votre messagerie. Celui du site d'achats où votre carte est enregistrée. Celui de la caméra du salon.

Aucun de ces sites n'a été forcé. Pas besoin. Quelqu'un a votre adresse e-mail et votre mot de passe, ensemble, sur une liste, et va les essayer partout.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-06-un-mot-de-passe/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 6 : un mot de passe, mille portes" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 93 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Un service de tests ADN, 2023.** En octobre 2023, des profils de clients de 23andMe sont apparus en vente en ligne. L'entreprise a expliqué dans une déclaration au gendarme boursier américain que l'attaquant avait [ouvert environ 14 000 comptes, 0,1 % de ses clients, avec des mots de passe fuités sur d'autres sites](https://www.engadget.com/23andme-hackers-accessed-ancestry-information-from-thousands-of-customers-and-their-dna-relatives-205758731.html). Aucun serveur forcé. Mais ces comptes avaient accès à une fonction qui montre vos parents génétiques, et par elle l'attaquant a atteint les profils d'environ 5,5 millions de personnes, plus les arbres généalogiques de 1,4 million d'autres. Quatorze mille mots de passe réutilisés, près de sept millions de personnes exposées.
- **Des caméras de maison, 2019.** En décembre 2019, des propriétaires de caméras Ring ont découvert que des inconnus regardaient à travers, et parlaient parfois à leurs enfants par le haut-parleur. Ring a affirmé que [ses systèmes n'avaient pas été piratés](https://blog.ring.com/?p=3061) : les comptes avaient été ouverts avec des identifiants fuités ailleurs. L'[EFF](https://www.eff.org/deeplinks/2019/12/ring-throws-customers-under-bus-after-data-breach) a répondu qu'une entreprise qui ne protège pas contre ça porte sa part de responsabilité. Deux mois plus tard, Ring [rendait la vérification en deux étapes obligatoire pour tous les comptes](https://ring.com/blog/about-ring/extra-layers-of-security-and-control).

Dans les deux cas, les victimes n'avaient rien fait d'inhabituel. Elles avaient réutilisé un mot de passe, comme la plupart des gens.

## Le mécanisme, sans jargon

Quand un site fuit, sa liste d'adresses et de mots de passe ne reste pas chez le voleur. Elle est vendue, fusionnée avec d'autres listes, revendue. Certaines de ces compilations contiennent des milliards de paires.

Ensuite, un programme fait le reste. Il prend chaque paire, adresse et mot de passe, et l'essaie sur des centaines de sites : messageries, boutiques, streaming, caméras, banques. Lentement, une fois par adresse, depuis beaucoup de connexions différentes, pour que rien n'ait l'air anormal pour aucun site. On appelle ça le **credential stuffing**, le « bourrage d'identifiants ».

```mermaid
flowchart LR
  F[Le vieux forum fuit] --> L[Liste : adresse + mot de passe]
  L --> P[Un programme essaie chaque paire]
  P --> A[Site où vous l'avez réutilisé : ouvert]
  P --> B[Site avec un mot de passe unique : échec]
  P --> C[Site avec une deuxième étape : bloqué]
```

Le programme ne devine rien. Il n'a pas besoin d'être malin. Il compte sur une habitude : la même clé sur beaucoup de portes. **Votre mot de passe ne vaut pas mieux que le site le plus faible à qui vous l'avez donné.**

Deux choses cassent la chaîne. **Un mot de passe différent par site** : celui du forum n'ouvre alors que le forum. Et **une deuxième étape** (un code, une confirmation dans une appli, une clé d'accès) : même avec le bon mot de passe, le programme s'arrête à la deuxième porte.

<details>
<summary><strong>Pour les techs</strong></summary>

- Le trafic de credential stuffing est **lent et dispersé** : un essai par compte, réparti sur des proxys résidentiels, souvent avec un user agent valide. La limitation par IP le rate. Regardez le **taux d'échec global**, les échecs groupés par empreinte de client ou par ASN, et la part d'essais sur des comptes qui n'existent pas.
- **Refusez les mots de passe déjà fuités** à l'inscription et au changement, par exemple avec l'API à k-anonymat de Have I Been Pwned (seuls les cinq premiers caractères du hash quittent votre serveur). Le NIST SP 800-63B recommande exactement ça, et recommande d'abandonner les changements forcés périodiques.
- **MFA par défaut**, et clés d'accès (passkeys) quand c'est possible. Les codes par SMS restent bien meilleurs que rien contre le stuffing, même s'ils ne résistent pas au relais ([épisode 4](/fr/votre-mot-de-passe-a-expire-le-faux-sms-du-service-informatique/)).
- **Limitez ce qu'un compte voit.** Le cas 23andMe montre la portée d'une fonction de partage : un compte ouvert exposait des centaines de parents. La visibilité entre comptes est une décision de sécurité, pas seulement de produit.
- Prévenez l'utilisateur par e-mail à chaque **connexion depuis un nouvel appareil**, et proposez « se déconnecter partout ».
</details>

## Pourquoi ça marche

- **On a trop de comptes pour retenir autant de mots de passe.** Réutiliser est la réponse logique à une tâche impossible, tant qu'on n'a pas d'outil.
- **On oublie où on s'est inscrit.** Le vieux forum, la boutique utilisée une fois, l'appli d'un voyage : chacun garde une copie de la clé.
- **La fuite a lieu ailleurs, et plus tard.** Le site qui fuit n'est pas celui qu'on ouvre, et ça peut arriver des années après l'inscription. Personne ne fait le lien.
- **Les sites ne voient rien d'anormal.** Un mot de passe correct, tapé une fois, depuis une connexion ordinaire : pour le site, c'est vous.
- **La deuxième étape est facultative.** La plupart des services la proposent, peu l'imposent, et peu de gens l'activent avant qu'il arrive quelque chose.

## Les signaux

- Un **avis de fuite** d'un site, même d'un site que vous n'utilisez plus.
- Un e-mail « **nouvelle connexion depuis un nouvel appareil** » qui n'était pas vous.
- Des e-mails de **réinitialisation de mot de passe** que vous n'avez pas demandés.
- Des commandes, des messages ou des réglages que vous ne reconnaissez pas dans un compte.
- Votre adresse apparaît sur [Have I Been Pwned](https://haveibeenpwned.com/), le service gratuit qui recense les fuites connues.

## Ce qu'on fait

**Pour vous**
1. Utilisez un **gestionnaire de mots de passe** (celui du navigateur ou du téléphone, ou une appli dédiée). Il crée et retient un mot de passe différent pour chaque site. Vous n'en retenez qu'un.
2. Commencez par les comptes qui comptent : **la messagerie d'abord**, parce qu'elle réinitialise tous les autres, puis la banque, les achats, les caméras.
3. Après un avis de fuite, changez le mot de passe **partout où vous l'avez utilisé**, pas seulement sur le site qui a fuité.

**Pour la famille**
1. Activez la **deuxième étape** partout où elle existe, en commençant par la messagerie de chacun.
2. Installez le gestionnaire de mots de passe avec ceux qui en ont besoin, et partagez les comptes familiaux (streaming, fournisseurs) par lui plutôt que par SMS.
3. Inscrivez vos adresses sur Have I Been Pwned pour être prévenus de la prochaine fuite.

**Si vous êtes tech**
1. Refusez les mots de passe qui apparaissent déjà dans des fuites connues, à l'inscription et au changement.
2. Surveillez les échecs de connexion répartis sur des milliers de comptes, pas seulement par adresse.
3. Faites de la deuxième étape le réglage par défaut, et envoyez un e-mail à chaque nouvel appareil.

## Si c'est déjà arrivé

- **Changez le mot de passe** du compte ouvert, et de tous ceux qui utilisaient le même, en commençant par votre messagerie.
- **Déconnectez toutes les sessions** et vérifiez les options de récupération du compte (téléphone, adresse de secours) : un attaquant a pu y mettre les siennes.
- Activez tout de suite la **deuxième étape** sur ces comptes.
- Vérifiez ce qui a été fait : commandes, messages envoyés, moyens de paiement, accès partagés (pour une caméra, la liste des personnes qui peuvent regarder).
- Si une carte était enregistrée, surveillez vos relevés et prévenez votre banque au moindre doute.

## Le vivre dans BREACH

Dans la boutique communautaire de [BREACH](https://breach-game.github.io/breach/), le **Dossier 21 : mille deux cents cousins** s'inspire de la fuite du service ADN de 2023. Vous repérez des connexions ratées qui arrivent une seule fois par adresse, vous mesurez avec `jq` combien de cousins un seul compte ouvert peut voir, puis vous réglez la porte d'entrée : deuxième étape obligatoire, mots de passe fuités refusés, un e-mail à chaque nouvel appareil. Le **Dossier 33 : la voix dans le salon** part des comptes de caméras de 2019 : vous fermez les sessions ouvertes, réécrivez la politique de connexion, puis affrontez une question plus gênante sur qui, dans l'entreprise, peut regarder les vidéos des clients. Chacun se termine par une mission qui raconte les faits, sources à l'appui.

{{< alert "circle-info" >}}
**À retenir**

- Votre mot de passe ne vaut pas mieux que le site le plus faible à qui vous l'avez donné.
- Un gestionnaire de mots de passe donne à chaque porte sa propre clé. Commencez par la messagerie.
- Une deuxième étape arrête un bon mot de passe tapé par la mauvaise personne.
{{< /alert >}}

*Prochain épisode, lundi : le chatbot qui promettait n'importe quoi.*

## Sources

- Engadget, [23andMe hackers accessed ancestry information on millions of customers using a feature that matches relatives](https://www.engadget.com/23andme-hackers-accessed-ancestry-information-from-thousands-of-customers-and-their-dna-relatives-205758731.html) (décembre 2023, d'après la déclaration de l'entreprise à la SEC)
- Malwarebytes, [23andMe says, er, actually some genetic and health data might have been accessed in recent breach](https://www.malwarebytes.com/fr/blog/news/2023/12/23andme-says-er-actually-some-genetic-and-health-data-might-have-been-accessed-in-recent-breach) (décembre 2023)
- Ring, [Ring's services have not been compromised: here's what you need to know](https://blog.ring.com/?p=3061) (décembre 2019)
- EFF, [Ring throws customers under the bus after data breach](https://www.eff.org/deeplinks/2019/12/ring-throws-customers-under-bus-after-data-breach) (décembre 2019)
- Ring, [Extra layers of security and control](https://ring.com/blog/about-ring/extra-layers-of-security-and-control) (février 2020)
