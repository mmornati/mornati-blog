---
title: "Attaques ordinaires, épisode 17 : le Wi-Fi du café de gare, vu honnêtement"
categories:
- security
tags:
- security
- wi-fi
- evil-twin
- travel
- phishing
- ordinary-attacks
date: '2027-01-17T08:00:00+01:00'
draft: false
slug: le-wi-fi-du-cafe-de-gare-vu-honnetement
translationKey: ordinary-attacks-17
series:
- Attaques ordinaires
series_order: 17
cover: cover.jpg
showHero: true
description: "Vingt minutes avant le train, deux réseaux au café de la gare, Café Invités et Café Invités 5G, et une page d'accueil qui vous demande de vous identifier avec votre messagerie ; sauf que le café n'a jamais créé ce réseau. Un regard honnête sur le Wi-Fi public : grâce au chiffrement, un voisin voit le nom des sites que vous visitez, pas ce que vous lisez ni ce que vous tapez ; les vrais risques sont ailleurs, comme les faux réseaux pour lesquels un homme a été inculpé en Australie en 2024, qui demandaient aux passagers d'aéroports et d'avions leurs identifiants de messagerie. Pourquoi « jamais de Wi-Fi public » est un conseil dépassé, et la seule règle qui le remplace."
summary: "« Jamais de Wi-Fi public » était un bon conseil en 2010. Aujourd'hui presque tout est chiffré, et les vrais dangers sont un réseau jumeau qui demande votre mot de passe, un dossier partagé avec toute la salle, et un ordinateur qui rejoint tout ce qui porte un nom familier."
---

{{< badge >}}Pour tout le monde{{< /badge >}}

*Épisode 17 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Café de gare, vingt minutes avant le train. Vous ouvrez l'ordinateur. Deux réseaux : **Cafe-Invites**, et **Cafe-Invites-5G**, avec un meilleur signal. Un autocollant sur la table dit même « Wi-Fi plus rapide : Cafe-Invites-5G ».

Vous prenez le plus rapide. Une page d'accueil s'ouvre, aux couleurs du café : *Bienvenue ! Pour vous connecter, identifiez-vous avec votre messagerie.* Deux champs : adresse e-mail, mot de passe de la messagerie.

Le café n'a jamais créé ce réseau. Et une page de Wi-Fi n'a jamais besoin du mot de passe de votre messagerie.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-17-le-wifi/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 17 : le Wi-Fi du café de gare" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 109 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui se passe vraiment

- **D'abord, la bonne nouvelle.** Aujourd'hui, la très grande majorité des pages web sont chargées en HTTPS, le cadenas dans la barre d'adresse : le [rapport de transparence de Google](https://transparencyreport.google.com/https/overview) montre des chargements chiffrés dans Chrome bien au-dessus de 90 % sur toutes les grandes plateformes. Sur un Wi-Fi partagé, un voisin (ou le patron du café) peut voir **quels sites** vous consultez, mais pas ce que vous y lisez, tapez ou téléchargez. L'image du pirate à la table d'à côté qui lit vos e-mails appartient, pour l'essentiel, au passé.
- **Le vrai risque : le faux réseau.** En juin 2024, la police fédérale australienne a [inculpé un homme](https://afp.gov.au/news-centre/media-release/man-charged-over-creation-evil-twin-free-wifi-networks-access-personal) soupçonné d'avoir créé de faux Wi-Fi gratuits, des « jumeaux maléfiques », dans plusieurs aéroports et sur des vols intérieurs. Ceux qui s'y connectaient arrivaient sur une page qui leur demandait de s'identifier avec leur messagerie ou leur réseau social. Selon la police, des dizaines d'identifiants d'autres personnes ont été trouvés sur ses appareils. (Ce sont des accusations ; l'affaire est devant la justice.) Le point de départ : du personnel de la compagnie a remarqué un réseau suspect pendant un vol.

Le danger n'est donc pas le Wi-Fi lui-même. C'est la page qui demande ce qu'elle n'a pas à demander.

## Le mécanisme, sans jargon

Ce qui circule sur le Wi-Fi du café ressemble à une lettre dans une **boîte fermée à clé** : tout le monde voit l'adresse sur la boîte (le nom du site), personne ne peut l'ouvrir sans la clé. C'est ce que fait le cadenas.

Les attaques qui marchent contournent la boîte :

```mermaid
flowchart LR
  Y[Votre ordinateur] --> R[Vrai réseau : Cafe-Invites]
  Y --> T[Réseau jumeau : Cafe-Invites-5G]
  T --> P[Fausse page d'accueil]
  P --> X[Votre mot de passe de messagerie, chez eux]
  R --> S[Sites : cadenas, noms visibles]
```

1. **Le réseau jumeau.** N'importe qui peut créer un réseau avec n'importe quel nom, un téléphone dans un sac à dos suffit. Sa page d'accueil demande un mot de passe « pour se connecter » : c'est ça, le vol.
2. **Les voisins.** Sur certains réseaux invités, tous les appareils peuvent se parler. Un dossier laissé en partage, ou un vieux service qui écoute sur votre ordinateur, est à portée de toute la salle.
3. **La connexion automatique.** Votre ordinateur se souvient de tous les réseaux qu'il a rejoints. Un réseau qui porte le nom de celui de votre dernier hôtel, et il s'y connecte tout seul, sans demander.

C'est pour ça que le vieux conseil, *jamais de Wi-Fi public*, est dépassé. Le nouveau est plus simple : **ne jamais taper un mot de passe dans une page de Wi-Fi**.

<details>
<summary><strong>Pour les techs</strong></summary>

- **Ce qui fuit sur un réseau ouvert avec HTTPS** : les requêtes DNS (sauf DoH/DoT), le SNI de la poignée de main TLS (tant que ECH n'est pas généralisé), les adresses IP, le volume et le rythme du trafic. Pas le contenu, pas les chemins, pas les cookies.
- **HSTS et sa liste de préchargement** empêchent le retour en HTTP sur les sites qui les utilisent ; le portail captif est le seul moment où l'utilisateur accepte une page en HTTP simple, d'où son usage par les réseaux jumeaux.
- **Evil twin / point d'accès pirate** : même SSID ou un nom proche, signal plus fort, hameçonnage par portail captif. Côté exploitant, détection par le WIDS / la détection de points d'accès pirates du contrôleur.
- **Isolation des clients** (AP isolation) sur les réseaux invités pour bloquer le trafic entre appareils ; côté ordinateur, le profil « réseau public » du système coupe la découverte et le partage.
- **OWE (Wi-Fi Enhanced Open)** chiffre le trafic de chaque client sur un réseau ouvert sans mot de passe ; il n'authentifie pas le point d'accès, donc il n'arrête pas un jumeau.
- **Réseaux enregistrés** : élaguer la liste, désactiver la connexion automatique aux réseaux ouverts ; pour les postes d'entreprise, le pousser par stratégie.
- **VPN** : utile pour atteindre les outils internes et cacher les métadonnées DNS/SNI au réseau local ; il ne protège pas un mot de passe tapé dans une page d'hameçonnage.
</details>

## Pourquoi ça marche

- **« Plus rapide », « 5G », « Gratuit »** : on choisit le réseau qui sonne le mieux, et le jumeau sonne toujours le mieux.
- **Les pages d'accueil sont normales.** Hôtels, trains et aéroports nous ont appris à remplir un formulaire pour avoir Internet.
- **Se connecter avec…** On a l'habitude des boutons qui utilisent notre messagerie ou notre compte social pour se connecter ailleurs, alors une page qui le demande ne choque pas.
- **La hâte.** Vingt minutes avant le train, on veut la connexion, pas une réflexion.
- **Nos appareils veulent nous aider.** Connexion automatique et partage sont des fonctions utiles, jusqu'au jour où elles ne le sont plus.

## Les signaux

- **Deux réseaux** au nom presque identique, dont un « plus rapide » ou « 5G » que le personnel ne connaît pas.
- Une page d'accueil qui demande le mot de passe de votre **messagerie, réseau social ou compte pro**.
- Une page d'accueil qui **n'est pas sur le domaine habituel** du café, ou qui demande un numéro de carte « pour vérifier ».
- Votre ordinateur **se connecte tout seul** à un réseau que vous ne vous souvenez pas avoir choisi.
- Un avertissement du navigateur sur un **certificat**, sur un site que vous utilisez tous les jours.

## Ce qu'on fait

**Pour vous**
1. **Demandez au personnel le nom exact du réseau**, et vérifiez que c'est celui que vous rejoignez.
2. **Ne tapez jamais de mot de passe dans une page de Wi-Fi.** Au plus une adresse e-mail, un numéro de chambre, un code de billet ; jamais le mot de passe de quoi que ce soit.
3. Pour le sensible (banque, administration, santé), passez par le **partage de connexion de votre téléphone** : c'est votre propre réseau.
4. De temps en temps, **supprimez les réseaux enregistrés** que vous n'utilisez plus, et coupez la connexion automatique aux réseaux ouverts.

**Pour votre équipe ou votre entreprise**
1. Des ordinateurs pro avec **partage et découverte coupés** sur les réseaux publics (le profil « réseau public »).
2. Un **VPN d'entreprise** pour les outils internes, pour que rien d'interne ne soit jamais joint directement depuis un café.
3. Donnez aux collègues qui voyagent **la seule règle** : aucun mot de passe sur une page de Wi-Fi, et signaler toute page qui en demande un.

**Si c'est vous qui gérez le Wi-Fi** (café, hôtel, invités au bureau)
1. **Isolez les clients** entre eux sur le réseau invités.
2. **Surveillez les réseaux jumeaux** avec la détection de points d'accès pirates du contrôleur, et affichez le nom exact du réseau là où les clients le voient.
3. Préférez un **Wi-Fi ouvert chiffré** (Enhanced Open) si votre matériel le permet, et ne demandez jamais de mot de passe sur votre page d'accueil.

## Si c'est déjà arrivé

- **Changez tout de suite le mot de passe** tapé dans la page de Wi-Fi, depuis un autre réseau, et partout où vous l'aviez réutilisé.
- **Activez la double authentification** sur ce compte si ce n'était pas fait, et vérifiez les sessions actives et les options de récupération.
- **Oubliez le réseau** sur votre appareil pour qu'il ne s'y reconnecte pas.
- **Prévenez le café** (ou la compagnie aérienne, l'hôtel) : ils ne savent peut-être pas qu'un jumeau tourne chez eux.
- Si c'était un compte pro, **prévenez tout de suite votre service informatique** : c'est un mot de passe volé, pas un mauvais Wi-Fi.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), le hors-série **L'Escale** est exactement cet épisode, vu du côté du café et en audit uniquement : dans **1. Ce qu'on voit vraiment**, vous lisez une capture et découvrez que les voyageurs ne montrent que le nom des sites, dans **2. Le jumeau**, vous suivez un autocollant « Wi-Fi plus rapide » jusqu'à un réseau que le café n'a jamais créé et le faites retirer, dans **3. Les voisins**, vous fermez le chemin entre clients, et dans **4. Avant le train**, vous faites le ménage dans les réseaux enregistrés de votre propre ordinateur. Le parcours **En déplacement** relie le tout aux QR codes et aux messages qui imitent un service connu.

{{< alert "circle-info" >}}
**À retenir**

- Sur le Wi-Fi du café, un voisin voit quels sites, pas ce que vous y faites.
- Le vrai danger, c'est une page qui demande un mot de passe « pour se connecter ».
- Jamais de mot de passe dans une page de Wi-Fi. Le partage de connexion du téléphone pour le sensible.
{{< /alert >}}

*Prochain épisode, mardi : le mot de passe volé il y a quatre ans.*

## Sources

- Google, [Le chiffrement HTTPS sur le Web, rapport de transparence](https://transparencyreport.google.com/https/overview)
- Australian Federal Police, [Man charged over creation of 'evil twin' free WiFi networks to access personal data](https://afp.gov.au/news-centre/media-release/man-charged-over-creation-evil-twin-free-wifi-networks-access-personal) (juin 2024)
