---
title: "An open notebook: why I write and build so much"
categories:
- web-dev-blogging
tags:
- writing
- blogging
- open-source
- ai
- learning
date: '2026-12-17T09:00:00+01:00'
draft: false
slug: an-open-notebook-why-i-write-and-build-so-much
translationKey: open-notebook-why-i-write
cover: cover.jpg
showHero: true
description: "A project a week, a post almost every day: some people find that crazy. This is not a technical post. I explain why I write and why I build, from a modem I won in a school contest to a 2006 post I found in the web archives, which had already said it all. And why everything I kept to myself, I lost."
summary: "4 posts in 2025, 91 in 2026. Why I write this blog and why I publish so many projects: the blog as a notebook, the pleasure of writing, the wish to learn, what AI changed (the speed, not the person) and what my job asks of me. With a 2006 post I had forgotten, and the raw notes behind this article at the bottom of the page."
keyfigure: '4 posts in 2025, 91 in 2026'
---

I have heard it several times in the last few months: a project a week and a post almost every day is not normal. Apparently, to some people, it looks crazy.

The numbers agree with them. This blog got 4 posts in 2025. In 2026 it has 91, counting this one and the ones already scheduled until 31 December.

{{< chart >}}
type: 'bar',
data: {
  labels: ["2008", "2009", "2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
  datasets: [
    { label: "Posts published per year", data: [9, 2, 0, 14, 33, 29, 15, 3, 6, 10, 2, 0, 1, 8, 14, 2, 1, 4, 91], backgroundColor: '#2b46d6', borderRadius: 3 }
  ]
},
options: {
  scales: { y: { beginAtZero: true } },
  plugins: { legend: { labels: { usePointStyle: true } } }
}
{{< /chart >}}

So I am taking the time to explain why. This is not a technical post, and there is nothing to install at the end. The answer is older than AI and older than this blog. It starts with a modem.

## A modem I won in a contest

It was 1997 or 1998, I don't remember exactly. I was finishing high school in Italy, and we had no internet at home. Almost nobody did: in 1997, [2.3% of Italians](https://fred.stlouisfed.org/data/ITNETUSERP2ITA) used it. A year later it was 4.6%, and 23% in 2000.

I did not buy my first connection. I won it. I had entered a computing contest with my school, and the prize was one year of internet subscription. Back then that mattered: you paid for the subscription, and then for the phone call by the minute. Access without a subscription only came to Italy [in March 1999](https://internetnews.com/it-management/free-net-service-launched-in-italy).

I had never thought about it before writing these lines, but the internet came into my home as a reward for something I had built. And for the first time, what I learned in my bedroom had somewhere to go.

## The blog I lost, and the one I had forgotten

I had a blog quite early, and I tried almost every service that existed. The first one that really mattered was on MSN. It is gone. I was in a different phase of my life, I was not even looking at it any more, and when Microsoft closed the service, [on 16 March 2011](https://en.wikipedia.org/wiki/Windows_Live_Spaces), I had not made a backup. For this post I looked for it everywhere, including the Wayback Machine, which has been archiving the web since 1996. It is not there.

But while looking for that one, I found another one that I had completely forgotten. On 3 August 2006, I opened a new blog, in Italian. The first post is called "Un nuovo inizio…", a new beginning. I start by asking myself why I am moving, since I was not even using the previous one. And then I write this:

> Non ha nemmeno importanza sapere che (e soprattutto se) qualcuno leggerà mai tutto quello che vado a "digitare" su questa tastiera… l'importante è scrivere.

It does not matter whether anyone will ever read what I type on this keyboard: what matters is to write. And a few lines later:

> Sono un ingegnere in fondo… ed ho bisogno di esprimere la mia creatività in qualche modo!!

I am an engineer, after all, and I need to express my creativity one way or another.

I was going to explain to you why I write. I had already done it twenty years ago, in almost the same words, and I did not remember. [The post can still be read](https://web.archive.org/web/20120203101735/http://marcomornati.blogspot.com/2006/08/un-nuovo-inizio.html), as it was archived.

One detail made me think. I never backed up that post. It still exists because it was public, and somebody else kept it. The same goes for the articles I wrote in 2008 for Geekissimo, an Italian blog: they are no longer on the site, but [they are still in the archives](https://web.archive.org/web/20080904233524/http://www.geekissimo.com/2008/09/02/come-ottenere-un-certificato-digitale-ssl-e-rendere-sicuro-il-proprio-sito-web/), with my name on them.

## The blog is my wiki

I have said it often: this blog is my wiki. I learn something, and I write it down so I can come back to it. I have always found it easier to learn by writing than by only reading. And before AI, I came back to my own posts all the time, to redo an installation or to find a command again. The first reader of this blog is me. It is for me before anyone else.

You are probably thinking: fine, but why don't you do that in a notebook?

Because I have always told myself that if what I do can help even one person in the world who is struggling with the same subject, it would be silly not to share it. There is nothing secret in there, they are only my notes. Nobody has to read them. They are there if they help.

The oldest posts on this blog are from July 2008. They have moved house several times, and they are still here.

## And I love writing

There is a simpler reason: I love writing. I am a creative person by nature. I wrote songs, and that was the other phase of my life. I wrote poems, and some of them became songs. I tried several times to write a novel (I am not a writer, and I have known that for a long time now). Writing relaxes me.

In the 2006 post I also said I was a very bad speaker, and that in writing you have all the time you want to think about what you mean, and to change it afterwards. Nothing has moved on that side.

You may think that now I let the AI do it. Every post starts with a ton of notes that I take for myself, over several days or several weeks. Then the AI does the research I ask for and helps me make the text well written and easy to read. But I am the one who wrote the text. You do not have to take my word for it: the notes for this post are at the bottom of the page, as I typed them.

## Code is the same habit

What I do with words, I have been doing with code for even longer. Computing has been my whole life: an optional class in middle school, a technical high school in computing and electronics, then computer engineering at university.

I wrote a ton of software before the internet arrived. All of it is lost. I wrote a ton more before GitHub, which opened [in April 2008](https://github.blog/news-insights/the-library/we-launched/). I have no idea where it is. It probably exists somewhere, which comes to the same thing.

Putting these losses next to the 2006 post, I understood something I had never put into words. **Everything I kept to myself, I lost. What I left open still exists.** I share because it may be useful to someone, and it turns out to be the only backup that has ever worked for me.

So I keep going. I have an idea, I put it into practice, I test whether it holds, I experiment, and I learn. I love learning. I spend my time on screens, like my children. But I do not spend it scrolling a feed of posts full of ads, which I find a waste of time. I write, I code, I read what other people have written. And I share for the same reason as before: if one person is interested, [the code is there](/projects/), available and usable.

## What changed is the speed

We are in a period where AI is turning everything upside down. I find it fascinating how fast I can go from an idea to a prototype, and then to a project. Before, I left things aside, because I knew I would not have enough personal time for them. I had a drawer full of ideas.

That drawer is emptying. So yes, I do a project a week, because, do you remember? I love building things. Between 4 posts and 91, I did not become someone else. I am the same person as in 2006, without the brake.

## And it is also my job

I am a director of engineering. It sounds like a big title, but I still do what I am passionate about. Giving a strategic direction to teams, in a world that is changing, without knowing what is in front of us, without having tried for myself the things I talk about? That is not me. I test to know which direction to propose, and to see whether what I imagine for the teams can work.

I do it in my own time because I like it, and what I learn there is useful every day at work. I do it in public because I need to be challenged. Everything is new, and it moves faster outside the big companies, which are trying to transform themselves. To put a strategy to the test, you have to go where it is already on the table and being discussed.

## The notebook stays open

Some people are not comfortable with the way I do things. Do I do too many things? Do I do things I should not do? No idea. What I do, I do for myself first, so I am not really interested in knowing who does not like it.

And for everyone else: I share because I like it. If it helps you, great.

## The notebook behind this post

Here are the notes this text comes from, as I typed them, in French, mistakes included. I gave them to Claude Code with a few instructions, which are still in there. It did the research (the numbers about Italy, the web archives, the count of posts) and proposed a plan before writing. The 2006 post was not in my notes: it came out of that research, and it changed the article.

<details>
<summary><strong>Read the raw notes (in French)</strong></summary>


> Pourquoi j'ai créé des projets des blog posts … apparemment pour certaines personnes ça semble fou que je crée des projets en continue ou des blog posts. Je prends donc le temps de raconter le pourquoi
>
> Partons du blog, j'en ai eu un depuis la fac… qui était pas loin du d'internet chez moi, avant il y avait rien et à la fac c'était du 56k (cherche ici les dates de déploiement d'internet, la diffusion, … j'ai eu internet en 1997 sur un 56k, j'étais en 5eme année du Lycée). Dommage le premier blog a été complètement perdu car j'ai pas pensé à faire un backup de MSN a temps car j'étais dans une phase différent de ma vie et je regardais même plus trop. NOTE: Tu peux regarder aussi sur wayback machine si on retrouve une copie des mes blogs. […]
>
> Mais du coup pourquoi? Comme j'ai souvent dit: le blog a été mon wiki. J'apprends des choses, je me le note pour pouvoir y retourner. Et, avant l'IA, je suis retourné souvent sur mes blog post pour répliquer ce que j'avais fait, reinstaller, … J'ai toujours trouvé plus facile apprendre en écrivant, notant des choses que juste en lisant. Vous êtes entrain de vous dire, ouep mais pourquoi tu fais pas ça sur ton carnet? Je me suis toujours dit que si les choses que je fais peuvent aider même juste 1 personne dans le monde qui est sur le même sujet, ce serait con de pas le partager. Il n'y a rien de secret ce sont que mes notes… Personne n'est obligé de lire car elles sont pour moi avant tout, mais elles sont là si ça aide. Et puis j'adore écrire. Je suis créatif de base, j'ai écrit des chanson (la phase de ma vie dont je parlais plus haut) j'ai essayé à plusieurs reprise d'écrire un romans (bon je suis pas un écrivain ça je le sais depuis longtemps maintenant :P) des poésies (parfois devenues chanson)… écrire ça me détresse. Vous pensez que maintenant je laisse faire à l'IA… mais chaque article démarre avec une tonne de note que je me fais en perso sur plusieurs jours/semaines. Puis je laisse l'IA faire en sorte que ce soit bien écrit et facile à lire… mais c'est moi qui ai écrit le texte! (NOTE: on peut ajouter dans le blog post en mode accordéon caché, le texte qui a permit d'écrire l'article? Ce texte spécifique. Si ça fait du sens pour le fil de l'article. Sans forcement toutes les parties critiques avec des info perso à pas partager). Et de là on arrive du coup au projets. Je crée des choses car j'adore, je fais informatique toute ma vie. C'était une option au college, puis le lycée tech information et électronique et ingenièrie info à la fac. J'ai écrit une tonne des logiciel avant qu'internet n'arrive (tout perdu :(), j'en ai écrit une tonne avant que GitHub arrive sur internet (aucune idée d'où ils sont, mais ça doit exister quelque part sur internet :p) et je continue de le faire en partageant (même raison qu'avant). J'ai des idées je le met en pratique, je teste des choses pour valider mes idées, j'expérimente et… J'APPREND des choses. J'adore apprendre, connaître des choses. Je passe mon temps sur « des écrans » comme mes enfants… mais en fait je le fais pas sur des réseau en passant sur un fil des posts pleins des pubs…. Je trouve ça une perte de temps. J'écrit, je code, je lis des posts d'autres personnes, … J'apprends. Et je partage car « si une personne peut être intéressé, le code est là dispo et utilisable ». Nous sommes dans une phase où l'IA est entrain de tout bouleverser. Je trouve fascinant de voir la vitesse à laquelle je peux passer de mon idée à un POC, projet, … là où avant je laissait des choses de côté car je savais de ne pas avoir assez de temps perso pour me dédier à des projets. Du coup oui, je fais un projet par semaine car, vous vous souvenez? J'adore créer :) Mais si on uni ça à mon Job de « director of engineering » (ça semble un gros mot mais en fait je fais toujours ce qui me passionne). Donner une direction stratégique à un set d'équipe, dans un monde qui change, sans connaître les choses qui sont face à nous, sans savoir ce que je suis entrain de partager? C'est pas moi ça… je test aussi pour savoir quelle trajectoire donner, est-ce que les choses que j'imagine pour les équipes peuvent marcher. Je le test en perso car j'aime ça et puis j'utilise ça pour donner des info dans mon quotidien au boulot. Je le fais en perso car j'ai aussi besoin d'être challengé par la communauté… tout est nouveau et ça avance plus vite hors des grosse entreprises qui essaient de se transformer. Si tu veux challenger une stratégie tu dois aller là où cette stratégie est déjà posé, challengés, …
>
> (Conclusion) Du coup oui, certaines personnes sont pas à l'aise avec ma façon de faire. Je fais trop des choses ? Je fais des choses que je devrais pas faire? No idea, mais ce post est pour expliquer que ce que je fais c'est avant tout pour moi du coup ça m'intéresse pas vraiment de savoir ce qui aiment pas! Et pour tous les autres, je vous partage car j'aime ça… si ça vous aide c'est top!

</details>
