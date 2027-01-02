---
title: "What if they talked? I gave voices to the characters of my game"
categories:
- ai-coding-agents
- programming
tags:
- ai
- text-to-speech
- elevenlabs
- gemini
- music
- game
- javascript
- open-source
date: '2027-01-20T09:00:00+01:00'
draft: false
slug: giving-game-characters-a-voice-ai-voices-and-music
translationKey: ai-voices-and-music-for-a-game
cover: cover.jpg
showHero: true
keyfigure: '775,000 characters to say, about $62 of voices'
description: "One scene of my adventure game, played by ElevenLabs, by Gemini, and by mumbles computed in the browser, with three waltzes to choose from. The listening page is inside the post, so you can judge for yourself. With the prices of voice and music services, the licences, who uses them in video games, and what players, actors and developers say about them."
summary: "Is it easy to give a voice to the characters of a small game? I took one scene of The Lost Property Office and had it played by ElevenLabs, by Gemini and by a mumble synthesiser, with three versions of the waltz at the ball. You can listen to all of it in the post. I also worked out what the whole game would cost, in money, hours of listening and megabytes, and I tell you what I preferred."
mastodon: |-
  I gave voices to one scene of my adventure game: two takes by ElevenLabs, one by Gemini, and mumbles computed in the browser. You can listen to all of them in the post and pick your own. Voicing all eight episodes, in two languages, would cost about $62 a take. The real price is hours of listening.

  #GameDev #TextToSpeech #ElevenLabs #IndieDev
---

[The Lost Property Office](https://odilon.insertnocoin.eu/) is a small adventure game, free and [open source](https://github.com/mmornati/odilon), played in the browser. Its characters talk a lot, but only in speech bubbles. And the music is computed by the browser, note by note.

I wondered whether I could easily go further and give them a voice. So I ran a test, on a single scene, with the tools of the moment.

For now, I am not adding these voices to the game. That is not a failure, it is the point of this kind of project: the game is mostly a playground where I try things. It would be easy to add later, and I will show you how. Meanwhile the sounds were there, and leaving them in a folder would have been a shame.

## Listen first

The scene comes from the second act. Odilon, who cannot lie, asks four villagers to tell the story of the same night, one after the other. There are five characters, twelve lines and one sentence of narration, which stays silent. The recordings are in French, with subtitles.

{{< voices >}}

I picked a scene where almost everybody speaks and then, for each character, a voice that fitted the idea I had of them. All of it was made on the free plan of ElevenLabs.

There are four versions to compare:

- **two takes from ElevenLabs**, with the Eleven v4 model, on the same text;
- **one take from Gemini 3.8 Flash TTS**, Google's voice model;
- **mumbles**: one small synthetic voice per character, which follows the vowels of the text without ever saying a word.

For the music, the waltz at the ball exists in three versions: the one in the game, a Flow Music version built on our tune, and another waltz by Flow Music.

I set all the versions to about the same volume, because the loudest one often sounds like the best.

Play the two ElevenLabs takes one after the other. The text is identical, the acting is not. It is the first thing to know about these tools: **you do not order a voice, you pick a take**.

## What I can measure

I leave it to you to decide whether the mayor is funny. But something more down to earth can be checked: can you understand the text? I had the 36 files transcribed by Whisper, a speech recognition model, in its small version, and counted the words that differ from the text of the game.

| Version | Length of the 12 lines | Different words, out of 161 |
| --- | ---: | ---: |
| ElevenLabs, take 1 | 48.1 s | 4 |
| ElevenLabs, take 2 | 47.9 s | 5 |
| Gemini | 49.3 s | 10 |

It is a modest test: one scene, one take for Gemini, and a machine doing the listening. Some mistakes are Whisper's own, like writing "Filibert" for Philibert. Two words come back in all three versions: **beffroi** (belfry) and **battant** (the clapper of the bell). The first becomes "béfroid", the second "bâtan" or "bâton". I cannot always tell who is wrong, the voice or the ear, but I know which words to listen to first.

Once, Whisper hears Gemini say a "Moi," that is not in the text. That is exactly what you want to catch before publishing, and it is easy to automate.

## What about the whole game?

One scene costs nothing. The real question is the complete game. I counted, in the files of the game, every sentence said by a character, narration included:

| | Lines | Characters in French | Characters in English |
| --- | ---: | ---: | ---: |
| Episode 1 | 1,094 | 77,016 | 74,464 |
| Episode 2 | 896 | 57,141 | 54,265 |
| Episode 3 | 797 | 47,164 | 45,852 |
| Episode 4 | 741 | 45,377 | 44,251 |
| Episode 5 | 712 | 48,560 | 47,456 |
| Episode 6 | 674 | 39,449 | 37,459 |
| Episode 7 | 741 | 47,461 | 45,118 |
| Episode 8 | 514 | 32,543 | 31,250 |

That makes **775,000 characters**, or about thirteen and a half hours of voice at the pace of the scene. Here is the price of a single take of every line, in both languages:

| Service | Public price | The whole game |
| --- | --- | ---: |
| [ElevenLabs v4](https://elevenlabs.io/pricing/api) | $0.08 per 1,000 characters | about $62 |
| ElevenLabs v4 Turbo | $0.04 per 1,000 characters | about $31 |
| [Gemini 3.8 Flash TTS](https://aistudio.google.com/docs/pricing) | $0.0045 per 10 s | about $22 |
| [Google Chirp 3 HD](https://cloud.google.com/text-to-speech/pricing) | $30 per million, first million of the month free | $0 |
| [Voxtral Mini TTS 3.1](https://docs.mistral.ai/inference/pricing) (Mistral) | $13 per million | about $10 |

*Prices read on 26 December 2026, without taxes or subscriptions. Gemini's is the rate in force since 1 January 2027: it doubled that day. I only tried v4 and Gemini 3.8 Flash. The Mistral page does not say whether Voxtral 3.1 speaks French.*

With three takes per line, the most expensive one ends up around $190. For a dub in two languages, that is very little. For a free game that earns nothing, it is already money I do not feel like spending just to add voices.

And money is not the only cost:

- **Ears.** Checking a single take means listening for thirteen and a half hours. With three takes it is about forty, before any correction.
- **Weight.** At the bitrate of my files, episode 1 would weigh about 84 MB of voices, for one language. All its pictures take 2.8 MB, in AVIF. You can compress more, and load line by line, but the order of magnitude changes.
- **Consistency.** Odilon alone says half of the text. His voice has to stay the same over hundreds of separate requests.
- **The text freezes.** Today I fix a joke by changing a line. With voices, every fix needs a new take, per language.

## Which service to choose

For open voices you can run at home, and for the ones you are allowed to publish, I already did the tour in [the post on narrated videos](/canvas-videos-with-voice-over-in-javascript/). For a game with characters, I would mostly look at these:

- **ElevenLabs** for the acting. The v4 model accepts directions like `[whispering]` in the text, and can generate a dialogue with several voices. The free plan does not allow commercial use, and [asks for "elevenlabs.io" in the title](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform.md). The first paid plan is $6 a month. Worth knowing: a sound made outside a subscription does not become commercial if you subscribe afterwards.
- **Gemini** for the price and the free trial. One request accepts [two voices at most](https://aistudio.google.com/docs/speech-generation), so my scene with five characters has to be cut into pieces. Every sound carries SynthID, a watermark you cannot hear.
- **Qwen3-TTS** (Apache 2.0 licence) if you want to keep everything at home. It speaks French, but I did not test it here.

Be careful with old comparisons, this market moves fast. [OpenAI shut down](https://developers.openai.com/api/docs/deprecations) tts-1 and gpt-4o-mini-tts on 6 January, and [Hume closed](https://hume.ai/blog/octave-the-first-text-to-speech-model-that-understands-what-its-saying) the Octave API in November. If your game generates its voices on the fly, that date becomes your problem. Files already recorded do not stop.

On quality, the [Artificial Analysis ranking](https://artificialanalysis.ai/text-to-speech/leaderboard) had five models almost level at the top at the end of December, both Eleven v4 models among them, with Gemini 3.8 Flash in eleventh place. It is about English. I found **no independent ranking for French**, which is one more reason to listen for yourself.

## And the music?

The waltz of the game is code. Eight chords, a clarinet tune, a loop of 24 beats that lasts eleven seconds. It weighs almost nothing, and above all it adapts: the same waltz moves from one instrument to another depending on the place. At the inn you hear the harp. At the town hall, the bassoon.

[Flow Music](https://www.flowmusic.app/pricing), Google's tool, can start from a tune you give it. I made two attempts. For "our tune", I gave it the original file and asked for a waltz on the same melody. For "another waltz", I simply asked for a waltz. To hide the seam of the loop, the page cuts the file at exactly six turns of the waltz, 65.45 seconds at 132 beats per minute. In exchange, it is a single block: you can no longer take the clarinet out when the player walks into the inn.

My opinion after listening: the waltz made from scratch is a little too rich for background music. And the one remade on our tune brings nothing really different, apart from 0.9 MB to download. So for the music, I am keeping the code.

| Service | Price | For a small game |
| --- | --- | --- |
| [Flow Music](https://www.flowmusic.app/pricing) | free with daily credits, then from $8 a month | takes your own tune; the pricing page is not clear about commercial use |
| [Lyria 4, through the API](https://aistudio.google.com/docs/pricing) | $0.10 a song | the cheapest per track |
| [ElevenLabs Music](https://elevenlabs.io/music-terms) | from $6 a month | the terms define an "Indie Game" and allow it, under a revenue threshold |
| [Suno](https://suno.com/pricing) | from $10 a month | commercial rights on paid plans, 20 downloads a month on the first one |
| [Stable Audio 3](https://stability.ai/license), small models | free at home under $1M of revenue | trained on licensed sounds |
| [ACE-Step 1.5](https://github.com/ace-step/ACE-Step-1.5) | free, MIT licence | runs at home, training data not described |

Mind the small print. At [Mubert](https://mubert.com/render/pricing), only the most expensive plan covers games. At [AIVA](https://www.aiva.ai/pricing), the middle plan is limited to social networks.

The law has not settled. On 31 July 2026, the [Munich court](https://www.justiz.bayern.de/gerichte-und-behoerden/landgericht/muenchen-1/presse/2026/16.php) largely sided with GEMA, the German authors' society, against Suno. The ruling targets Suno, not its users, and it is not final. In the United States, music made from a simple prompt [is not protected](https://newsroom.loc.gov/news/copyright-office-releases-part-2-of-artificial-intelligence-report/s/f3959c36-d616-498d-b8f9-67641fd18bab) by copyright: anybody can take it. So starting from your own tune at least gives you a legal argument.

## Who uses it, and how it is received

**Arc Raiders** is the case to know. Embark had paid actors to use their voices in synthesis. The game was a huge success, and the voices were criticised anyway, to the point that the studio re-recorded part of them with humans. Its boss [summed it up](https://www.engadget.com/gaming/arc-raiders-replaced-some-of-its-ai-generated-voice-lines-with-professional-actors-184915627.html): "A real professional actor is better than AI".

**Stellaris** had an easier time. There, AI gives its voice to... an AI, plus an advisor, and the original actors [receive royalties](https://www.gamingonlinux.com/2024/05/stellaris-devs-clarify-ethical-ai-use-in-the-stellaris-the-machine-age-dlc/) on every line.

**EA Sports FC 27** recreated the voice of John Motson, a commentator who died in 2023, [with the agreement of his family](https://www.ggrecon.com/articles/ea-fc-27-john-motson-ai-commentary/), which is paid. Reactions are mixed.

**In France**, things are more tense. Games came out [without French voices](https://www.jeuxonline.info/actualite/65797/doublage-francais-absent-plusieurs-jeux-microsoft-ea-suite-clauses-liees-ia) because actors refused clauses about AI. In January 2026, eight dubbing actors [sent formal notices](https://www.france24.com/fr/info-en-continu/20260203-clonage-de-voix-deux-soci%C3%A9t%C3%A9s-d-ia-dans-le-viseur-de-huit-doubleurs-fran%C3%A7ais) to two companies over cloned voices.

And a few numbers:

- In the November 2026 [GDC survey](https://gdconf.com/state-of-the-game-industry-november-2026/), 55% of game professionals see the effect of generative AI as negative, and 40% use it at work.
- [Steam](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) asks you to declare AI content that ships with the game, and names sound. It is not interested in coding help.
- [Deezer](https://newsroom-deezer.com/2026/07/ai-music-exceeds-50-percent-daily-uploads-deezer/) receives about 90,000 AI tracks a day. They make 1 to 3% of streams. In its blind test, 97% of people could not tell all of them apart.

**On the tools side**, complaints look alike. On [Google's forum](https://discuss.ai.google.dev/t/gemini-3-8-tts-voice-consistency-issue/186103), developers see the voice of Gemini 3.8 change in the middle of a recording, and the team says it is looking into it. On [Trustpilot](https://www.trustpilot.com/review/elevenlabs.io), ElevenLabs has 2.7 out of 5, with almost as many one-star as five-star reviews, and complaints about credits and billing. [Suno](https://www.trustpilot.com/review/www.suno.ai) is at 1.6. These scores come from people who felt like writing, so take them as a list of things to check.

## Mumbles, the other way

The Sims speak Simlish, and the characters of Celeste chirp on a synthesiser. You hear the mood, you read the meaning. It is an old video game idea, and it solves almost every problem on my list.

The code in the page fits in an 11 KB file. Each character is one line of settings:

```js
m: { pitch: 88, range: 1.5, mouth: 0.86, speed: 0.84, drawl: 1.7, says: 'bmbrpvl' }, // the mayor
p: { pitch: 146, range: 1.7, mouth: 1.05, speed: 1.36, crack: 0.16, says: 'tfpskzt' }, // the postman
```

The mayor is low and slow, and drags the ends of his words. The postman is in a hurry and his voice cracks. The vowels come from the text, a question goes up, a full stop goes down. There is nothing to download, a correction costs nothing, and the language hardly matters. Try the goat, it is in the list too.

## How I would add it

The game lends itself to it, because every line already has an address. In the code, `'b:ordre.ouvert'` means: Barnabé says the sentence `ordre.ouvert`. The sentence itself lives in one file per language. So it would take five things:

1. store each sound under the same name, for example `fr/ordre.ouvert.mp3`;
2. play it if it exists, otherwise mumble, otherwise keep the bubble alone;
3. keep a fingerprint of the text, to regenerate only the sentences that changed;
4. have Whisper proofread every sound, and listen to the suspects first;
5. leave a setting to turn the voices off, and say clearly that they are synthetic.

The listening page above already does the most enjoyable part: the mouths open with the loudness of the sound.

## What I take away

- **For voices, ElevenLabs is my favourite.** It is excellent. But I do not feel like paying to make the characters of a free game talk.
- **Gemini is a very good alternative**, for about a third of the price.
- **For music, code is enough.** The generated waltzes added nothing more to the game.
- **Yes, it is easy.** A scene played by five voices, in a web page, is within reach of an evening project.
- **An actor is still an actor.** For a game I sell, I would do what Embark ended up doing. For a free project, a synthetic voice that says so seems honest to me.
- **The smallest tool is not ridiculous.** Mumbles win on almost everything, except the emotion of a real sentence.

Now it is your turn. Which version would you pick for the game: take 1, take 2, Gemini, the mumbles, or silence? And which waltz? Tell me in the comments, it may well decide what comes next.
