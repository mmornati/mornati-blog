---
title: "Remaking a point and click from my childhood, with AI"
categories:
- ai-coding-agents
- programming
tags:
- ai
- claude-code
- game
- point-and-click
- typescript
- pixijs
- testing
- open-source
date: '2027-01-18T09:00:00+01:00'
draft: false
slug: remaking-a-childhood-point-and-click-with-ai
translationKey: odilon-point-and-click-with-ai
cover: cover.jpg
showHero: true
keyfigure: '8 episodes, 7.4 million actions tried, 0 dead ends'
description: "As a child, I loved point and click adventure games. I wanted to see if I could remake one with AI, by guiding it with my own ideas. The result is a free game in eight episodes, in the browser. How to guide the AI, how the engine makes each new episode simpler, how a robot tries every action, and where this kind of game stands today."
summary: "A village where it has been Tuesday for forty years, a hero who cannot lie, and a 2,200-line engine that knows nothing about the story. The Lost Property Office is my attempt to find the point and click games of my childhood again, with Claude to write, draw and code. The eighth and last episode needed only 77 more lines in the engine. What has become easy, and what still isn't."
mastodon: |-
  As a child I loved point and click adventures, so I tried to make one with AI, guided by my own ideas. The hero returns lost objects and cannot lie: to say a lie, he first has to make it true. It is free, in the browser, and the eight episodes are out. How I guided the AI, an engine that knows nothing about the story, and a robot that tries every action.

  #PointAndClick #GameDev #TypeScript #IndieDev
---

When I was a child, I loved point and click adventure games. You click on everything, you pick up an absurd object, you try to use it on everyone, and you laugh at the answer.

I would never have made a game like that alone. You have to write, draw, animate, compose, code and translate. So I wanted to see if I could find that spirit again with AI, by guiding it with my own ideas.

The result is called [**The Lost Property Office**](https://odilon.insertnocoin.eu/). It is free, it runs in the browser, in English or French, and the series is complete, in eight episodes.

## A hero who cannot lie

Odilon Passavant works for the Lost Property Office. He travels to return objects to people who do not want them back. In the first episode, he arrives in a village where it has been Tuesday for forty years.

His problem: he is **unable to lie**. When a lie would help him, the sentence appears crossed out. To be allowed to say it, he first has to make it true.

![The village gate: Barnabé, a guard with a long white beard, answers Odilon "That's confidential. I am allowed to complain about latecomers, though."](/images/odilon-point-and-click/gate-en.jpg)

This idea carries the whole game. A crossed-out sentence is a goal, and a funny one. The rest follows a few simple rules:

- you cannot die, and you cannot get stuck;
- every bad idea has its own answer, not a "that doesn't work";
- the world is absurd, but it stays logical;
- Odilon's notebook gives a hint when you are lost.

The story, the characters and the places are original. I wanted to find a pleasure again, not copy a game.

## Guiding the AI, in the right order

I worked with Claude. You might think it is enough to write "make me an adventure game". What mattered was the order:

1. **The bible.** A document with the tone, the rule about lies, the characters, the summary of the three acts and the puzzles. It was written before the code.
2. **The mockups.** Characters first, then screens. You approve the style before you produce anything.
3. **The dialogues** of the first act, including the answers to mistakes.
4. **The engine and a single act**, to try for real.
5. **The rest**, only after that.

For the next episodes, each script got a development sheet: the places, the objects, the lies and what makes them true, the order of the puzzles, the tests to add. It starts with the one risky part of the episode, so that it is solved first.

That is the real difference with a single prompt. A sentence like "the joke must give a clue" is used for every line, in every episode. The AI produces, and my ideas, my choices and these rules hold it all together.

Even the drawings are code. Every background and every character is a vector drawing described in JavaScript, then turned into an image. So the characters keep the same line everywhere, and you can fix a moustache without redoing everything. The signs are written by the game, in the player's language, never inside the image. The music is played by the browser, without any audio file.

## An engine that doesn't know the story

The code is in TypeScript, with [PixiJS](https://pixijs.com/) for the display. It is split in two:

```text
packages/engine  rules, dialogues, sound
episodes/ep01    script, texts, images
episodes/ep02
…
episodes/ep08
apps/web         the start page
```

The engine is about 2,200 lines long. It knows what a place, an object, a dialogue or a lie is, but it knows nothing about the story.

An episode is mostly a **description**. Here is something you can click in the second episode, a hotel:

```ts
{
  id: 'hotel',
  rect: [30, 230, 560, 750],      // click area
  stand: [280, 1195],             // Odilon’s spot
  verbs: {
    look: ['o:hotel.regard'],     // Odilon speaks
    use: [{ go: 'hall' }],        // go inside
  },
  items: { _: ['o:hotel.objet'] }, // useless object
}
```

The line itself is not there: `hotel.regard` is a key, and the sentence lives in one file per language. So adding a language means adding one text file per episode, and one for the interface.

And to add an episode to the game, you need its folder and one entry:

```ts
{ id: 'ep03', name: { fr: '3. L’écho de personne', en: '3. Nobody’s Echo' },
  load: () => import('@odilon/ep03') },
```

The browser only loads the episode you chose.

![The title screens of episodes 2 and 3: The Sea Is Closed, and Nobody's Echo](/images/odilon-point-and-click/episodes-en.jpg)

## Does it really work?

Everybody promises a reusable engine after the first episode. The history of the code lets us check:

| Episode added | Lines added in the episode | Lines added in the engine |
| --- | ---: | ---: |
| 2. The Sea Is Closed | 5,153 | 54 |
| 3. Nobody's Echo | 4,676 | 173 |
| 4. The Suitcase from Carriage 6 | 4,654 | 135 |
| 5. The Forgotten Planet | 4,405 | 45 |
| 6. The Grand Prix of Fibs | 4,501 | 86 |
| 7. Odilon in Triplicate | 4,451 | 153 |
| 8. Box No. 0 | 3,492 | 77 |

In seven episodes, the engine grew by 723 lines, while each episode brings between 3,500 and 5,200 of its own. The third and the seventh needed the most, and that is normal: each brings a new way to play. In one, an echo locked in a jar only repeats the end of sentences. In the other, you play three Odilons in turn. Once they are in the engine, these additions are there for every later episode.

**And for another game?** The principle is the same: other places, other characters, other texts, and the same engine, whose code is [under the MIT licence](https://github.com/mmornati/odilon). I have not done it yet, so I stay careful. Reading the code again, a few traces of Odilon remain: the hero has his name, his way of walking is described in the engine, and the saves start with "odilon" too. They would have to be moved out. And above all you need new drawings and a good story, which is still most of the work.

The idea is not new. [Adventure Game Studio](https://github.com/adventuregamestudio/ags) has been around for a long time, [Visionaire](https://www.visionaire-studio.net/) lets you create an adventure without coding, [Popochiu](https://github.com/carenalgas/popochiu) helps you build one in Godot, and [JSGAM](https://kreezii.github.io/jsgam/) already describes a browser game in JSON. If you want to lay out your places with the mouse, start there. A small home-made engine has another advantage: the AI can read all of it, and you can add exactly the rule you are missing.

## The robot that tries everything

The worst flaw of an adventure game is the dead end: you ate the sandwich in the first act, and you needed it in the third.

Because the rules are separate from the display, a program can play without a screen. It starts at the beginning of each act, tries every possible action, then starts again from each new situation, until it has seen everything.

| Episode | Situations visited | Actions tried | Shortest solution |
| --- | ---: | ---: | ---: |
| 1 | 71,552 | 4,025,120 | 121 actions |
| 2 | 12,998 | 563,961 | 120 actions |
| 3 | 5,192 | 166,918 | 105 actions |
| 4 | 21,850 | 444,922 | 102 actions |
| 5 | 49,003 | 1,220,522 | 139 actions |
| 6 | 14,822 | 286,950 | 136 actions |
| 7 | 58,852 | 612,717 | 132 actions |
| 8 | 4,792 | 65,698 | 78 actions |

That is almost 7.4 million actions, in less than forty seconds on my Mac. The test fails if a single situation can no longer reach the end, if an action has no answer, if a line can never be heard, or if a text is missing in one language.

Then, before each publication, another robot plays the acts of the episodes that changed to the end, with real clicks, in Chromium, Firefox and WebKit, the engine behind Safari. If the engine itself changed, it plays all 24 acts again.

For me, this is the most useful part of the whole project. When the AI writes thousands of lines, I cannot read them all. But I can ask it for proof.

## A niche genre, but alive

Does anyone still play this? Yes, but let's be honest about the size:

- **There are many games.** Steam lists about [12,000 with the "Point & Click" tag](https://store.steampowered.com/search/?tags=1698&category1=998). The tag is broad, and not all of them are real old-style adventures.
- **Very few get noticed.** According to [How To Market A Game](https://howtomarketagame.com/2025-01-15/what-the-hell-happened-in-2024/), out of 1,499 point and click adventures released on Steam in 2024, two passed 1,000 reviews. It is the lowest rate of all the genres measured.
- **But a hit is still possible.** In August 2026, Servant of the Lake, by the studio Rusty Lake, had [almost 30,000 players at the same time](https://mein-mmo.de/en/in-times-of-aaa-flops-i-never-thought-that-a-point-and-click-would-pull-30000-players-at-launch-on-steam,1582533/) on Steam at launch.

So it is a hard bet if you want to make a living. For a personal project, it does not matter at all.

## Why everything in the browser

A game where you click on pictures does not need an installation. A link is enough, on a computer or on a phone.

I am not the only one to think so. On itch.io, about [half of the games](https://itch.io/games/html5) have a version to play in the browser, and the same is true for [point and click games](https://itch.io/games/html5/tag-point-and-click). In [a 2026 survey](https://gamedevreports.substack.com/p/poki-web-gaming-perceptions-in-2026) of 2,000 web players, 58% say they play there because it is free, 56% because access is easy, and 34% because there is nothing to download. The survey was paid for by Poki, a web game portal, so read it with that in mind.

On the technical side, it is very light. The site is a folder of files, published on GitHub Pages, with no server and no account. All the images of an episode fit in about 3 MB in AVIF format.

There are two traps to know about:

- **Saved games.** They stay in the browser. But Safari [deletes this data](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/) after seven days of browser use without you touching the site. So the game lets you export your progress to a file.
- **Sound.** Browsers [usually block it](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay) until the player has clicked. Here, the "Play" button takes care of it.

## What has become easy, and what hasn't

**Easy: producing.** The first episode was published on the afternoon of 26 December, and the eighth and last one the same evening, just before midnight. The writing and the mockups had started before, so this is not "a game in one day". But the eight episodes hold about 100,000 words in French, almost as many in English, and 80 backgrounds. Alone, I would not have finished the first one.

**Not easy: knowing if it is good.** The robot proves that the game can be finished. It does not prove that a puzzle is clever, or that a line is funny. And humour is not the strong point of these models: in [a 2024 study](https://arxiv.org/abs/2405.20956), with the models of that time, twenty professional comedians mostly found them bland. That is why the rules about tone matter, and a human who reads and plays.

**Not easy either: the reception.** In [a Quantic Foundry survey](https://www.gamesmarket.global/quantic-foundry-most-gamers-are-negative-about-the-use-of-gen-ai-in-video-games) of 1,799 volunteer players, 85% have a negative view of generative AI in games. So I prefer to say it clearly: in this game, the code, the drawings, the music and the texts were made with AI. It is a free experiment, not a product.

## What I take away

- **Start with a strong idea, not with code.** A hero who cannot lie gives you puzzles, jokes and an interface.
- **Write the rules before you produce.** They are used by every new request.
- **Separate the engine from the story.** It is classic architecture, and it is what lets you add an episode without touching everything.
- **Ask for proof.** A robot that tries everything is worth more than a promise.

The series is finished, and all eight episodes are online. So [go and return a lost object](https://odilon.insertnocoin.eu/), then tell me in the comments where you got stuck, and which line made you laugh. If there was one.
