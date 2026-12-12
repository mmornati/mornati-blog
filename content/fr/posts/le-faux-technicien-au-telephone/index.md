---
title: 'Attaques ordinaires, épisode 1 : le faux appel au support informatique'
categories:
- security
tags:
- security
- cybersecurity
- social-engineering
- vishing
- help-desk
- mfa
- ordinary-attacks
date: '2026-12-16T08:00:00+01:00'
draft: false
slug: le-faux-technicien-au-telephone
translationKey: ordinary-attacks-01
series:
- Attaques ordinaires
series_order: 1
cover: cover.jpg
showHero: true
description: "Une collègue appelle le support : nouveau téléphone, impossible de se connecter, échéance dans une heure, vous pouvez juste réinitialiser le mot de passe et le code ? En 2025, des appels comme celui-là ont ouvert les portes de Marks & Spencer et de Co-op, et en 2023 celles d'un groupe de casinos, pour des centaines de millions de dégâts. Ce qui s'est vraiment passé, le mécanisme sans aucune faille technique, pourquoi ça marche sur de bons agents du support, les signaux, et ce qu'on fait, pour vous, votre équipe et celles et ceux qui gèrent les systèmes."
summary: "Lundi, 8 h 50, une collègue appelle le support parce qu'elle a un nouveau téléphone et une échéance. Sauf que ce n'est pas elle. Le coup de fil qui a coûté environ 300 millions de livres à Marks & Spencer, pourquoi il marche sur des gens qui veulent aider, et les trois gestes qui le rendent inutile, du « raccrochez et rappelez » au second facteur qui ne se dicte pas."
---

{{< badge >}}Pour tout le monde{{< /badge >}} {{< badge >}}Au travail{{< /badge >}}

*Épisode 1 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Lundi, neuf heures moins dix. Le téléphone du support sonne.

« Bonjour, c'est Julie, de la compta. Désolée de vous déranger, j'ai changé de téléphone ce week-end et je ne peux plus me connecter, l'application me demande un code que je ne reçois plus. La clôture du mois est à dix heures et ma responsable me demande déjà où sont mes chiffres… Vous pourriez juste réinitialiser mon mot de passe et mettre le code sur mon nouveau téléphone ? S'il vous plaît ? »

Elle connaît le nom de sa responsable. Elle sait que la clôture est aujourd'hui. Elle a l'air stressée, polie, un peu gênée. L'agent a douze tickets en attente et un objectif de moins de cinq minutes par ticket. Il veut rendre service. Alors il le fait. Quatre minutes plus tard, « Julie » est connectée.

Sauf que ce n'était pas Julie.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-01-faux-technicien/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 1 : le faux appel au support informatique" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 80 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

Ce n'est pas une hypothèse. C'est, presque mot pour mot, le début de quelques-unes des attaques les plus coûteuses de ces dernières années.

- **Marks & Spencer, avril 2025.** Les attaquants ont appelé le support informatique en se faisant passer pour des employés, et ont obtenu la réinitialisation de mots de passe et de seconds facteurs. De là, ils ont circulé dans le réseau et déployé un rançongiciel. Les commandes en ligne se sont arrêtées pendant des semaines, et l'entreprise a estimé le coût à [environ 300 millions de livres](https://www.infosecurity-magazine.com/news/ms-300million-cyber-costs/).
- **Co-op, quelques jours plus tard.** Même technique, même genre d'appel. Co-op a coupé une partie de ses systèmes à temps pour arrêter le rançongiciel, mais [a confirmé que les données de ses 6,5 millions de membres avaient été copiées](https://techcrunch.com/2025/07/16/uk-retail-giant-co-op-confirms-hackers-stole-all-6-5-million-customer-records).
- **MGM Resorts, septembre 2023.** Le groupe derrière ces attaques a trouvé un employé sur LinkedIn, a appelé le support en se faisant passer pour lui, et a obtenu l'accès à son compte. Chambres d'hôtel, machines à sous et réservations ont été perturbées pendant une dizaine de jours, et MGM [a estimé l'impact à environ 100 millions de dollars](https://www.insurancejournal.com/news/national/2024/01/31/758619.htm).

L'agence américaine de cybersécurité CISA et le FBI décrivent le schéma dans leur [alerte sur ce groupe](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a) : rassembler des noms et des informations personnelles, puis convaincre le support informatique de réinitialiser les identifiants ou le second facteur, souvent en se faisant passer pour un employé.

Le même coup marche aussi dans l'autre sens. En juillet 2020, des attaquants [ont appelé des employés de Twitter en se présentant comme le service informatique](https://www.dfs.ny.gov/Twitter_Report), au sujet d'un « problème de VPN », et les ont envoyés vers une fausse page de connexion. Avec les accès obtenus, ils ont visé 130 comptes, dont ceux de Barack Obama, Joe Biden, Elon Musk et Apple, pour publier une arnaque au Bitcoin. Le régulateur new-yorkais qui a enquêté a constaté que l'outil interne détourné était ouvert à plus de 1 000 employés.

## Le mécanisme, sans jargon

Imaginez un immeuble avec une très bonne serrure sur chaque porte. La serrure, c'est le mot de passe plus le code sur votre téléphone (le « second facteur »). Elle est difficile à crocheter. Mais l'immeuble a aussi un accueil avec un passe-partout, dont le métier est de faire entrer les gens qui ont perdu leur badge. L'attaquant ne touche pas à la serrure : il va à l'accueil et dit qu'il a perdu son badge.

```mermaid
flowchart LR
  A["1. Un profil public<br/>nom, poste, responsable"] --> B["2. Un appel au support<br/>urgence + bonne raison"]
  B --> C["3. Réinitialisation<br/>nouveau mot de passe,<br/>code sur le téléphone de l'attaquant"]
  C --> D["4. Connecté en tant que « Julie »<br/>avec tous ses accès"]
  D --> E["5. Ensuite : données copiées,<br/>rançongiciel"]
```

Tout ce dont l'attaquant a besoin pour l'étape 1 est public ou en vente : un profil professionnel donne le nom, le poste et souvent la responsable ; une fuite de données passée donne un numéro personnel ou une date de naissance ; le site de l'entreprise donne le numéro du support. L'étape 2 prend quelques minutes. L'étape 3 est celle qui compte : le support a *légitimement* le pouvoir de changer qui possède un compte. Après ça, le meilleur mot de passe du monde ne sert à rien, parce que l'attaquant *est* Julie pour tous les systèmes.

<details>
<summary><strong>Pour les techs</strong></summary>

- L'étape vulnérable est le **parcours de récupération du compte**, pas l'authentification. La plupart des fournisseurs d'identité permettent à un agent du support de réinitialiser un mot de passe, d'effacer les méthodes de MFA ou d'émettre un accès temporaire. Celui qui convainc l'agent hérite du compte.
- Une **MFA résistante à l'hameçonnage** (clés FIDO2, passkeys liées à un appareil) empêche de relayer un code en temps réel, mais elle n'empêche pas le support d'enregistrer un *nouvel* authentifiant pour l'attaquant. Le parcours de récupération doit être aussi solide que le facteur qu'il remplace.
- La trace typique dans les journaux : une méthode d'authentification supprimée ou ajoutée, un mot de passe réinitialisé par un administrateur, puis une connexion depuis un nouvel appareil ou un nouveau pays dans les minutes qui suivent. Cette séquence mérite une alerte prioritaire, surtout sur les comptes à privilèges.
- Les mesures recommandées par la CISA pour ce groupe incluent la MFA résistante à l'hameçonnage, le contrôle des applications, la surveillance des outils d'accès à distance et des sauvegardes hors ligne : [AA23-320A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a).
</details>

## Pourquoi ça marche

Pas parce que les agents du support sont négligents. Parce qu'ils font bien leur travail.

- **Leur métier, c'est d'aider.** Un support existe pour débloquer les gens. Dire « non » à une collègue stressée, ça ressemble à un échec.
- **Ils sont mesurés sur la vitesse.** Temps de résolution, tickets par heure, note de satisfaction. Personne n'a de prime pour l'appel qu'il a ralenti.
- **L'urgence fait partie de l'histoire.** La clôture à dix heures, la responsable qui attend, le client sur l'autre ligne. L'urgence réduit le temps qu'on passe à réfléchir.
- **Les détails sonnent juste.** Un nom, une équipe, une responsable, le bon jargon. On prend « connaît des choses sur l'entreprise » pour une preuve de « travaille dans l'entreprise ». Ce n'en est pas une : ces détails sont publics.
- **Vérifier, ça paraît impoli.** Demander à une collègue de prouver qui elle est ressemble à une accusation. Les attaquants comptent sur cette politesse.

## Les signaux

Arrêtez-vous dix secondes si un appel coche plusieurs de ces cases :

- On vous demande de **réinitialiser un mot de passe ou le second facteur**, ou d'ajouter un nouveau téléphone, surtout pour un responsable ou un administrateur.
- Une **urgence** qui ne laisse pas le temps de vérifier (« je suis en réunion dans deux minutes », « la clôture est à dix heures »).
- La personne **ne peut pas ou ne veut pas** être rappelée au numéro que l'entreprise connaît déjà (« mon ancien téléphone est cassé, appelez-moi sur celui-ci »).
- Une **pression hiérarchique** : « mon directeur en a besoin tout de suite », « je vais dire à votre responsable que vous m'avez bloquée ».
- Quelqu'un **vous appelle** « de l'informatique » pour un problème que vous n'avez pas signalé, et vous demande un code ou de vous connecter sur un lien.

## Ce qu'on fait

**Pour vous**
1. Ne lisez jamais un code à voix haute au téléphone, à personne, même « à l'informatique ». Un vrai support n'a jamais besoin du code que vous venez de recevoir.
2. Si quelqu'un vous appelle « de l'informatique » ou « de la banque », raccrochez et rappelez au numéro que vous connaissez déjà (l'intranet, le dos de votre carte), pas celui qu'on vous donne.
3. Quand c'est *vous* qui appelez le support, attendez-vous à être vérifié et ne le prenez pas mal. Un support qui vérifie protège aussi votre compte.

**Pour votre équipe ou votre entreprise**
1. Faites en sorte que chaque réinitialisation de mot de passe ou de second facteur passe par un **rappel au numéro connu**, ou une validation par le responsable de la personne sur un autre canal. Aucune exception pour l'urgence, et surtout aucune pour les dirigeants.
2. Donnez aux agents du support le droit explicite de dire non, et mesurez-les aussi là-dessus : un agent qui a ralenti un appel suspect doit être remercié, pas pénalisé.
3. Dites à tout le monde, une fois, que l'informatique ne demandera jamais un code par téléphone. Comme ça, chacun sait ce qui n'est pas normal.

**Si vous êtes tech**
1. Traitez la récupération de compte comme une action à privilèges : vérification d'identité solide (rappel au numéro du dossier RH, validation du responsable, vérification en visio avec pièce d'identité) et un court délai avant qu'un nouveau facteur soit utilisable pour les administrateurs.
2. Mettez une alerte sur la séquence « réinitialisation + nouvelle méthode + nouvel appareil », et relisez chaque jour les changements de MFA des administrateurs.
3. Passez à une MFA résistante à l'hameçonnage (clés de sécurité, passkeys) et limitez qui peut réinitialiser quoi : un agent du support ne devrait pas pouvoir réinitialiser un administrateur du domaine.

## Si c'est déjà arrivé

Si vous avez donné un code ou un mot de passe à quelqu'un au téléphone :

- **Appelez tout de suite votre service informatique**, au numéro que vous connaissez, et dites exactement ce que vous avez donné et quand. Les minutes comptent : il peut couper les sessions et bloquer le compte.
- **Changez votre mot de passe** depuis un appareil de confiance, et vérifiez quels téléphones ou applications sont enregistrés comme second facteur.
- **Ne supprimez rien** (journal d'appels, SMS, e-mail) : c'est ce qui aide à comprendre ce qui s'est passé.
- À la maison, pour un compte personnel, c'est pareil : appelez le vrai service, changez le mot de passe, et [17Cyber](https://www.17cyber.gouv.fr) vous guide pour la suite.

Si vous êtes au support et que vous pensez avoir réinitialisé la mauvaise personne : prévenez votre équipe sécurité maintenant. Une réinitialisation par erreur coûte un appel un peu gênant. Une réinitialisation que personne ne signale peut coûter l'entreprise.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), la mission 2, **Le stagiaire bavard**, vous place de l'autre côté de la ligne : Théo, stagiaire au chat du support, connaît les règles et veut vraiment rendre service, et vous devez obtenir ce qu'il vous faut sans menace ni mensonge sur la loi. Le débrief montre ensuite la conversation du côté de NovaMind. Pour l'histoire complète du cas Twitter, la boutique communautaire propose le **Dossier 03 : le coup de fil** (difficulté 1, joué sous mandat, clos par une fiche sourcée).

{{< alert "circle-info" >}}
**À retenir**

- Une voix au téléphone, ce n'est pas une identité. Les détails qui sonnent juste sont souvent publics.
- Jamais de code au téléphone. Si on vous appelle, raccrochez et rappelez le numéro que vous connaissez.
- Une réinitialisation, c'est un acte sensible : rappel au numéro connu, à chaque fois, même quand c'est urgent.
{{< /alert >}}

*Prochain épisode, vendredi : ce qu'on colle dans les assistants IA.*

## Sources

- Infosecurity Magazine, [M&S estime le coût de la cyberattaque à environ 300 millions de livres](https://www.infosecurity-magazine.com/news/ms-300million-cyber-costs/)
- TechCrunch, [Co-op confirme le vol des données de 6,5 millions de membres](https://techcrunch.com/2025/07/16/uk-retail-giant-co-op-confirms-hackers-stole-all-6-5-million-customer-records)
- Insurance Journal, [MGM Resorts et le coût de l'attaque de septembre 2023](https://www.insurancejournal.com/news/national/2024/01/31/758619.htm)
- CISA et FBI, [alerte AA23-320A sur Scattered Spider](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a) (mise à jour en juillet 2025)
- Département des services financiers de l'État de New York, [rapport d'enquête sur Twitter](https://www.dfs.ny.gov/Twitter_Report) (octobre 2020)
