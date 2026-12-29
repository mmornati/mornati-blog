---
title: "Hermetic: I Asked for 3D, Then I Checked the Shadows"
categories:
- ai-coding-agents
- programming
tags:
- ai
- claude-code
- threejs
- webgl
- 3d
- game
- javascript
- testing
- open-source
date: '2027-01-08T09:00:00+01:00'
draft: false
slug: hermetic-3d-escape-rooms-in-a-browser-tab
translationKey: hermetic-3d-escape-rooms
cover: cover.jpg
showHero: true
keyfigure: '10 rooms, 0 downloaded 3D models, 333 tests'
description: "Everybody is posting 3D scenes made by the latest models, Claude Opus 5.6 and GPT-6.3 Astra. I wanted to know what is behind the screenshot: real shadows, real reflections, and a frame rate you can play with. So I built Hermetic with Claude, ten 3D escape rooms in a browser tab. What the benchmarks say, how the engine works, what each effect costs on my Mac, and how to test a game nobody has played yet."
summary: "A pretty 3D screenshot proves very little. Hermetic is my test of what Claude Opus 5.6 can do in 3D once you ask for real shadows, real mirrors and a game that can be finished: ten escape rooms in three.js, no build step, no downloaded art. I removed the effects one by one to see what they do and what they cost, and found that the expensive one was not the one I expected. With the rules kept out of the 3D, robots that play every room to the end, and a page that talks to nobody."
mastodon: |-
  Everybody posts 3D scenes made by the latest models. A screenshot doesn't say if the shadows are real, so I built Hermetic with Claude: ten 3D escape rooms in a browser tab, with no downloaded models. Then I removed the effects one by one to see what each does and costs. Post-processing was eating two thirds of the frame.

  #ThreeJS #WebGL #GameDev #ClaudeCode
---

December has been a month of 3D. OpenAI released [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) on the 11th, Anthropic released [Claude Opus 5.6](https://www.anthropic.com/news/claude-opus-5-6) on the 21st, and people keep posting cities, racing games and shooters ever since, often "from one prompt".

The screenshots are impressive. But a screenshot does not tell you whether the shadow is computed or painted, whether the reflection is a real one, or whether the thing runs at 12 frames per second. I wanted to check for myself, on something fun, and see how it behaves as a real web game.

The result is [**Hermetic**](https://hermetic.insertnocoin.eu/): ten 3D escape rooms that run in a browser tab. I pushed it a bit further than planned.

## What the models can do, and what is hard to see

**The makers' side.** Anthropic puts vision and the sense of space among the main improvements of Opus 5.6, and reports 91.4% on BenchCAD 2.1 with tools, against 65.3% for Opus 5.5. OpenAI mentions better 3D visual understanding for Astra, and lists gaming among the creative work it targets. These are the vendors' own numbers and words.

**The projects.** A few that you can open or read:

- [Black Ice](https://github.com/flxrnc/black-ice) (Opus 5.6): a winter walk behind a fox made of northern light, in three.js, with models made by Python scripts in Blender. The author says the first version took about an hour, on top of an earlier scene.
- [Nocturne](https://patch.gg/play/blendi/nocturne) (GPT-6.3 Astra): an open 1930s city with a tram and a ferris wheel. Announced as five days of work, not one prompt.
- [Afterlight](https://afterlight-piscine-des-ormes.openai.chatgpt.site/) (GPT-6.3 Astra): three.js for the camera, and its own code to compute how light bounces. About three hours of work for the model, with a human correcting the course.
- [Claude of Duty](https://github.com/mshumer/Claude-of-Duty), from last summer, with Opus 5: a shooter of about 55,000 lines written by a fleet of agents. Its README is the most useful of the lot. The goal was to match a modern Call of Duty, and "it does not". It also tells how a static benchmark announced 94 fps while the game was unplayable, at 12 to 17 fps.

**The researchers' side** is colder:

- [WorldCoder-Bench](https://arxiv.org/abs/2606.01869) (2,026 tasks) runs the generated worlds and checks how they behave. On its core set, the best of nine models reaches 27.8%. The failures are mostly broken chains of interaction, not missing objects.
- [WorldBench](https://arxiv.org/abs/2610.10622) judges three.js worlds twice, once from the pictures and once from the code. The two disagree on 32% of the required items, mostly code that no picture shows. And if you break a feature but leave its code in the file, a judge that only reads code gives it full marks four times out of five.
- [GameBench](https://arxiv.org/abs/2612.01413) looks at complete games, and concludes that current systems do not produce them reliably yet.

As for who is best, the [3D Worlds Arena](https://www.benchmarkalmanac.com/benchmarks/llm-3d-worlds-arena/) had GPT-6.3 Astra in first place on 25 December. That is a preference vote, and Opus 5.6 was not in the table yet. I have not compared the two models myself: Hermetic is built with Claude, and this is not a duel.

What I kept from all this: **reading the code is not enough, looking at the picture is not enough either**. You have to run the thing, and remove a piece to see whether it was really doing something.

## Hermetic in one minute

![The ten rooms of Hermetic: a flooded station, a greenhouse in orbit, a mirror between two eras, a clock tower, a night train, a motel room, a cabinetmaker's study, a museum at night, a polar base and a theatre](/images/hermetic-3d-escape-rooms/rooms.jpg)

One sealed place per episode. You look around, you touch, you pick things up, and you understand how to get out. There is no goal on screen and no marker. Hints exist if you ask. The game is in English and French, on a computer or a phone, with nothing to install and no account. Four rooms are solo, one is for two players only, and five can be played either way.

Each room is built around one image, and that image is also part of the puzzle:

- in **Undersong**, a station is taking on water, and the water is a mirror;
- in **Tain**, two players stand on each side of a mirror, one in 1923, the other in 1983, and each sees the other's room;
- in **Standstill**, time has stopped and you push it forward or back;
- in **Nightwatch**, a museum has lost its power and you only have a lamp.

I will not say more about the puzzles. The [code is open](https://github.com/mmornati/hermetic), but `rules.js` contains every solution, so play first.

## Are the effects really there?

This was the point of the exercise. "Make it 3D" is easy to satisfy. I wanted shadows that move, reflections that reflect, and light that changes the room.

The simplest check is to switch things off. Here is the same frame of Undersong, four times:

![Undersong, the same frame four times: A with everything, B without the mirror, C without shadows, D without mirror, shadows, environment light and post-processing](/images/hermetic-3d-escape-rooms/effects.jpg)

- **A**: everything on.
- **B**: no mirror. The water becomes a dark sheet. The desk no longer shows in it.
- **C**: no shadows. Light goes through the furniture, and the pipe on the right shines as if nothing stood in front of it.
- **D**: no mirror, no shadows, no ambient reflections, no post-processing. The room is still there, but the sea has gone.

So yes, they are real. Behind them there are well-known techniques, put together with care:

- **The mirror** draws the room a second time from under the water. A shader then bends that image with the waves, and adds rings and foam where the leaks land.
- **The shadows** come from shadow maps: the scene is drawn from the lamp's point of view to know what it can reach. The lamp follows your pointer, so they move all the time.
- **The caustics**, those lines of light that dance on the walls, are added to the material of every surface, along with the wet line left by the water.
- **In Tain**, the mirror is a trick. Nobody streams video. Your browser builds both rooms, and draws the other one with the same camera behind the glass. What travels is the state of the game and the position of the other player.
- **In Standstill**, every gear, raindrop and shard of glass is a pure function of the time you choose. That is what makes it possible to play the storm backwards.

And here is the museum lamp. Watch the shadow of the skeleton on the wall, it would give away a painted one at once:

<video controls muted loop playsinline preload="none" poster="/images/hermetic-3d-escape-rooms/lamp-poster.jpg" style="width:100%;border-radius:8px;margin:1.5rem 0">
  <source src="/videos/hermetic/nightwatch-lamp.mp4" type="video/mp4">
</video>

There is **no downloaded art**. Rust, rivets, wood and stone come from [one Python script](https://github.com/mmornati/hermetic/blob/main/tools/textures.py) that writes the texture files. Objects are assembled in code from boxes, cylinders and curves. The sounds are synthesised in the browser. The first room weighs about 4 MB when you arrive on it.

## What each effect costs

A beautiful room at 15 fps is a slide show. The notes of the pull requests all repeated the same line: "not tested on a real graphics card". The automatic tests run on servers without one. So I measured on my Mac (M4), on the same Undersong frame, in a 1600 × 900 window:

| Time to draw one frame | Normal screen | Retina screen |
| --- | ---: | ---: |
| Everything on | 11.6 ms | 33.7 ms |
| Without the mirror | 10.2 ms | 31.5 ms |
| Without shadows | 9.3 ms | 28.7 ms |
| Without post-processing | 5.5 ms | 11.3 ms |
| Without any of them | 2.6 ms | 6.3 ms |

*Median of 108 frames per line, waiting for the graphics card to finish. For 60 fps you need less than 16.7 ms.*

The mirror draws the room twice, so it looks like the obvious suspect. It is not. On a Retina screen, **two thirds of the time goes into post-processing**: smoothing the edges, the glow around lights, the colours, the grain. That work depends on the number of pixels, and Retina has four times more.

Nobody will open a settings menu to play for twenty minutes, so the engine adjusts itself. It averages 50 frames, and if they take more than 26 ms (about 38 fps), it gives something up:

```js
const slow = acc / n > 26; acc = n = 0; if (!slow) return;
if (ratio > .7) { ratio = Math.max(.7, ratio * .82); resize(); }
else savings.shift()?.();
```

Resolution goes first, in steps of 18%. Then comes a list given by each room: for Undersong the mirror, then the shadows. On my Retina window, the game started at 34 fps, dropped its resolution once in the first seconds (40 fps), then once more, and settled around 55 fps.

The table also shows what to improve. Resolution first is the right choice, but giving up the mirror saves very little on my machine, and post-processing is not in the list at all. That is the next change to make.

## An engine first, rooms after

The first version was one room. The interesting part came with the second: what belongs to the room, and what belongs to every room? Today the shared engine is about 90 KB of code, for ten rooms that weigh 890 KB together.

The rule that holds everything is that **the 3D decides nothing**:

```mermaid
flowchart LR
  P[Click, touch, keyboard] --> A["act('use', …)"]
  N[Second player] --> A
  A --> R["rules.js<br/>no 3D, only a state"]
  R --> S[New state]
  S --> V[Room: animation, light, sound]
  S --> B[Save in the tab]
  S --> O[Relay to the other player]
```

Each room has a small `rules.js` file, about 65 lines long. It receives a state and a gesture, and says what happened. It does not know that three.js exists. Saving, resuming after a reload, hints and two-player mode are written once in the engine, because all of them only need the state.

The rest is a matter of settings:

- **Look**: each room calls `grade({...})` with its own shadows, saturation, grain and glow, and adds a small colour theme for the interface.
- **Languages**: no text in the code, one file per language, even for the labels painted on the machines. A new language is a set of translated files and one line. The tests refuse a missing sentence, and check that a translated document still leads to the right code.
- **Home page**: one line in a list. If a room is missing from it, the tests fail.
- **Two players**: a small relay on Cloudflare connects two browsers and remembers the last state. It knows nothing about the puzzles. The same code runs on Node with `npm start`, so two tabs are enough to try it.
- **No build step**: plain JavaScript modules, with three.js and the fonts inside the repository. Clone, `npm start`, play.

### The character you can talk to

Each room has a character. By default its lines are written in advance. If you wish, you can connect your own model: Anthropic, OpenAI, Mistral, or a local one with Ollama. Then you can really talk to it.

Two decisions here:

- **The model chats, the code judges.** An answer can never open a door. And since a model can always say too much, its answer is checked before it is shown: if it contains a solution, it is replaced by a written line.
- **Your key is yours.** It lives in a separate worker, and only goes to the provider you chose. If you ask to keep it, it is encrypted on your device with a passkey or a passphrase. To make that promise credible, the page loads nothing from outside and a strict security policy enforces it.

## Testing a game nobody has played

An agent that writes a puzzle also knows the answer. It is the worst possible tester. So the checks do not ask its opinion:

1. **The rules.** 333 tests run in under a second. They prove that solutions are unique and that the clues lead to them. In Vacancy, 400 games are played with random gestures, up to 120 each, then with the solution: the room must always remain possible to finish.
2. **The whole game.** On every pull request, a robot opens a real browser and plays each room to the end, once at computer size and once at phone size, one in English and the other in French. For two players, it opens two browsers. It also reloads the page halfway, to check that the game resumes.
3. **What the eye would see.** For the objects to find, the test casts rays from the camera and counts the points where the object is really in front. This one comes from a real mistake: in Vacancy, a suitcase tag had been modelled *inside* the lid. The robot could still click on it, so the test was green, and no human could see it.
4. **The security policy**, recalculated for each page.

It takes about ten minutes, and only then is the site published.

What these tests do not say is whether the game is **good**. That part was mine. I played Standstill and found it too easy: you only had to slide through time and read the answers. Three puzzles out of four were rewritten. Then came the bigger change. The first rooms told you what to do, with a goal and an orange marker. A real escape room does not, so we built one that you simply search, Vacancy, and then converted the first five.

## What I take from it

The first commit in the repository is from 25 December at 8 in the morning. The tenth room was merged that evening, and the last conversion the next morning. The code was written by Claude, and the commits that name a model say Opus 5.6. For me it answers the original question: yes, these models can now do 3D, with real light and real shadows, not only a nice picture.

But speed is not the main lesson. I take three things from it:

- **Ask for proof, not for beauty.** "Add reflections" gives you something shiny. "Show me the frame without them" gives you an answer.
- **Put the decisions outside the 3D.** This is what makes the game testable, translatable and playable by two. It is ordinary architecture, and it matters more when the code arrives this fast.
- **Measure on a real machine.** The tests were all green, and none of them could tell me that post-processing was eating two thirds of my frame.

And the limits: my numbers come from one Mac and one frame. The robots play at phone size, which is not a phone. Difficulty has mostly been judged by one player, me.

So I need you. [Pick a room](https://hermetic.insertnocoin.eu/), take somebody with you for Tain, and tell me in the comments where you got stuck, and whether it was the good kind of stuck. And if the image gets blurry on your phone, now you know why: the engine is trading pixels for speed.
