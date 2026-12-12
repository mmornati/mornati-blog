---
title: "Attaques ordinaires, épisode 4 : « votre mot de passe a expiré », le faux SMS du service informatique"
categories:
- security
tags:
- security
- cybersecurity
- phishing
- smishing
- mfa
- passkeys
- ordinary-attacks
date: '2026-12-22T08:00:00+01:00'
draft: false
slug: votre-mot-de-passe-a-expire-le-faux-sms-du-service-informatique
translationKey: ordinary-attacks-04
series:
- Attaques ordinaires
series_order: 4
cover: cover.jpg
showHero: true
description: "Un vendredi après-midi, un SMS du « service informatique » : votre mot de passe a expiré, reconnectez-vous avant 17 h. À l'été 2022, le même genre de SMS a visé les employés de plus de 130 entreprises et volé près de 10 000 identifiants, la plupart avec leur code à usage unique. Dans une entreprise, trois employés ont tapé leur mot de passe, et aucun compte n'a été ouvert. Pourquoi le code reçu par SMS n'arrête pas ça, ce qui l'arrête, les signaux, et ce qu'on fait, pour vous, votre équipe et les lecteurs techniques."
summary: "Vendredi, 16 h 30, un SMS du service informatique, une page avec le logo de votre entreprise, votre mot de passe, puis votre code. En 2022, ça a marché dans plus de 130 entreprises. Dans l'une d'elles, trois personnes sont tombées dans le piège et n'ont rien perdu. Comment une fausse page relaie votre code en temps réel, pourquoi les clés de sécurité et les passkeys cassent la chaîne, et quoi faire dans les dix minutes qui suivent."
---

{{< badge >}}Au travail{{< /badge >}}

*Épisode 4 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Vendredi, seize heures trente. Vous terminez un dernier mail quand votre téléphone vibre :

> *SEMAPHORE IT : votre mot de passe a expiré. Reconnectez-vous avant 17 h pour garder votre accès : semaphore-sso.example/login*

C'est plausible. Les mots de passe expirent, ça arrive. Le nom de l'entreprise est le bon, l'adresse contient même « sso », que vous avez déjà vu sur la vraie page de connexion. Vous touchez le lien. La page a le logo, les couleurs, le même formulaire que chaque matin. Vous tapez votre identifiant, votre mot de passe. La page demande le code que vous venez de recevoir par SMS, comme d'habitude. Vous le tapez.

« Merci, vous pouvez fermer cette page. » Vous la fermez. Vous rentrez chez vous. Il ne se passe rien, en tout cas pas de votre côté.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-04-mot-de-passe-expire/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 4 : votre mot de passe a expiré" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 90 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

À l'été 2022, un groupe surnommé plus tard « 0ktapus » a mené exactement cette campagne.

- **Plus de 130 entreprises.** Group-IB, l'entreprise de sécurité qui a remonté la campagne, a compté [9 931 identifiants volés dans plus de 130 organisations](https://www.group-ib.com/media-center/press-releases/0ktapus-campaign/), dont plus de la moitié avec le code à usage unique qui allait avec. Les SMS imitaient le service informatique et la page de connexion de chaque entreprise, avec un nom de domaine enregistré pour l'occasion.
- **Une entreprise de communication.** Chez Twilio, plusieurs employés ont tapé leurs identifiants. Les attaquants sont entrés dans des outils internes et, selon le [rapport d'incident](https://www.twilio.com/blog/august-2022-social-engineering-attack) de l'entreprise, ont atteint les données de 163 de ses clients. De là, ils sont allés chercher certains utilisateurs de ces clients.
- **Une entreprise de réseau qui n'a rien perdu.** Cloudflare a reçu le même genre de SMS : [76 employés l'ont reçu en une minute environ](https://blog.cloudflare.com/2022-07-sms-phishing-attacks), certains membres de leur famille aussi. Trois ont tapé leur mot de passe sur la fausse page. Aucun compte n'a été ouvert, parce que chaque employé se connecte avec une clé de sécurité physique, et qu'une clé ne donne rien à un faux site.

Le même SMS, la même erreur humaine dans les deux entreprises. La différence ne s'est pas faite sur la vigilance des gens. Elle s'est faite sur ce que leur outil leur permettait de donner.

## Le mécanisme, sans jargon

La fausse page n'est pas seulement un piège qui récolte votre mot de passe pour plus tard. C'est un **relais** : tout ce que vous tapez est rejoué par l'attaquant sur la vraie page, en quelques secondes.

```mermaid
sequenceDiagram
  participant Vous
  participant Fausse as Fausse page
  participant Attaquant
  participant Vraie as Vraie page de connexion
  Vous->>Fausse: identifiant + mot de passe
  Fausse->>Attaquant: les transmet
  Attaquant->>Vraie: les tape
  Vraie-->>Vous: vous envoie un code par SMS
  Vous->>Fausse: tapez le code
  Fausse->>Attaquant: le transmet
  Attaquant->>Vraie: tape le code (encore valide)
  Vraie-->>Attaquant: session ouverte
```

C'est pour ça que le code par SMS, ou les six chiffres d'une application, ne l'arrêtent pas. Le code est valable trente secondes ou quelques minutes, et c'est largement assez. **Un code qu'on peut lire peut être lu pour quelqu'un d'autre.** C'est vous qui le donnez, de bonne foi, sur une page qui a l'air juste.

Une **clé de sécurité** (un petit objet USB ou NFC) ou une **passkey** (clé d'accès, la même chose intégrée à votre téléphone ou votre ordinateur) fonctionne autrement : il n'y a rien à lire ni à taper. La clé vérifie l'adresse du site qui la sollicite, et ne répond qu'au vrai. Sur une fausse page, elle reste muette. Il n'y a rien à relayer.

<details>
<summary><strong>Pour les techs</strong></summary>

- C'est de l'**hameçonnage en position d'intermédiaire (AitM)** : un proxy inverse ou un kit qui transmet identifiants et codes à usage unique en temps réel, souvent via un bot de messagerie. Code SMS, TOTP et notifications push sont tous relayables. Le push ajoute la **fatigue MFA** (des demandes répétées jusqu'à ce que quelqu'un accepte), que la correspondance de nombres ne corrige qu'en partie.
- **FIDO2 / WebAuthn** lie l'authentification à l'origine : le navigateur inclut l'origine du site dans ce que l'authentificateur signe, donc une réponse produite sur `semaphore-sso.example` ne vaut rien sur le vrai fournisseur d'identité. C'est ce que l'ANSSI, la CISA et le NIST appellent une MFA résistante à l'hameçonnage.
- **Une procédure de secours faible annule tout.** Si « j'ai perdu ma clé » retombe sur le SMS ou sur un appel au support, l'attaquant passera par là (c'est l'[épisode 1](/fr/le-faux-technicien-au-telephone/)). Deux clés par personne, et une récupération au moins aussi solide que la connexion.
- **Détection** : plusieurs comptes qui se connectent depuis la même nouvelle IP ou le même nouvel AS en quelques minutes, un nouvel appareil enregistré juste après une connexion, et des domaines ressemblants fraîchement enregistrés. Pouvoir révoquer toutes les sessions d'un compte en une commande compte plus qu'un tableau de bord parfait.
- L'accès conditionnel (appareil géré, lieu connu) limite ce qu'une session volée peut faire, mais les jetons peuvent encore être volés une fois la session ouverte : raccourcissez leur durée de vie sur les applications sensibles.
</details>

## Pourquoi ça marche

- **Ça ressemble à la routine.** Les mots de passe expirent, l'informatique envoie des messages, les pages de connexion demandent un code. Rien dans le SMS ne sort de l'ordinaire, donc rien n'éveille le soupçon.
- **Le moment est choisi.** Vendredi après-midi, une échéance à 17 h : on veut régler ça avant le week-end, et l'informatique est plus difficile à joindre pour vérifier.
- **La page est une copie parfaite.** Copier une page de connexion prend quelques minutes. L'adresse est la seule chose qui diffère, et sur un téléphone, la barre d'adresse est courte.
- **On nous a dit que le code nous protège.** La double authentification est un bon conseil, et elle arrête bien un mot de passe volé il y a des mois. Elle n'arrête pas un code tapé maintenant, sur la mauvaise page.
- **On a honte et on attend.** Quelqu'un qui se rend compte vendredi qu'il a tapé son mot de passe ne dit souvent rien jusqu'à lundi. Ça fait soixante heures pour l'attaquant.

## Les signaux

- Un SMS ou un mail qui vous demande de **vous connecter via un lien**, surtout pour une expiration, un compte suspendu ou une « activité inhabituelle ».
- **L'urgence avec une échéance** : « avant 17 h », « sous 24 heures », « sinon vous perdrez votre accès ».
- Une adresse qui **contient le nom de l'entreprise mais n'est pas son domaine habituel** (`entreprise-sso.example`, `entreprise.support-informatique.example`).
- Une page de connexion qui **demande le code juste après le mot de passe**, depuis un lien que vous n'êtes pas allé chercher.
- Un **code de connexion que vous n'avez pas demandé** arrive sur votre téléphone : quelqu'un tape votre mot de passe quelque part.

## Ce qu'on fait

**Pour vous**
1. Ne vous connectez jamais depuis un lien reçu par SMS ou par mail. Ouvrez l'application ou le portail de l'entreprise depuis vos favoris, ou tapez l'adresse vous-même. Si votre mot de passe a vraiment expiré, vous le verrez là.
2. Ne tapez jamais un code venant d'une connexion que vous n'avez pas lancée vous-même.
3. Si vous avez tapé quelque chose, prévenez l'informatique ou la sécurité **tout de suite**, même un vendredi soir. Dix minutes comptent plus que la gêne : ils peuvent fermer vos sessions avant que l'attaquant ne s'en serve.

**Pour votre équipe ou votre entreprise**
1. Écrivez une fois, et répétez, comment l'informatique contacte vraiment les gens : « nous n'envoyons jamais de lien de connexion par SMS ». Puis tenez-vous-y.
2. Rendez le signalement facile et sans reproche : un bouton ou un numéro, et un merci à chaque fois. Le collègue qui signale en cinq minutes, c'est celui qui sauve la journée.
3. Faites un exercice réaliste une fois par an, et mesurez le temps avant signalement, pas le taux de clics.

**Si vous êtes tech**
1. Déployez des clés de sécurité ou des passkeys, en commençant par les comptes qui ouvrent le plus de portes : administrateurs, support, finance, direction. Deux clés par personne.
2. Rendez la récupération aussi solide que la connexion : pas de retour au SMS ni à un appel sans rappel.
3. Alertez sur plusieurs comptes qui se connectent depuis une même nouvelle adresse, et sachez révoquer toutes les sessions et tous les jetons d'un compte en une seule étape.

## Si c'est déjà arrivé

- **Changez le mot de passe** depuis le vrai portail, adresse tapée à la main, et déconnectez toutes les sessions si l'option existe.
- **Prévenez immédiatement l'informatique ou la sécurité**, avec le SMS (une capture), l'heure à laquelle vous avez tapé et l'adresse de la page. Ils doivent révoquer les sessions, vérifier ce qui a été consulté et prévenir les collègues qui ont reçu le même SMS.
- Si vous **réutilisiez ce mot de passe ailleurs**, changez-le là aussi, en commençant par votre messagerie.
- Gardez le SMS, ne le supprimez pas : l'adresse et le numéro d'envoi aident à bloquer la vague suivante. Vous pouvez aussi le transférer au **33700**, le numéro de signalement des SMS frauduleux.

## Le vivre dans BREACH

Dans la boutique communautaire de [BREACH](https://breach-game.github.io/breach/), le **Dossier 38 : votre mot de passe a expiré** s'inspire de la campagne de l'été 2022. Dans la partie 1, vous êtes côté défense : vous lisez le SMS sur un téléphone de test, vous trouvez où mène son lien, vous comptez les comptes qui se connectent depuis une adresse inconnue et vous les fermez. Dans la partie 2, vous regardez l'équipe pilote qui testait des clés de sécurité : même SMS, mêmes erreurs, rien de perdu. Puis vous réécrivez la politique de connexion et vous décidez qui reçoit une clé en premier. La dernière mission raconte les faits, sources à l'appui.

{{< alert "circle-info" >}}
**À retenir**

- Un lien dans un SMS n'est jamais la porte d'entrée. Ouvrez l'application ou tapez l'adresse.
- Un code qu'on peut lire peut être lu pour quelqu'un d'autre. Les clés de sécurité et les passkeys ne se relaient pas.
- Vous avez tapé quelque chose ? Dites-le maintenant. Ce sont les minutes qui comptent, pas les reproches.
{{< /alert >}}

*Prochain épisode, jeudi : le téléphone de mamie, cinq SMS en trois jours.*

## Sources

- Group-IB, [campagne 0ktapus : Twilio, Cloudflare et plus de 130 autres victimes](https://www.group-ib.com/media-center/press-releases/0ktapus-campaign/) (août 2022)
- Twilio, [rapport d'incident : compromission de comptes d'employés et de clients](https://www.twilio.com/blog/august-2022-social-engineering-attack) (août à octobre 2022)
- Cloudflare, [les rouages d'une arnaque à l'hameçonnage sophistiquée, et comment nous l'avons arrêtée](https://blog.cloudflare.com/2022-07-sms-phishing-attacks) (août 2022)
