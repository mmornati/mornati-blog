---
title: 'Attaques ordinaires, épisode 3 : qui est branché sur votre box ?'
categories:
- security
tags:
- security
- cybersecurity
- home-network
- router
- iot
- smart-home
- ordinary-attacks
date: '2026-12-20T08:00:00+01:00'
draft: false
slug: qui-est-branche-sur-votre-box
translationKey: ordinary-attacks-03
series:
- Attaques ordinaires
series_order: 3
cover: cover.jpg
showHero: true
description: "Vous comptez les appareils de la maison, vous en trouvez douze. Votre box en voit treize. En 2024, le FBI a démantelé un réseau de plus de 200 000 box, caméras et disques réseau domestiques détournés, et en 2025, il a prévenu que de vieux routeurs étaient loués à des criminels. Leurs propriétaires n'ont rien remarqué. Pourquoi la box est la porte d'entrée de la maison, les quatre choses qui la laissent ouverte, les signaux, et les dix minutes qui la ferment, pour vous, votre famille et les lecteurs techniques."
summary: "Dimanche soir : douze appareils à la maison, treize sur la box. Le treizième est une prise connectée à quelques euros dont personne ne se souvient. Pourquoi des box et des caméras détournées finissent par cacher les attaques des autres, les quatre réglages qui laissent la porte d'entrée ouverte, et dix minutes de changements qui la ferment."
---

{{< badge >}}Pour tout le monde{{< /badge >}}

*Épisode 3 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Dimanche soir. Quelqu'un dans la famille dit que le Wi-Fi rame encore, alors vous ouvrez l'application de la box pour voir ce qui se passe. Tant que vous y êtes, vous comptez ce qui est connecté : trois téléphones, deux ordinateurs, une tablette, la télé, la console, l'enceinte de la cuisine, l'imprimante, la caméra du salon, l'ampoule connectée. Douze.

La box en voit treize.

Le treizième a un nom du genre `ESP-7C41`. Après une petite enquête familiale, quelqu'un se souvient : une prise connectée achetée quelques euros sur une place de marché, pour allumer la lampe du bureau depuis le téléphone. Elle marche, donc tout le monde l'a oubliée. Personne n'y a jamais rien changé, personne ne sait qui la fabrique, et elle parle à Internet tous les jours depuis un an.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-03-la-box/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 3 : qui est branché sur votre box ?" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 90 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **Raptor Train, septembre 2024.** Le FBI et le ministère américain de la Justice ont annoncé avoir pris le contrôle, puis neutralisé, un réseau de [plus de 200 000 appareils grand public détournés](https://www.justice.gov/archives/opa/pr/court-authorized-operation-disrupts-worldwide-botnet-used-peoples-republic-china-state), aux États-Unis et dans le monde : box et routeurs de particuliers et de petits bureaux, caméras IP, enregistreurs vidéo et disques réseau. Il était exploité par une entreprise travaillant pour un groupe de pirates soutenu par un État, et servait à cacher des attaques contre des administrations, des universités et l'armée derrière des connexions domestiques ordinaires.
- **De vieux routeurs à louer, mai 2025.** Le FBI [a prévenu que des routeurs en fin de vie](https://www.ic3.gov/PSA/2025/PSA250507), ceux que leur fabricant ne met plus à jour, étaient infectés puis revendus comme « proxys » : des criminels paient pour faire passer leur trafic par votre connexion, pour qu'il ait l'air de venir de chez vous. Deux de ces services ont été saisis au même moment.
- **Le point commun :** dans les deux cas, les propriétaires n'ont rien remarqué. Internet marchait, la caméra montrait toujours le salon, Netflix tournait. L'appareil faisait juste autre chose à côté.

C'est assez sérieux pour que le Royaume-Uni en ait fait une loi : depuis avril 2024, un produit connecté vendu là-bas [ne peut plus être livré avec un mot de passe par défaut universel](https://www.gov.uk/government/news/new-laws-to-protect-consumers-from-cyber-criminals-come-into-force-in-the-uk) comme `admin`, et son fabricant doit dire combien de temps il recevra des mises à jour de sécurité. Le règlement européen sur la cyberrésilience apportera des règles semblables dans l'UE dans les prochaines années. En attendant, les appareils déjà chez nous sont ce qu'ils sont.

## Le mécanisme, sans jargon

Votre box, c'est la porte d'entrée de la maison : tout ce qui arrive d'Internet ou qui en part passe par elle. La plupart d'entre nous n'ouvrent jamais ses réglages après le jour de l'installation. Quatre choses laissent souvent cette porte ouverte :

```mermaid
flowchart LR
  I["Internet"] <--> R["Votre box<br/>(la porte d'entrée)"]
  R --> A["1. Mot de passe admin<br/>imprimé dans la notice"]
  R --> B["2. Des portes ouvertes toutes seules<br/>pour n'importe quel appareil (UPnP)"]
  R --> C["3. Un code court qui remplace<br/>le mot de passe Wi-Fi (WPS)"]
  R --> D["4. Aucune mise à jour<br/>depuis des années"]
  R <--> H["Téléphones, ordinateurs,<br/>télé, caméra, prise à 3 €…"]
```

1. **Le mot de passe administrateur de la notice.** Le mot de passe qui ouvre les réglages de la box est souvent celui imprimé dans le manuel, le même pour des milliers de foyers, ou écrit sur une étiquette sous la box. N'importe qui sur votre Wi-Fi (un invité, un ami d'un ado, une prise compromise) peut s'y connecter avec.
2. **Des portes qui s'ouvrent toutes seules.** Une fonction appelée UPnP permet à n'importe quel appareil de la maison de demander à la box d'ouvrir une porte depuis Internet vers lui, et la box dit oui sans vous demander. La console s'en sert pour jouer en ligne. Une caméra bon marché peut s'en servir pour rendre sa vidéo accessible depuis tout Internet.
3. **Un code court à la place du mot de passe Wi-Fi.** Le WPS permet de connecter un appareil en appuyant sur un bouton ou en tapant un code à huit chiffres. Pratique, et beaucoup plus facile à deviner qu'un long mot de passe : sa faiblesse est connue depuis 2011.
4. **Pas de mises à jour.** Beaucoup de box se mettent à jour seules, beaucoup non, et les plus anciennes n'en reçoivent plus du tout. Leurs failles connues restent ouvertes pour toujours, et c'est exactement le sujet de l'alerte de 2025.

Derrière la porte, tous les appareils sont sur le même réseau : l'ordinateur du travail, les tablettes des enfants, et la prise à trois euros que personne n'a mise à jour depuis son achat. Si l'un d'eux est compromis, il voit tous les autres.

<details>
<summary><strong>Pour les techs</strong></summary>

- Les redirections de ports **UPnP IGD** sont créées sans authentification par n'importe quel client du réseau local. Regardez la table des redirections de la box : c'est souvent le moyen le plus rapide de trouver une caméra ou un NAS exposé à Internet.
- La vérification du **code PIN WPS** coupe les huit chiffres en deux moitiés vérifiées séparément, ce qui ramène l'espace de recherche à environ 11 000 essais. Le mode bouton est moins exposé, mais la plupart des box gardent le PIN actif quand le WPS est allumé.
- Vérifiez que l'**administration à distance depuis Internet** est coupée, et que les **serveurs DNS** de la box sont bien ceux que vous attendez : des DNS remplacés par un résolveur malveillant, c'est un classique des logiciels malveillants pour routeurs.
- Les botnets de proxys se voient surtout par un **envoi de données inhabituel la nuit** et des connexions vers beaucoup de destinations. Une box qui exporte ses statistiques (ou un Pi-hole ou un pare-feu en amont) les rend visibles.
- La vraie réponse pour les objets connectés, c'est l'**isolation** : un réseau invités ou un VLAN avec isolation des clients, pour qu'une prise compromise atteigne Internet et rien d'autre.
</details>

## Pourquoi ça marche

- **Personne n'est responsable de la box.** Au travail, il y a un service informatique. À la maison, la box a été installée par un technicien ou par la personne qui était là ce jour-là, et sa page de réglages n'a plus jamais été ouverte.
- **Ça marche, donc ça va.** Il n'y a pas de voyant « votre caméra fait partie d'un botnet ». Tant qu'Internet marche, personne ne regarde.
- **Le confort gagne.** L'UPnP et le WPS existent parce qu'ils simplifient la vie. Ils sont activés par défaut parce qu'une box qui « marche toute seule » génère moins d'appels au service client.
- **Les objets pas chers le sont pour une raison.** Une prise à six euros n'a aucun budget pour des mises à jour de sécurité. Souvent, personne ne sait qui la fabrique, donc personne ne la corrigera jamais.
- **Personne ne tient d'inventaire.** Une famille accumule des appareils pendant des années. On ne protège pas ce qu'on a oublié avoir.

## Les signaux

- La box liste un appareil que **personne à la maison ne reconnaît**.
- Le mot de passe administrateur de la box est **toujours celui de l'étiquette** ou de la notice.
- L'**UPnP ou le WPS** est activé, et vous ne savez pas pourquoi.
- La box n'a pas été **mise à jour depuis des années**, ou son fabricant ne la suit plus.
- L'**administration à distance** depuis Internet est activée.
- Les **serveurs DNS** de la box ne sont ni ceux de votre opérateur ni ceux que vous avez choisis.

## Ce qu'on fait

**Pour vous**
1. Ouvrez une fois la page de réglages de votre box (l'adresse et le mot de passe d'origine sont dans la notice ou sur l'étiquette). Changez le **mot de passe administrateur** pour une longue phrase rangée dans un gestionnaire de mots de passe : pas le même que celui du Wi-Fi, qu'on donne aux invités.
2. Coupez le **WPS** et l'**UPnP**. Si la console a ensuite besoin d'une porte pour jouer en ligne, ouvrez cette porte-là à la main, pour cet appareil-là.
3. Activez les **mises à jour automatiques**. Si votre box est fournie par votre opérateur, les mises à jour sont souvent automatiques, mais ces réglages restent les vôtres.

**Pour la famille**
1. Mettez les **objets connectés** (prises, ampoules, caméras, enceintes) sur le **réseau invités** : ils ont Internet, pas le reste de la maison.
2. Regardez la **liste des appareils connectés** une fois par saison, et notez qui est quoi. Ce que personne ne reconnaît est débranché jusqu'à ce que quelqu'un le reconnaisse.
3. Avant d'acheter un objet connecté, vérifiez **qui le fabrique** et **combien de temps il sera mis à jour**. Pas de nom, pas de mises à jour : non merci.

**Si vous êtes tech**
1. Remplacez les routeurs qui ne reçoivent plus de mises à jour. Regardez la liste de fin de vie du fabricant ; l'alerte du FBI de 2025 cite plusieurs modèles.
2. Coupez l'administration à distance, vérifiez les DNS, et exportez les journaux ou les statistiques de trafic de la box quelque part où vous les regarderez.
3. Isolez les objets connectés sur leur propre réseau ou VLAN, et tenez un inventaire simple (les baux DHCP sont un bon début), à la maison comme au bureau.

## Si c'est déjà arrivé

Si vous trouvez un appareil inconnu, ou des réglages que vous n'avez pas faits :

- **Changez le mot de passe du Wi-Fi.** Tous les appareils doivent se reconnecter, et l'inconnu disparaît. Reconnectez un par un ceux que vous connaissez.
- Si le **mot de passe administrateur ou les DNS ont été changés** sans vous, remettez la box en configuration d'usine, mettez-la à jour, puis réglez-la avec les étapes ci-dessus. Si la box appartient à votre opérateur, appelez-le.
- Une caméra, un disque réseau ou une prise suspects : **débranchez-les**, mettez-les à jour ou réinitialisez-les, et demandez-vous s'ils doivent vraiment revenir sur le réseau.
- [17Cyber](https://www.17cyber.gouv.fr) vous guide pour la suite.

## Le vivre dans BREACH

La saison 10 de [BREACH](https://breach-game.github.io/breach/), **La maison**, se joue dans une maison de famille plutôt que dans une entreprise. **1. L'inventaire** vous fait compter les appareils de la famille Lemerle (elle en pense douze, la box en voit treize), et **2. La box** vous fait ouvrir ses réglages avec le mot de passe de la notice, trouver la porte que l'UPnP a ouverte pour la caméra, et corriger les six réglages ci-dessus, y compris la discussion avec une ado de seize ans à propos de sa console. Chaque débrief se termine par une fiche « à faire chez toi ». Le parcours **Sécuriser sa maison** met tout ça dans l'ordre, avec quatre histoires vraies.

{{< alert "circle-info" >}}
**À retenir**

- On ne protège que ce qu'on sait avoir. Comptez vos appareils.
- Changez le mot de passe admin de la box, coupez le WPS et l'UPnP, activez les mises à jour.
- Les objets connectés vont sur le réseau invités. Les routeurs sans mises à jour vont au recyclage.
{{< /alert >}}

*Prochain épisode, mardi : « votre mot de passe a expiré », le SMS du service informatique.*

## Sources

- Ministère américain de la Justice, [opération autorisée par un tribunal contre un botnet mondial utilisé par un groupe soutenu par un État](https://www.justice.gov/archives/opa/pr/court-authorized-operation-disrupts-worldwide-botnet-used-peoples-republic-china-state) (septembre 2024)
- FBI, [alerte I-050725-PSA sur les routeurs en fin de vie](https://www.ic3.gov/PSA/2025/PSA250507) (mai 2025)
- Gouvernement britannique, [entrée en vigueur des nouvelles lois sur la sécurité des produits connectés](https://www.gov.uk/government/news/new-laws-to-protect-consumers-from-cyber-criminals-come-into-force-in-the-uk) (avril 2024)
