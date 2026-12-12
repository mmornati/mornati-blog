---
title: "Un PC qui en fait trop : la même alerte analysée trois fois par une IA, avec un peu plus de données à chaque fois"
categories:
- self-hosting
tags:
- self-hosting
- monitoring
- observability
- incident-response
- netflow
- home-network
- llm
- ai-agents
- claude
- privacy
date: '2026-12-13T18:00:00+01:00'
draft: false
slug: un-pc-qui-en-fait-trop-la-meme-alerte-analysee-trois-fois-par-une-ia
translationKey: pc-doing-too-much-three-ai-analyses
cover: cover.jpg
showHero: true
description: "Un PC de la maison contacte des centaines d'adresses Internet en quelques minutes, et mon monitoring l'étiquette « scan réseau ». À la main, c'était un jeu et un site plein de publicités. L'analyse automatique par IA, elle, concluait « je ne sais pas », incident après incident. J'ai rejoué la même alerte en lui donnant un peu plus à lire à chaque fois : voici ce que chaque cran a apporté, ce qu'il a coûté, et le « trou » qu'elle a trouvé, qui était en fait ma propre règle."
summary: "Onze analyses automatiques d'affilée finissaient en « non concluant ». Avec le contexte de l'alerte, une méthode écrite et des comptages sans adresses, l'IA démontre que ce n'est pas un scan. Avec le nom de l'appareil, elle dit aussi que c'est normal pour lui. Entre les deux, un bug de modestie, une comparaison faite sur le mauvais appareil, et une question : combien faut-il lui en dire ?"
---

Un soir de décembre, mon téléphone affiche deux notifications coup sur coup. La première dit qu'un appareil de la maison vient de télécharger plusieurs gigaoctets. La seconde, `network_device_fanout`, dit que le même appareil a contacté plus de 300 adresses Internet en un quart d'heure. Dans mon outil d'observabilité, cette alerte porte l'étiquette MITRE **T1046, Network Service Discovery**. En clair : un scan réseau.

L'appareil, c'est le PC d'un des enfants.

Cet article raconte deux enquêtes sur la même alerte. La première, je l'ai faite à la main avec Claude Code, et elle a pris dix minutes. La seconde, c'est l'analyse automatique que mon outil d'observabilité lance sur chaque incident, avec un LLM. Elle répondait « je ne sais pas » à chaque fois. Je l'ai rejouée trois fois en lui donnant un peu plus à lire à chaque tour, et c'est ce curseur qui m'intéresse ici : **combien faut-il en dire à une IA pour qu'elle serve à quelque chose ?**

{{< alert "circle-info" >}}
**Les chiffres et les extraits viennent de mon vrai réseau.** J'ai remplacé le nom de l'appareil par « le PC d'un des enfants » et je ne cite aucune adresse. L'IA, elle, a vu le vrai nom : c'est justement un des sujets de l'article.
{{< /alert >}}

## L'alerte : un PC qui « scanne » Internet

Depuis [le miroir de trafic](/fr/qui-utilise-vraiment-ma-fibre-copier-le-trafic-de-la-maison-vers-un-raspberry-pi/), chaque flux réseau de la maison arrive dans mon outil d'observabilité, dans un flux appelé `netflow`. L'alerte `network_device_fanout` compte, toutes les 15 minutes, combien d'adresses Internet différentes chaque appareil a contactées, et sur combien de ports. Au-delà de **300 adresses ou 100 ports**, elle se déclenche. Un appareil normal reste sous les 120 adresses et les 20 ports.

L'idée est simple : un appareil qui parle soudain à des centaines de machines, c'est la signature d'un scan, d'un ver, d'un proxy ou d'un client peer-to-peer (P2P). Sauf que c'est aussi la signature d'autre chose, et c'est toute l'histoire.

## L'enquête à la main : des pubs, pas un scan

Ce soir-là, les chiffres étaient les suivants :

* d'abord **4,3 Go** reçus depuis Fastly, puis **3,8 Go** depuis CloudFront une heure plus tard : deux téléchargements de jeu ;
* juste après, **494 adresses** contactées en un quart d'heure, presque toutes en HTTPS, pour seulement **17 Mo** ;
* une heure plus tard, rebelote : **393 adresses** pour 9 Mo, par rafales de 330 à 480 adresses en 5 minutes, avec un trafic normal entre deux.

Un scan, ce sont surtout des tentatives sans réponse. Ici, **433 des 473 adresses avaient répondu**, et la plupart avaient échangé plus de 10 Ko. Ce sont de vraies connexions.

Restait à savoir avec qui. Un whois sur les plus gros correspondants a donné Magnite, Criteo, PubMatic, Adform, Outbrain, Zeta Global, Amobee : **des régies publicitaires**. Quand on ouvre un site très chargé en publicités, chaque page lance une enchère, et chaque enchère contacte des dizaines de régies en quelques secondes. Le PC n'attaquait personne. Il chargeait un site saturé de pubs.

La leçon tient en une ligne : **la vraie signature d'un scan, ce sont les adresses qui ne répondent jamais.** Ce soir-là, il y en avait 25. Un vrai scan en laisse des centaines.

## Pendant ce temps, l'IA avait déjà conclu : « je ne sais pas »

Mon outil d'observabilité lance une analyse des causes (une RCA) sur chaque nouvel incident. Un agent reçoit l'incident, a accès aux outils de recherche (SQL, métriques, motifs de logs) et rédige un rapport avec une cause, une confiance et des preuves. Le modèle derrière est Claude Sonnet.

Pour l'incident de ce soir-là, elle a tourné **38 secondes**, fait **12 appels d'outils**, lu environ **89 000 tokens**, et conclu : **non concluant, confiance faible**.

Ce n'était pas un accident. Les onze dernières analyses, tous types d'alertes confondus, avaient conclu exactement la même chose. Une douzième avait échoué. Elles n'avaient jamais rien apporté.

En regardant de plus près, deux raisons sautaient aux yeux :

* **Elle partait de zéro.** Le contexte qu'elle recevait nommait l'incident, et c'est tout : ni le nom de l'alerte, ni le flux qu'elle interroge, ni sa description.
* **Son parcours était pensé pour des applications.** Logs d'erreurs, motifs, traces, métriques. Rien qui ressemble à « lister les correspondants, compter les connexions sans réponse, comparer avec les jours précédents ».

Le plus frustrant, c'est que la méthode était déjà écrite. La description de l'alerte dit exactement quoi regarder. Mais personne ne la donnait à lire à l'agent.

## Le curseur : combien lui en dire ?

La réponse facile aurait été « donnons-lui tout ». Elle avait d'ailleurs déjà accès à tout, et ça ne servait à rien : avoir les données ne suffit pas, il faut savoir quoi y chercher.

L'autre réponse facile aurait été « ne lui donnons rien », puisque `netflow`, c'est le trafic de la famille. J'ai même commencé par là : j'ai coupé toute lecture de données le temps de réfléchir. Ma première relance manuelle, sans aucune donnée, a évidemment conclu qu'elle ne pouvait rien dire.

Entre les deux, il y a un curseur, et je l'ai poussé cran par cran sur la même alerte. D'abord, quatre changements sur l'agent qui fait tourner ces analyses :

1. **Lui dire ce qui s'est déclenché.** Le nom de l'alerte, le flux qu'elle interroge, sa sévérité, sa description, et les causes déjà notées sur les incidents précédents de la même alerte. On lui dit aussi de prendre la description comme plan.
2. **Un playbook par type d'alerte.** Un fichier Markdown par famille d'alertes, avec la marche à suivre. Pour le fanout : trouver l'appareil, regarder le rythme sur 5 minutes et le comparer à la veille, compter les SYN sans réponse, regarder les ports, puis identifier l'appareil.
3. **Des règles par flux.** Le niveau de partage des données était une seule valeur pour toute l'organisation. Maintenant, chaque flux peut être fermé (`deny` : aucun appel qui le nomme ne part), ouvert en comptages seulement (`aggregates` : un `select *` est refusé, un `count` passe), ou ouvert en entier. Une règle ne relève jamais un niveau.
4. **Le masquage des adresses.** Les IP sont remplacées par un alias avant d'être envoyées au modèle.

Puis j'ai relancé l'analyse sur un nouvel incident fanout, déclenché le lendemain matin par le même PC.

## Cran 1 : des chiffres, pas de noms

Réglage : `netflow` en comptages seulement, toutes les adresses masquées. Le modèle voit des volumes et des nombres de correspondants, jamais qui.

Le verdict : **cause trouvée, confiance moyenne**, en **31 secondes** et **6 appels d'outils**. Son résumé :

> Ordinary use: bursty web, CDN or QUIC activity across many hosts […]. It does not look like a scan, a worm, or a peer-to-peer client. Paging is not needed.

Et cette fois, la démonstration y est :

* **302 adresses mais seulement 6 ports**, 1 449 flux, 14,6 Mo. L'alerte s'est déclenchée sur les adresses, à deux unités du seuil, pas sur les ports ;
* des rafales à 249 et 272 adresses par tranche de 5 minutes, avec **28 à 78** entre deux ;
* **environ 10 % de SYN sans réponse** sur le port 443 : la plupart des connexions ont abouti ;
* du HTTPS et du QUIC, un seul résolveur DNS, aucun éventail de ports hauts : ni scan, ni P2P.

C'est, à peu de choses près, le raisonnement que j'avais fait à la main la veille. Sans le whois, mais avec la méthode.

Elle dit aussi très honnêtement ce qu'elle n'a pas pu vérifier : **quel appareil**, et **quelle application** est derrière les rafales.

Et il y a un défaut qu'elle ne pouvait pas voir. Elle annonce que « la même heure la veille était stable, autour de 30 adresses par tranche ». J'ai vérifié : la veille au même moment, le PC était éteint, il n'a aucun flux. Avec des adresses masquées, elle ne pouvait pas suivre un appareil d'une requête à l'autre, donc sa comparaison portait forcément sur autre chose. Masquer, c'est protéger, mais c'est aussi perdre le fil.

## Le bug de modestie

Entre-temps, j'avais aussi rejoué l'incident de la veille au soir. Le rapport était bon : « usage ordinaire ou synchronisation cloud, pas un scan, ni un ver, ni du P2P », avec des preuves solides. Mais dans l'outil, l'incident restait classé **non concluant, confiance faible**.

La raison est presque comique. L'outil ne classe un incident en « cause identifiée » que si **une hypothèse** porte le statut `root_cause` et s'appuie sur **une preuve décisive**. Le modèle, lui, écrivait « cause probable ». Et une cause probable est notée faible.

En clair, l'IA avait raison, mais elle était trop modeste pour le formulaire. Il a fallu lui expliquer la règle de notation, et surtout qu'**une explication bénigne démontrée par les données est une vraie cause** : un usage ordinaire, une sauvegarde, un seuil trop bas. « Ce n'est rien de grave, et voici pourquoi » est une réponse, pas un échec.

C'est ce correctif qui fait passer les verdicts de « non concluant » à « cause trouvée » dans les captures de cet article. Le modèle n'a pas changé, le raisonnement non plus. Seule la manière de l'inscrire a changé.

## Cran 2 : des noms

Réglage suivant : l'agent peut relier l'appareil trouvé dans `netflow` à l'inventaire de mon outil de surveillance réseau, qui connaît le nom, le type et le statut de chaque appareil. Les adresses restent masquées. Seul le nom de l'appareil sort en clair. J'ai aussi ouvert `netnames`, les noms DNS et TLS consultés par chaque appareil, en comptages, pour qu'elle puisse dire quels services expliquent un pic.

Le verdict : **cause trouvée, confiance moyenne**, en **37 secondes** et **12 appels d'outils**.

> Ordinary heavy HTTPS/QUIC use by the known PC […] that just crossed the 300-peer threshold (302 peers, 6 ports); not a scan or P2P.

Ce que le nom change :

* **elle sait de quel appareil il s'agit** : un ordinateur connu, déjà dans l'inventaire, branché en Ethernet par CPL ;
* **elle peut le suivre dans le temps** : 230 à 811 adresses par heure la veille au soir, 297 à 353 ce matin. Plusieurs centaines d'adresses par heure, **c'est normal pour lui**. Le seuil de 300 en 15 minutes est simplement trop près de ses pics ordinaires ;
* **sa recommandation devient concrète** : monter le seuil à 500, ou exclure les postes de travail connus.

Ce dernier point, je l'avais proposé à la main la veille sous une autre forme : ne compter que les adresses qui ne répondent jamais. Elle n'a pas lu cette conversation. Elle arrive au même endroit par un autre chemin.

Voici les trois analyses de cet incident côte à côte :

| | Analyse automatique | Cran 1 | Cran 2 |
|---|---|---|---|
| Ce qu'elle lit de `netflow` | tout, sans contexte | comptages, adresses masquées | comptages + nom de l'appareil |
| Verdict | non concluant | cause trouvée | cause trouvée |
| Confiance | faible | moyenne | moyenne |
| Durée | 40 s | 31 s | 37 s |
| Appels d'outils | – | 6 | 12 |
| Sait dire « pas un scan » | non | oui | oui |
| Sait dire « normal pour lui » | non | non | oui |

## Ce que j'accepte de donner, et pourquoi

Ouvrir le nom de l'appareil et les noms de domaines consultés, c'est donner au modèle un bout de l'historique de navigation de la maison. J'y ai réfléchi, et j'ai décidé que pour moi, c'était acceptable :

* **une adresse IP interne n'apprend rien à personne.** Une adresse en `10.0.0.x` existe dans des millions de maisons ;
* **les domaines visités ne sont pas un secret absolu.** Le site lui-même le sait, mon fournisseur d'accès le sait, et n'importe quel résolveur DNS public aussi ;
* **la durée compte autant que le contenu.** Un fournisseur de modèle configuré pour ne rien conserver (« zero data retention ») garde ces données le temps de répondre, pas des années.

C'est un choix pour ma maison, pas une règle universelle. Ce qui m'importait, c'était de pouvoir le faire **flux par flux**, en sachant exactement ce qui part. Et je constate une asymétrie qui me plaît : je donne le prénom à un modèle pour trente secondes, mais je ne le publie pas sur ce blog pour toujours.

## Le « trou » qu'elle a trouvé, c'était ma propre règle

La partie « ce que je n'ai pas pu vérifier » de la dernière analyse contenait ceci :

> netnames returned no dns/sni rows for this device, so I could not name the services (CDN, video, cloud) behind the bursts.

Et dans les prochaines étapes : « vérifier pourquoi `netnames` n'a aucune ligne pour cet appareil ».

J'ai vérifié. Sur les dernières 24 heures, `netnames` contient des noms DNS ou TLS pour **33 appareils de la maison**. Le PC n'y apparaît pas, ni par son adresse MAC, ni par son IPv4, ni par son IPv6. Pourtant, `netflow` voit très bien son trafic : il passe par le miroir, comme celui de tous les autres.

Ma première idée était un problème de câblage, puisque le PC est branché par CPL. Fausse piste. La réponse était dans le service qui alimente `netnames`, et c'est moi qui l'avais écrit fin novembre : **quelques appareils de la maison, dont celui-ci, en sont exclus exprès**. Leurs noms restent dans un flux à part, que ni [Paeon](/fr/paeon-un-collegue-d-astreinte-pour-mon-serveur-maison/) ni l'analyse automatique n'ont le droit de lire. L'IA n'a rien vu parce que je lui avais interdit de voir.

Ce n'est donc pas une panne. C'est un cran du curseur, réglé il y a quelques semaines, que j'avais oublié. Et c'est le meilleur argument pour lire la section « non vérifié » : l'analyse ne savait pas *pourquoi* elle ne voyait rien, mais elle a dit précisément *ce qu'elle* ne voyait pas, et ça m'a ramené à ma propre règle. Si un jour j'ouvre ce flux, elle pourra dire « des domaines de jeu et des régies publicitaires », comme je l'avais fait à la main. Pour l'instant, il reste fermé.

## Ce que ça coûte

Une analyse du cran 1 a lu environ 74 000 tokens, dont 59 000 en cache, et en a écrit 4 300. Avec la grille publique de Claude Sonnet (2 $ le million de tokens en entrée, 0,10 $ en cache, 10 $ en sortie), ça fait **environ 8 à 9 centimes de dollar** par incident, pour une trentaine de secondes. La console Claude ne détaille pas le coût analyse par analyse, seulement par jour et par modèle : c'est un calcul à partir des compteurs du rapport, pas une ligne de facture.

Le cran 2 fait deux fois plus d'appels d'outils, mais des appels courts : l'ordre de grandeur reste le même.

## Ce que je vous dirais

* **Écrivez la méthode dans la description de l'alerte.** C'est le meilleur investissement de toute cette histoire : la même phrase sert à l'humain qui reçoit la notification et à l'IA qui l'analyse.
* **Avoir accès à tout ne suffit pas.** Mon analyse voyait toutes les données et ne trouvait rien. Avec moins de données, mais du contexte et une méthode, elle a trouvé.
* **Commencez par les comptages.** On démontre « ce n'est pas un scan » sans voir une seule adresse. Ouvrez le reste seulement quand une question précise le demande.
* **Lisez la section « non vérifié ».** C'est là que se trouvaient le défaut de comparaison du cran 1 et une règle de confidentialité que j'avais oubliée.
* **« Probable » n'est pas « faible ».** Si votre outil classe les verdicts, vérifiez qu'une explication bénigne bien démontrée peut y être classée comme une cause.

Quant au PC, il va bien. Il joue, et il charge des sites pleins de publicités. Le seuil, lui, va monter.

## Comment ça a été fait

La première enquête était une session Claude Code branchée sur l'outil d'observabilité par MCP : elle a lu les flux, fait les whois et clos les incidents. Les changements sur l'agent d'analyse (contexte, playbooks, règles par flux, notation) ont été écrits et testés dans d'autres sessions Claude Code, puis installés sur le serveur. Pour cet article, une session a relu les trois analyses dans l'outil, vérifié dans `netflow` et `netnames` ce qu'elles affirmaient, et rédigé le texte. Ma part : décider ce que le modèle avait le droit de lire, relancer les analyses, et reconnaître le PC.
