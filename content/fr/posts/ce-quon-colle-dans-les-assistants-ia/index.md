---
title: "Attaques ordinaires, épisode 2 : ce qu'on colle dans les assistants IA"
categories:
- security
tags:
- security
- cybersecurity
- ai
- llm
- shadow-ai
- data-protection
- ordinary-attacks
date: '2026-12-18T08:00:00+01:00'
draft: false
slug: ce-quon-colle-dans-les-assistants-ia
translationKey: ordinary-attacks-02
series:
- Attaques ordinaires
series_order: 2
cover: cover.jpg
showHero: true
description: "Un contrat à résumer avant lundi, un assistant IA sur le téléphone, et trente pages collées d'un coup. Des ingénieurs d'un grand fabricant de puces ont fait la même chose avec du code source en 2023, des milliers de conversations partagées se sont retrouvées dans les moteurs de recherche en 2025, et dans une étude, plus d'un fichier sur cinq envoyé à ces outils contenait des données sensibles. Où va vraiment ce que vous collez, pourquoi tout le monde le fait, les signaux, et ce qu'on fait, pour vous, votre équipe et celles et ceux qui gèrent les systèmes."
summary: "Vendredi, 17 h 40, trente pages d'un contrat confidentiel collées dans un assistant IA personnel. Le résumé est parfait, et le contrat a quitté l'entreprise. Les quatre endroits où finit votre texte, pourquoi interdire ces outils ne marche pas, et les trois gestes qui marchent : nettoyer avant de coller, un outil validé pour tous, et un filtre sur ce qui sort."
---

{{< badge >}}Au travail{{< /badge >}}

*Épisode 2 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Vendredi, dix-huit heures moins vingt. Votre responsable vous transfère un contrat de service de trente pages avec un petit mot : « Tu peux m'envoyer une synthèse des risques avant la réunion de lundi ? »

Vous avez un train à prendre. Sur votre téléphone, il y a l'assistant IA que vous utilisez pour tout : les recettes, les messages d'anniversaire, les mails en anglais. Vous copiez tout le contrat, vous le collez, et vous tapez « résume les principaux risques pour nous ». Trente secondes plus tard, la réponse est excellente : cinq points, la clause de pénalité repérée, une question à poser au client. Vous la transférez à votre responsable avec un pouce levé.

Personne n'a été attaqué. Rien n'a été volé. Mais le nom du client, le prix, la clause de pénalité et la signature du directeur financier sont maintenant dans un compte personnel, chez un service avec qui votre entreprise n'a aucun contrat, dans un historique que vous ne viderez probablement jamais.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-02-ce-quon-colle/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 2 : ce qu'on colle dans les assistants IA" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 90 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Un grand fabricant de puces, printemps 2023.** Quelques semaines après avoir autorisé ses ingénieurs à utiliser ChatGPT, Samsung a découvert que des employés y avaient collé du code source interne et des notes de réunion, pour corriger des bugs et rédiger des comptes rendus. En mai, une note interne [a interdit les outils d'IA générative sur les appareils et les réseaux de l'entreprise](https://www.bloomberg.com/news/articles/2023-05-02/samsung-bans-chatgpt-and-other-generative-ai-use-by-staff-after-leak), en invoquant le risque de ne plus pouvoir récupérer ni supprimer ces données. Personne n'a été piraté : des gens faisaient leur travail plus vite.
- **Les conversations partagées, été 2025.** La fenêtre de partage de ChatGPT avait une case à cocher : *Rendre cette conversation visible*. Des gens la cochaient pour envoyer une conversation à un collègue, sans comprendre que ça voulait dire aussi aux moteurs de recherche. Des milliers de conversations, certaines avec des noms, des CV ou du travail confidentiel, [étaient trouvables sur Google](https://www.theregister.com/2025/08/01/openai_removes_chatgpt_selfdoxing_option/) avant qu'OpenAI ne retire l'option le 31 juillet 2025.
- **Ce que mesurent les entreprises.** Harmonic Security a analysé les requêtes et les fichiers envoyés aux outils d'IA par les employés de ses clients pendant trois mois de 2025 : [22 % des fichiers et environ 4 % des requêtes contenaient des données sensibles](https://www.helpnetsecurity.com/2025/08/05/genai-sensitive-data-exposure/), le code source en tête, souvent via des comptes personnels.

## Le mécanisme, sans jargon

Coller un texte dans un assistant IA donne l'impression d'écrire dans un carnet. C'est plus proche d'un mail envoyé à une entreprise que vous ne connaissez pas, et qui en garde une copie.

```mermaid
flowchart LR
  A["Vous<br/>(dans l'entreprise)"] -->|coller| B["Un service d'IA<br/>compte personnel"]
  B --> C["1. Gardé dans l'historique"]
  B --> D["2. Peut-être utilisé pour l'entraînement<br/>(selon les réglages)"]
  B --> E["3. Partagé par un lien"]
  B --> F["4. Exposé si le compte<br/>est volé"]
```

Quatre choses peuvent arriver à ce que vous collez, et aucune n'a besoin d'un attaquant :

1. **Ça quitte l'entreprise.** Sur un compte personnel, l'entreprise n'a aucun contrat avec le service, aucun mot à dire sur la durée de conservation, et aucun moyen de demander la suppression.
2. **Ça reste.** La plupart des assistants gardent votre historique pour que vous puissiez y revenir. Des mois plus tard, le contrat est toujours là.
3. **Ça peut servir à entraîner le prochain modèle**, selon le service et des réglages que la plupart des gens n'ouvrent jamais. Les offres entreprise l'excluent en général, les offres grand public souvent pas par défaut.
4. **Ça peut devenir public** : un lien de partage envoyé à la mauvaise personne ou indexé par un moteur de recherche, ou un compte pris avec un mot de passe réutilisé ailleurs (ce sera un prochain épisode). Tout l'historique part avec.

<details>
<summary><strong>Pour les techs</strong></summary>

- Le risque est surtout une question de **gouvernance des données**, pas de comportement du modèle : durée de conservation, exclusion de l'entraînement, localisation des données, sous-traitants, et existence d'un accord de traitement avec le fournisseur. Les offres entreprise proposent en général l'absence d'entraînement sur vos données, le SSO, des réglages de conservation et des journaux d'audit. Les offres grand public, non.
- Les données sensibles sortent aussi par **les fonctions d'IA intégrées à d'autres outils** (extensions de navigateur, transcripteurs de réunion, correcteurs), pas seulement par les fenêtres de chat. Un inventaire demande des journaux réseau, pas seulement un questionnaire.
- Une **passerelle ou une règle DLP** sur le trafic vers les domaines d'IA peut repérer les gros collages et envois de fichiers, bloquer les motifs de secrets connus (clés d'API, IBAN, numéros d'identité) et rediriger vers l'outil validé. C'est un garde-fou, pas un mur : un téléphone en 4G passe à côté, et c'est pour ça que l'outil validé doit être assez bon pour qu'on le préfère.
- Au regard du RGPD, coller des données personnelles de clients ou d'employés dans un service non validé, c'est un transfert à un sous-traitant sans contrat : c'est l'affaire du DPO, pas seulement de l'informatique.
</details>

## Pourquoi ça marche

Parce que ces outils sont vraiment utiles, et que les gens qui les utilisent essaient de bien faire leur travail.

- **Ça fait gagner un vrai temps.** Résumer trente pages en trente secondes, ce n'est pas de la paresse, c'est l'usage prévu de l'outil. L'interdire, c'est demander aux gens d'être plus lents que leurs collègues.
- **Ça a l'air privé.** Une fenêtre de chat ressemble à une conversation avec soi-même. Rien à l'écran ne dit « vous envoyez ceci à une autre entreprise ».
- **Personne n'a dit ce qui est permis.** Dans beaucoup d'entreprises, il n'y a ni outil validé ni règle. Alors chacun utilise son propre compte, et personne ne le déclare : c'est ce qu'on appelle l'*IA fantôme*.
- **Les conséquences sont invisibles.** Rien ne casse le lendemain. Les données sont ailleurs, tranquillement, jusqu'à ce qu'une fuite, une procédure judiciaire ou un lien partagé les fasse ressortir.

## Les signaux

Arrêtez-vous dix secondes avant de coller si :

- Le texte contient des **noms de clients, de collègues ou de patients**, des montants, des conditions de contrat, ou quoi que ce soit marqué confidentiel.
- Il contient du **code, des fichiers de configuration, des journaux ou des clés** : les secrets s'y cachent plus souvent qu'on ne croit.
- Vous utilisez un **compte personnel**, ou vous ne savez pas si votre entreprise a un outil validé.
- Vous êtes sur le point de cliquer sur **partager**, et vous n'avez pas vérifié qui peut voir le lien.
- Un collègue dit « moi je colle tout, ça va » : peut-être, si c'est l'outil validé. Demandez lequel.

## Ce qu'on fait

**Pour vous**
1. Avant de coller, retirez les noms, les montants, les identifiants et les secrets. « Client A, montant X » donne le même résumé.
2. Utilisez l'outil validé par votre entreprise, avec votre compte professionnel. S'il n'y en a pas, demandez : vous n'êtes sûrement pas le seul à en avoir besoin.
3. Ouvrez une fois les réglages de votre assistant : désactivez l'entraînement sur vos conversations si c'est possible, et supprimez l'historique inutile.

**Pour votre équipe ou votre entreprise**
1. Fournissez un outil d'IA validé, avec un contrat qui exclut l'entraînement sur vos données, et assez bon pour que les gens le préfèrent au leur.
2. Écrivez une règle d'une page qui dit ce qu'on peut y mettre (public, interne) et ce qu'on n'y met jamais (données clients, données de santé, secrets), avec des exemples.
3. Rendez ça normal : chacun doit pouvoir dire « j'ai utilisé l'IA pour ça » sans crainte. On ne protège pas ce que personne ne déclare.

**Si vous êtes tech**
1. Cartographiez où vont les données : journaux du proxy et du DNS vers les services d'IA, extensions de navigateur, fonctions d'IA activées dans vos outils SaaS.
2. Placez une passerelle ou une règle DLP devant les domaines d'IA : repérez les gros envois et les motifs de secrets, et orientez vers l'outil validé.
3. Imposez le SSO sur l'outil validé, réglez sa durée de conservation, et désactivez le partage public des conversations quand le produit le permet.

## Si c'est déjà arrivé

Si vous avez collé quelque chose que vous n'auriez pas dû :

- **Supprimez la conversation** de l'historique, et vérifiez si vous en avez partagé le lien. Si oui, supprimez le lien.
- **Prévenez votre responsable, ou votre équipe sécurité ou le DPO.** Ce n'est pas un aveu, c'est une information : ils devront peut-être vérifier les conditions du service, et si des données personnelles sont en jeu, le RGPD leur impose des délais.
- **Si c'était un secret** (un mot de passe, une clé d'API, un jeton), considérez-le comme fuité : changez-le maintenant. Un secret collé chez un tiers n'est plus un secret.

## Le vivre dans BREACH

Dans la boutique communautaire de [BREACH](https://breach-game.github.io/breach/), le **Dossier 17 : ce qu'on colle** s'inspire du cas de 2023 : sous mandat, vous repérez les gros envois dans le journal d'une passerelle d'IA, vous écrivez le filtre qui garde le confidentiel à la maison, et la dernière mission raconte les faits, sources à l'appui. Le **Hors-série : IA fantôme** vous place dans une agence de recrutement où personne n'a déclaré utiliser d'IA : avec la DPO, vous retrouvez dans les journaux où partent les CV.

{{< alert "circle-info" >}}
**À retenir**

- Coller dans une IA, c'est envoyer dehors. Ne collez que ce que vous enverriez par mail à un inconnu.
- Utilisez l'outil validé avec votre compte pro. S'il n'existe pas, demandez-le.
- Si vous avez collé un secret, ce n'en est plus un : changez-le.
{{< /alert >}}

*Prochain épisode, dimanche : qui est branché sur votre box ?*

## Sources

- Bloomberg, [Samsung interdit l'IA à ses employés après une fuite via ChatGPT](https://www.bloomberg.com/news/articles/2023-05-02/samsung-bans-chatgpt-and-other-generative-ai-use-by-staff-after-leak) (mai 2023)
- The Register, [OpenAI retire l'option qui rendait les conversations partagées trouvables](https://www.theregister.com/2025/08/01/openai_removes_chatgpt_selfdoxing_option/) (août 2025)
- Help Net Security, [Harmonic Security : données sensibles dans les fichiers et les requêtes envoyés aux IA, T2 2025](https://www.helpnetsecurity.com/2025/08/05/genai-sensitive-data-exposure/)
