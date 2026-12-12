---
title: "Attaques ordinaires, épisode 11 : la caméra du salon"
categories:
- security
tags:
- security
- cybersecurity
- iot
- cameras
- smart-home
- privacy
- ordinary-attacks
date: '2027-01-05T08:00:00+01:00'
draft: false
slug: la-camera-du-salon
translationKey: ordinary-attacks-11
series:
- Attaques ordinaires
series_order: 11
cover: cover.jpg
showHero: true
description: "Dimanche soir, une notification : nouvelle connexion au compte de votre caméra, depuis une ville où vous n'êtes jamais allé. La caméra filme le salon où jouent les enfants. En 2016, des centaines de milliers de caméras et d'enregistreurs ont été pris avec une soixantaine de mots de passe d'usine et ont fait tomber de grands sites web ; en 2021, un seul compte de support chez un fabricant pouvait voir plus de 150 000 caméras de clients. Les clés qu'a vraiment une caméra de maison, celles que vous contrôlez, et les cinq minutes qui ferment la plupart d'entre elles."
summary: "Une caméra de maison a plus de clés que son propriétaire ne le croit : le mot de passe d'usine, celui du compte, les partages oubliés, et le nuage du fabricant. Ce qui s'est passé avec le botnet de caméras de 2016 et l'intrusion chez un fabricant en 2021, et la routine de cinq minutes qui ferme les portes que vous contrôlez."
---

{{< badge >}}Pour tout le monde{{< /badge >}}

*Épisode 11 d'[Attaques ordinaires](/fr/attaques-ordinaires-la-securite-expliquee-a-tout-le-monde/), une série sur de vraies situations de sécurité, racontées sans jargon.*

## La scène

Dimanche, 21 h 14. Votre téléphone vibre : une notification de l'application de la caméra. *Nouvelle connexion à votre compte : Cracovie, Pologne, Chrome sous Windows.* Vous n'êtes jamais allé à Cracovie.

La caméra est dans le salon. Vous l'avez achetée il y a deux ans pour surveiller le chien pendant la journée, puis elle est restée. Les enfants jouent là. L'application montre l'image en direct, comme d'habitude. Rien ne cloche. Et c'est justement la question : si quelqu'un d'autre regardait, est-ce que quelque chose serait différent ?

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-11-la-camera/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 11 : la caméra du salon" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*L'épisode en 91 secondes (avec le son, sous-titres inclus). L'anglais et l'italien sont dans la barre de contrôle.*

## Ce qui s'est vraiment passé

- **L'essaim de caméras, 2016.** Un logiciel malveillant appelé Mirai parcourait Internet à la recherche de caméras, d'enregistreurs vidéo et de routeurs, et essayait de s'y connecter avec [une courte liste d'une soixantaine d'identifiants et mots de passe d'usine](https://www.cisa.gov/ncas/alerts/TA16-288A) (`admin/admin`, `root/12345`…). Des centaines de milliers d'appareils ont répondu. Le 21 octobre 2016, ensemble, ils ont submergé Dyn, une entreprise qui indique aux navigateurs où se trouvent les sites web, et [de grands sites sont restés inaccessibles pendant des heures](https://krebsonsecurity.com/2016/10/hacked-cameras-dvrs-powered-todays-massive-internet-outage/) aux États-Unis et en Europe. Les propriétaires des caméras n'ont rien remarqué.
- **Les clés du fabricant, 2021.** En mars 2021, des intrus sont entrés chez Verkada, un fabricant de caméras de sécurité connectées au nuage, par un compte de support, puis ont obtenu un accès administrateur. D'après la Federal Trade Commission américaine, ils [pouvaient voir plus de 150 000 caméras de clients en direct](https://www.bleepingcomputer.com/news/security/verkada-to-pay-295m-for-security-failures-leading-to-breaches/) : hôpitaux, écoles, prisons, entreprises. Verkada conteste l'ampleur mais a conclu un accord avec la FTC en 2024 : 2,95 millions de dollars et un programme de sécurité.

Le premier cas, c'est la porte qu'on laisse ouverte. Le second, une porte qu'on ne voit pas. La plupart des caméras de maison ont les deux.

## Le mécanisme, sans jargon

Une caméra de maison a plus de clés que son propriétaire ne le croit :

1. **Le mot de passe d'usine**, sur la caméra elle-même. Sur les modèles anciens ou bon marché, c'est le même sur tous les exemplaires, imprimé dans la notice. S'il n'a jamais été changé et que la caméra est joignable depuis Internet, un robot le trouvera.
2. **Le mot de passe de votre compte**, sur l'application du fabricant. S'il est réutilisé d'un autre site qui a fuité ([épisode 6](/fr/un-mot-de-passe-mille-portes/)), n'importe qui peut se connecter à votre place, de Cracovie ou d'ailleurs. C'est ce que disait la notification.
3. **Les partages** : le vieux téléphone vendu toujours connecté, la baby-sitter invitée il y a deux étés, un ancien colocataire, un proche qui est parti. Chaque partage est une clé que vous avez donnée.
4. **Le nuage du fabricant.** La vidéo passe souvent par ses serveurs. Son personnel, ses outils de support et sa sécurité sont une clé que vous ne tenez pas.

```mermaid
flowchart LR
  F[Mot de passe d'usine] --> CAM((Caméra))
  A[Mot de passe du compte] --> CAM
  S[Partages oubliés] --> CAM
  M[Nuage du fabricant] -.-> CAM
```

La quatrième, vous ne la contrôlez pas. Les trois premières, si, ainsi que **l'endroit où la caméra regarde** : une caméra qui filme la porte d'entrée est un outil de sécurité ; une caméra qui filme la chambre des enfants ou la salle de bains est un risque qu'il faut être sûr de vouloir.

<details>
<summary><strong>Pour les techs</strong></summary>

- **N'exposez jamais caméras ou enregistreurs directement sur Internet** : pas de redirection de port, UPnP désactivé sur la box. Utilisez le relais du fabricant ou votre propre VPN pour les voir à distance.
- **Segmentez** : caméras et autres objets connectés sur leur propre VLAN ou réseau invité, sans accès au reste du réseau de la maison, et idéalement autorisés à joindre seulement les serveurs du fabricant.
- **Mises à jour du micrologiciel** automatiques ; vérifiez la durée de support avant d'acheter. Une caméra qui ne reçoit plus de mises à jour se remplace ou s'isole.
- **La réglementation rattrape son retard** : depuis avril 2024, le Royaume-Uni interdit les mots de passe par défaut universels sur les produits connectés grand public, et le Cyber Resilience Act européen imposera des mises à jour de sécurité et l'absence de vulnérabilités exploitables connues à la vente. Ça ne corrige pas les caméras déjà en rayon ou aux murs.
- **En installation 100 % locale** (RTSP vers un enregistreur maison comme Frigate), le nuage de la caméra peut être bloqué entièrement au pare-feu, ce qui retire la quatrième clé, au prix de la maintenance.
- **Vérifiez le compte** : sessions actives, appareils liés, utilisateurs partagés et intégrations (assistants vocaux, services d'automatisation) sont autant d'entrées.
</details>

## Pourquoi ça marche

- **« Prêt à l'emploi » veut dire « personne ne l'a configuré ».** La caméra marche dès le déballage, donc personne ne change rien.
- **Une caméra n'a pas d'écran.** Aucune alerte, aucun bandeau « quelqu'un d'autre regarde ». Les caméras infectées continuaient à faire leur travail.
- **Les partages sont éternels.** Personne ne retire la baby-sitter après l'été, ni le vieux téléphone après l'avoir vendu.
- **Le compte est un compte comme un autre.** Même mot de passe que le forum, la boutique, le service de streaming.
- **On fait confiance à la marque.** Et la marque fait confiance à ses propres outils de support, exactement là où les intrus de 2021 sont entrés.

## Les signaux

- Une **notification de connexion** depuis un lieu ou un appareil que vous ne connaissez pas.
- La caméra **bouge, allume sa lumière ou parle** sans que personne de la famille n'y touche.
- Des **utilisateurs inconnus** dans la liste des partages, ou des appareils que vous ne reconnaissez pas dans les sessions du compte.
- Des réglages qui **ont changé tout seuls** : horaires d'enregistrement, notifications coupées.
- Votre connexion Internet soudain **lente**, ou votre fournisseur qui vous signale qu'un appareil chez vous attaque d'autres machines.

## Ce qu'on fait

**Pour vous**
1. Donnez au compte de la caméra un **mot de passe unique** et activez la **deuxième étape** (un code ou une application) si le fabricant la propose. S'il ne la propose pas, pensez à un autre fabricant.
2. Si la caméra a son propre mot de passe, **changez celui d'usine**. Activez les **mises à jour automatiques**.
3. Choisissez **où elle regarde** : pas les chambres, pas la salle de bains. Beaucoup de caméras ont un mode privé ou un cache physique : utilisez-le quand vous êtes à la maison.

**Pour la famille**
1. Une fois par an, ouvrez l'application et regardez **avec qui la caméra est partagée** et quels appareils sont connectés. Retirez ceux que vous ne connaissez pas ou dont vous n'avez plus besoin.
2. Dites à la famille, et à la baby-sitter, **où sont les caméras**. Une caméra dont personne ne connaît l'existence est un problème, même chez soi.
3. Avant de vendre ou de donner une caméra, **réinitialisez-la** et retirez-la de votre compte.

**Si vous êtes tech**
1. Mettez les caméras sur **leur propre réseau** (un Wi-Fi invité est un bon début).
2. **Ne les ouvrez jamais sur Internet** avec une redirection de port ; désactivez l'UPnP.
3. Remplacez les caméras qui ne reçoivent plus de **mises à jour**.

## Si c'est déjà arrivé

- **Changez le mot de passe du compte** tout de suite, depuis un appareil de confiance, et **déconnectez toutes les autres sessions** dans les réglages de l'application.
- **Activez la deuxième étape**, puis vérifiez la liste des partages et des appareils liés, et retirez tout ce qui est inconnu.
- **Réinitialisez la caméra** si vous pensez que la caméra elle-même (pas seulement le compte) a été touchée, puis réinstallez-la avec un nouveau mot de passe et la dernière mise à jour.
- Si des images ont pu être vues ou enregistrées, surtout d'enfants, **portez plainte**, et signalez-le au fabricant. [Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/) peut vous orienter.
- Si le même mot de passe servait ailleurs, **changez-le partout**.

## Le vivre dans BREACH

Dans [BREACH](https://breach-game.github.io/breach/), **Saison 10 · 3. La caméra du salon** commence exactement par cette notification : le fabricant de la caméra signale une connexion inhabituelle au compte d'Élise. Vous lisez l'historique des connexions, trouvez l'adresse qui n'est pas celle de la famille et comment elle est entrée, puis vous fermez tout : session, mot de passe, et un partage que tout le monde avait oublié. Dans la boutique communautaire, le **Dossier 30 : l'essaim de caméras** rejoue le botnet de 2016 depuis le siège d'un petit client, et le **Dossier 37 : cent cinquante mille fenêtres** l'intrusion de 2021 chez un fabricant de caméras, d'abord dans une clinique, puis chez le fabricant.

{{< alert "circle-info" >}}
**À retenir**

- Une caméra est une fenêtre : sachez qui en a les clés.
- Mot de passe unique, deuxième étape, mises à jour, mot de passe d'usine changé.
- Une fois par an, on vérifie les partages. Et on choisit où la caméra regarde.
{{< /alert >}}

*Prochain épisode, jeudi : la double authentification n'est pas magique.*

## Sources

- CISA (US-CERT), [Heightened DDoS threat posed by Mirai and other botnets, TA16-288A](https://www.cisa.gov/ncas/alerts/TA16-288A) (octobre 2016)
- KrebsOnSecurity, [Hacked cameras, DVRs powered today's massive internet outage](https://krebsonsecurity.com/2016/10/hacked-cameras-dvrs-powered-todays-massive-internet-outage/) (octobre 2016)
- BleepingComputer, [Verkada to pay $2.95M for security failures leading to breaches](https://www.bleepingcomputer.com/news/security/verkada-to-pay-295m-for-security-failures-leading-to-breaches/) (août 2024)
