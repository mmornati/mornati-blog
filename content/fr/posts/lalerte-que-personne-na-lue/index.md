---
title: "Attaques ordinaires, épisode 30 : l'alerte que personne n'a lue"
categories:
- security
tags:
- security
- detection
- soc
- incident-response
- ordinary-attacks
date: '2027-02-12T08:00:00+01:00'
draft: false
slug: lalerte-que-personne-na-lue
translationKey: ordinary-attacks-30
series:
- Attaques ordinaires
series_order: 30
cover: cover.jpg
showHero: true
description: "Sur l'écran de sécurité, des centaines d'alertes défilent, comme chaque soir ; l'une est rouge, logiciel malveillant, gravité maximale ; quelqu'un la voit et la transmet, personne n'agit, et trois semaines plus tard des millions de cartes bancaires ont disparu. En 2013, le tout nouvel outil de détection d'un grand distributeur américain a donné l'alerte plusieurs fois ; les alertes ont été transmises, puis laissées sans suite, et environ 40 millions de cartes ont été volées. Pourquoi une alerte sans responsable n'est qu'une information, comment la vraie se noie dans le bruit, et ce qui fait une bonne alerte : rare, claire, avec un nom et une première action."
summary: "L'outil a sonné, l'alerte a été vue, transmise, et personne n'a agi. Pourquoi la détection sans réponse ne change rien, comment le bruit et l'absence de responsable laissent passer l'alerte importante, et comment construire moins d'alertes, sur lesquelles quelqu'un agit vraiment."
---

{{< badge >}}Équipes tech{{< /badge >}}

*Épisode 30 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Mardi, 22 h 47. Sur l'écran de sécurité, les alertes défilent : un scan de ports, une connexion ratée, un certificat qui va expirer. Des centaines, comme chaque soir.

Une ligne est rouge : **logiciel malveillant, critique.** La personne de garde la voit, la consigne, et la transmet à l'équipe responsable.

Personne n'agit. Ni ce soir-là, ni le lendemain. Trois semaines plus tard, des millions de cartes bancaires ont été copiées aux caisses.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-30-l-alerte/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 30 : l'alerte que personne n'a lue" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 87 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Target, fin 2013.** Les attaquants sont entrés par l'accès d'un prestataire (on a raconté cette partie dans l'[épisode 20](/fr/votre-maillon-faible-est-chez-votre-prestataire/)). Pendant qu'ils installaient leur logiciel malveillant sur les systèmes de caisse, **le tout nouvel outil de détection de Target a donné l'alerte, plusieurs fois**, à son niveau de gravité le plus élevé. L'équipe qui le surveillait jour et nuit l'a consigné et a prévenu l'équipe sécurité du siège. Selon [Bloomberg Businessweek](https://www.bloomberg.com/news/articles/2014-03-13/target-missed-warnings-in-epic-hack-of-credit-card-data), rien n'a suivi.
- **Le Sénat.** Un rapport du personnel de la commission du Commerce du Sénat américain (mars 2014) a aussi conclu que Target semblait ne pas avoir réagi à plusieurs avertissements automatiques de son logiciel anti-intrusion.
- **Le résultat.** Environ **40 millions de cartes de paiement** et les informations personnelles de jusqu'à **70 millions de personnes** ont été volées, selon l'entreprise. Interrogée sur les alertes, [une porte-parole a indiqué](https://www.bankinfosecurity.com/did-target-ignore-security-warning-a-6630) qu'avec le recul, l'entreprise cherchait à savoir si d'autres décisions auraient changé l'issue.

Les experts cités à l'époque ont pointé l'évidence : une équipe de sécurité qui reçoit **des centaines ou des milliers d'alertes par jour** peut facilement rater, ou minimiser, celle qui compte.

## Le mécanisme, sans jargon

La détection, ce n'est que la moitié du travail. Une alerte sur laquelle **personne n'agit** ne protège rien.

```mermaid
flowchart LR
  T[Outil de détection] --> A[Des milliers d'alertes]
  A --> N{Un responsable et un plan ?}
  N -->|non| W[Tout le monde la voit, tout le monde attend]
  N -->|oui| R[Quelqu'un agit, en quelques minutes]
```

Deux choses font échouer les alertes :

1. **Le bruit.** Quand toutes les alertes sont « urgentes », aucune ne l'est. On apprend à faire défiler, et la vraie se noie.
2. **L'absence de responsable.** Une alerte sans nom, c'est juste une information. Tout le monde la voit, et chacun pense qu'un autre va agir. Transmettre donne l'impression d'agir, mais ce n'est pas agir.

Une bonne alerte est **rare, claire, et arrive avec un nom et une première action** : qui la regarde, pour quand, et la première chose à faire (isoler la machine, bloquer le compte).

<details>
<summary><strong>Pour les techs</strong></summary>

- **La qualité avant la quantité** : mesurez le taux de faux positifs par règle, retirez ou ajustez les règles bruyantes ; chaque règle doit avoir une justification écrite, un responsable et un playbook de réponse.
- **La gravité doit vouloir dire quelque chose** : une alerte « critique » réveille un humain avec un délai court ; ce qui ne le mérite pas ne doit pas être critique.
- **Première réponse automatique** pour les détections fiables : isoler l'hôte, désactiver le compte, bloquer l'empreinte, puis laisser les humains enquêter. Les outils de détection sont souvent livrés avec le blocage automatique désactivé ; décidez-le explicitement.
- **Une escalade qui boucle** : une alerte est acquittée, assignée, et close avec une raison ; les alertes critiques non acquittées remontent automatiquement.
- **Tester la chaîne** : des tests de détection réguliers (tests atomiques, purple team, canary tokens), en vérifiant que l'alerte arrive à la bonne personne et déclenche l'action prévue.
- **Corréler** : une alerte malware sur une caisse plus un trafic sortant inhabituel, c'est une histoire, pas deux tickets.
</details>

## Pourquoi ça marche

- **La fatigue d'alerte.** Des milliers d'alertes sans valeur apprennent à les ignorer toutes.
- **Les nouveaux outils.** Un outil fraîchement installé est encore « en réglage » ; on fait moins confiance à ses alertes.
- **La responsabilité diluée.** La surveillance ici, la réponse là : chacun pense que l'autre s'en occupe.
- **Transmettre donne bonne conscience.** Le ticket passe, la conscience est tranquille.
- **Bloquer fait peur.** On hésite à activer les réponses automatiques de peur de casser la production.

## Les signaux

- Plus d'alertes par jour que quiconque ne pourrait en **lire**.
- Des alertes critiques **sans acquittement** ou sans responsable nommé.
- « Surveillance » et « réponse » dans **des équipes différentes**, sans playbook commun.
- Des outils de détection en mode **« alerte seulement »**, des mois après leur installation.
- Personne n'a **testé** récemment si une alerte atteint un humain à 3 h du matin.

## Ce qu'on fait

**Pour vous**
1. Quand un outil vous prévient, **ne vous contentez pas de transmettre**. Demandez qui agit, et pour quand.
2. Si vous ne savez pas si une alerte compte, **faites-la remonter de vive voix** : appelez, ne vous contentez pas d'un mail.
3. Notez ce que vous avez vu et fait ; ça comptera plus tard.

**Pour votre équipe ou votre entreprise**
1. **Moins d'alertes, de meilleures** : chacune avec un responsable, un délai et une première étape écrite.
2. Donnez à la surveillance et à la réponse **un playbook commun** et un seul endroit où vivent les alertes.
3. Après chaque incident, revoyez **les alertes ignorées**, sans chercher de coupable.

**Pour la plateforme**
1. **Coupez le bruit** : ajustez ou retirez les règles à fort taux de faux positifs.
2. **Automatisez la première réponse** aux alertes critiques fiables.
3. **Testez l'acheminement** : simulez des détections et vérifiez qu'elles atteignent quelqu'un qui agit.

## Si c'est déjà arrivé

- **Reconstituez la chronologie** : quand est arrivée la première alerte, qui l'a vue, ce qui a suivi.
- **Contenez maintenant** : isolez les systèmes touchés, renouvelez les identifiants, bloquez les indicateurs.
- **Notifiez** comme requis (CNIL, réseaux de cartes, personnes concernées).
- **Corrigez le processus, pas seulement la personne** : responsable, gravité, playbook, automatisation.
- **Vérifiez les autres alertes ignorées** de la même période ; il y en a souvent d'autres.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le **Dossier 36 : le frigoriste** de la boutique communautaire s'inspire de la fuite du distributeur de 2013 : dans **1. Deux alertes classées**, vous rouvrez ce qui avait été écarté, et dans **2. Le frigoriste**, vous remontez la piste jusqu'au prestataire. Pour travailler les bases de la lecture d'alertes, les entraînements **Lire un journal** et **Ta première règle** apprennent à compter, filtrer, conclure, et écrire une règle qu'on peut croire.

{{< alert "circle-info" >}}
**À retenir**

- Une alerte sur laquelle personne n'agit, c'est du bruit.
- Moins d'alertes, chacune avec un nom et une première action.
- Transmettre, ce n'est pas agir.
{{< /alert >}}

*Prochain épisode, dimanche : la porte qu'on tient par politesse.*

## Sources

- Bloomberg Businessweek, [Missed Alarms and 40 Million Stolen Credit Card Numbers: How Target Blew It](https://www.bloomberg.com/news/articles/2014-03-13/target-missed-warnings-in-epic-hack-of-credit-card-data) (mars 2014)
- BankInfoSecurity, [Did Target ignore security warning?](https://www.bankinfosecurity.com/did-target-ignore-security-warning-a-6630) (mars 2014)
- Commission du Commerce du Sénat américain, *A "Kill Chain" Analysis of the 2013 Target Data Breach*, rapport du personnel (mars 2014)
- Krebs on Security, [Target hackers broke in via HVAC company](https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/) (février 2014)
