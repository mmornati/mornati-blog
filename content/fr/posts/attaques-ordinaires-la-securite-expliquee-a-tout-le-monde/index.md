---
title: 'Attaques ordinaires, épisode 0 : la plupart des attaques ne demandent aucun génie'
categories:
- security
tags:
- security
- cybersecurity
- social-engineering
- phishing
- awareness
- breach
- ordinary-attacks
date: '2026-12-14T08:00:00+01:00'
draft: false
slug: attaques-ordinaires-la-securite-expliquee-a-tout-le-monde
translationKey: ordinary-attacks-00
series:
- Attaques ordinaires
series_order: 0
cover: cover.jpg
showHero: true
description: "Attaques ordinaires est une nouvelle série sur ce blog : une vraie situation de sécurité par épisode, tous les deux jours, racontée pour toute personne qui utilise un ordinateur au travail ou un téléphone à la maison. Un appel au support informatique, un SMS pour un colis, une clé oubliée dans un projet, un assistant IA qui lit des ordres cachés. Ce qui s'est vraiment passé, le mécanisme sans jargon, pourquoi ça marche sur des gens intelligents, les signaux, et ce qu'on peut faire, sur trois niveaux. Chaque épisode a sa courte vidéo narrée en français, en anglais et en italien."
summary: "BREACH montre les vraies attaques de l'intérieur, mais il faut un terminal. Cette série raconte les mêmes histoires sans. Une situation ordinaire par épisode, tous les deux jours jusqu'à fin février, avec ce qui s'est vraiment passé, le mécanisme, les signaux, ce qu'on fait sur trois niveaux, et une courte vidéo. Voici l'épisode 0 : pourquoi, et comment ça marche."
---

Quand j'ai publié [BREACH](/fr/breach-un-nouveau-jeu-de-hacking/), le message que j'ai le plus reçu ne parlait ni d'un bug ni d'une mission. C'était une variante de : *« Je ne suis pas technique, mais j'aimerais comprendre. Je peux jouer ? »*

Honnêtement, pas vraiment. BREACH a un terminal, une carte du réseau et des journaux à lire. Il est fait pour celles et ceux qui ont envie de taper `nmap` pour voir ce qui se passe. Mais les histoires derrière ses missions n'ont rien de technique. Un stagiaire qui veut rendre service. Un SMS pour un colis. Une visio avec un patron qui n'est pas le patron. Une clé oubliée dans un vieux projet. Toute personne qui travaille avec un ordinateur, ou qui a un téléphone, en a déjà été la cible, ou le sera.

Alors voici une nouvelle série, pour tous les autres : **Attaques ordinaires**.

## La version du film, et la vraie

Dans les films, un pirate tape très vite dans une pièce sombre, du texte vert défile à l'écran, et une barre de progression finit sur *ACCÈS AUTORISÉ*. Dans la vraie vie, ça ressemble plutôt à ça :

- En avril 2025, quelqu'un a appelé le support informatique de **Marks & Spencer** en se faisant passer pour un employé, et a obtenu la réinitialisation d'un mot de passe et du second facteur. Le rançongiciel qui a suivi [a coûté environ 300 millions de livres](https://www.infosecurity-magazine.com/news/ms-300million-cyber-costs/) à l'entreprise. Quelques jours plus tard, **Co-op** est tombée avec le même coup de fil, et [a confirmé que les données de ses 6,5 millions de membres avaient été copiées](https://techcrunch.com/2025/07/16/uk-retail-giant-co-op-confirms-hackers-stole-all-6-5-million-customer-records).
- En janvier 2026, une application construite « sans écrire une ligne de code » [a exposé 1,5 million de jetons d'API](https://wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys), parce qu'une clé traînait dans la page sans aucune règle derrière.
- En 2024, un employé du bureau d'études **Arup** [a envoyé environ 25 millions de dollars](https://www.scworld.com/news/deepfake-video-conference-convinces-employee-to-send-25m-to-scammers) après une visioconférence où le directeur financier et plusieurs collègues étaient tous des faux.

Pas de génie, pas de faille inconnue. Un téléphone, un message, une erreur, et quelqu'un qui a regardé là où personne n'avait regardé. Les chiffres disent la même chose. Le [rapport 2026 de Verizon sur les fuites de données](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds) trouve une personne impliquée (un clic, un appel, une erreur) dans **62 % des fuites**. L'ENISA estime que l'hameçonnage est à l'origine d'environ [60 % des intrusions en Europe](https://www.enisa.europa.eu/news/etl-2025-eu-consistently-targeted-by-diverse-yet-convergent-threat-groups). C'est pour ça que la série s'appelle *ordinaires* : la plupart des attaques le sont. Et la bonne nouvelle, c'est que la plupart des défenses le sont aussi.

## La version vidéo

Chaque épisode a sa courte vidéo (60 à 90 secondes) qui le résume, pour quand vous n'avez pas le temps de lire, ou pour l'envoyer à quelqu'un qui ne lira jamais. Voici celle de cet épisode :

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="/videos/ao-00-manifeste/?embed=1&lang=fr&subs=1" title="Attaques ordinaires, épisode 0" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#07090F"></iframe>
</div>

*Appuyez sur Lecture (avec le son, les sous-titres sont déjà là). La voix est une voix de synthèse, et la vidéo n'est pas un fichier vidéo : chaque image est dessinée en JavaScript ([comment c'est fait](/fr/videos-narrees-sans-fichier-video-canvas-javascript/)). L'anglais et l'italien sont dans la barre de contrôle.*

## Comment se passe un épisode

Chaque épisode suit la même structure, pour que vous sachiez toujours où regarder :

1. **La scène.** Une situation que vous pourriez vivre demain, au travail ou à la maison. Si vous la reconnaissez, l'épisode est pour vous.
2. **Ce qui s'est vraiment passé.** Un vrai incident, parfois deux, avec les dates, les chiffres et les sources.
3. **Le mécanisme, sans jargon.** Un schéma et une comparaison de la vie courante. Les détails techniques sont dans un encadré à ouvrir si vous les voulez, et à sauter sinon.
4. **Pourquoi ça marche.** C'est la partie qui compte le plus pour moi. Ces attaques ne marchent pas sur les gens négligents : elles marchent sur les gens serviables, pressés et polis, c'est-à-dire nous tous. L'urgence, l'autorité, l'envie d'aider, le « ce n'est pas à moi de vérifier » : voilà ce qu'utilise un attaquant.
5. **Les signaux.** Une courte liste de ce qui doit vous faire vous arrêter dix secondes.
6. **Ce qu'on fait, sur trois niveaux.** Ce que *vous* pouvez faire ce soir. Ce qu'il faut demander à *votre équipe ou votre entreprise*. Et, *si vous êtes tech*, la règle, le réglage ou le contrôle qui ferme la porte. Trois gestes au maximum par niveau.
7. **Si c'est déjà arrivé.** Les réflexes des dix premières minutes, qui appeler, et ce qu'il ne faut pas faire.
8. **Le vivre dans BREACH.** La mission du jeu qui raconte la même histoire de l'intérieur, pour les curieux.
9. **À retenir.** Trois lignes, écrites pour être collées dans un canal d'équipe.

Chaque épisode dit aussi à qui il s'adresse : **Tout le monde**, **Au travail** ou **Équipes tech**. La plupart sont pour tout le monde ou pour toute personne qui travaille. Quelques-uns vont plus loin, pour celles et ceux qui construisent et font tourner les systèmes.

## Ce qui arrive

Trente-sept épisodes, un tous les deux jours à 8 h, du mercredi 16 décembre à fin février. Ils mélangent six thèmes, pour éviter neuf épisodes d'hameçonnage d'affilée :

- **L'humain, porte d'entrée.** Le faux technicien au téléphone, le SMS « votre mot de passe a expiré », la double authentification qui n'est pas magique, le deepfake de la patronne, la facture avec un nouvel IBAN, la fausse case « je ne suis pas un robot », le QR code sur l'horodateur, la porte qu'on tient par politesse, le nouveau collègue qui n'existe pas.
- **Mots de passe et comptes.** Un mot de passe, mille portes. Le mot de passe volé il y a quatre ans. Comment un site devrait garder le vôtre. Une adresse e-mail par site.
- **À la maison.** Qui est branché sur votre box, la caméra du salon, le téléphone de la grand-mère, le Wi-Fi du café de la gare, et la question que personne n'a envie de poser : quelqu'un sait-il où je suis ?
- **L'IA au bureau.** Ce qu'on colle dans les assistants IA, le chatbot qui promet n'importe quoi, les ordres cachés qu'une IA lit et suit, l'agent qui a trop de droits, la clé d'API volée et sa facture, et pourquoi « ça marche » n'est pas « c'est sûr ».
- **Les systèmes de l'entreprise.** Le secret oublié dans l'historique d'un projet, le correctif jamais appliqué, le placard ouvert dans le cloud, la vieille porte que personne n'a fermée, le prestataire qui est votre maillon faible, la chaîne logicielle, les scripts des autres sur vos pages.
- **Le jour où ça arrive.** Lundi, 6 h 12, le rançongiciel. La sauvegarde qui était vide. La panne sans attaquant. L'alerte que personne n'a lue. Qui prévenir après une fuite, et en combien de temps. Et un dernier épisode pour boucler la boucle.

Le premier, mercredi, parle du coup de fil au support informatique.

## Les règles que je suis

Quelques règles, les mêmes que dans le jeu :

- **Pas de recette.** J'explique le *type* de problème et comment il se déroule, jamais un pas-à-pas qui marcherait tel quel contre un vrai système.
- **Pas de peur gratuite.** Chaque problème vient avec ce qu'on peut y faire, et ça doit être faisable par une personne normale, un jour normal.
- **On ne blâme pas les victimes.** L'employé qui a cliqué, l'agent du support qui a réinitialisé le mot de passe, la grand-mère qui a répondu : l'épisode explique pourquoi le piège était bien fait, pas pourquoi ces personnes auraient été bêtes.
- **Une source pour chaque chiffre.** Les dates sont précises, et les liens vont vers la source d'origine dès qu'il y en a une.

## Le vivre dans BREACH

Si vous voulez voir ces histoires depuis le fauteuil de l'attaquant (toujours sous contrat), puis depuis celui du défenseur, [BREACH](https://breach-game.github.io/breach/) est gratuit, tourne dans le navigateur sur ordinateur, et ne demande aucun compte. La mission 0, *Le mandat*, prend cinq minutes et explique la règle la plus importante : sans autorisation écrite, même « juste regarder » est un délit. Et si vous n'êtes pas technique du tout, commencez par la saison 10, *La maison* : elle se joue dans une maison de famille, avec une fiche « à faire chez toi » à la fin de chaque débrief.

{{< alert "circle-info" >}}
**À retenir**

- La plupart des attaques sont ordinaires : un appel, un message, une clé oubliée. Pas un génie dans une pièce sombre.
- Elles marchent sur les gens serviables, pressés et polis. C'est tout le monde, donc ce n'est la honte de personne.
- La plupart des défenses sont ordinaires aussi. Un épisode tous les deux jours, à partir de mercredi.
{{< /alert >}}

## Sources

- Verizon, [Data Breach Investigations Report 2026](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds)
- ENISA, [Threat Landscape 2025](https://www.enisa.europa.eu/news/etl-2025-eu-consistently-targeted-by-diverse-yet-convergent-threat-groups)
- Infosecurity Magazine, [le coût de la cyberattaque chez M&S, environ 300 millions de livres](https://www.infosecurity-magazine.com/news/ms-300million-cyber-costs/)
- TechCrunch, [Co-op confirme le vol des données de 6,5 millions de membres](https://techcrunch.com/2025/07/16/uk-retail-giant-co-op-confirms-hackers-stole-all-6-5-million-customer-records)
- SC World, [la visioconférence truquée et les 25 millions de dollars d'Arup](https://www.scworld.com/news/deepfake-video-conference-convinces-employee-to-send-25m-to-scammers)
- Wiz, [la base de données exposée de Moltbook](https://wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys)
