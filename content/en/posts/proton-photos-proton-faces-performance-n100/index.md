---
title: "80,000 encrypted photos, found in a blink: what proton-faces adds in front of Proton"
categories:
- programming
- devops
tags:
- proton
- self-hosted
- open-source
- performance
- machine-learning
- semantic-search
- privacy
- n100
date: '2027-01-12T09:00:00+01:00'
draft: false
slug: proton-photos-proton-faces-performance-n100
translationKey: proton-faces-performance
cover: cover.jpg
showHero: true
keyfigure: '80,290 photos, 0.35 s to jump back to 2008'
description: "Proton keeps my photos encrypted, so it cannot look inside them. proton-faces does that part at home, on a small Intel N100. I timed both in the same browser on 80,290 photos, found out why my own app was slow (not Python: a hard disk), and more than doubled the chances of finding the right photo first by changing the search model. The numbers, what they cost, and what they do not say."
summary: "Opening the library, jumping back to 2008, searching for a beach, opening the 13,289 photos of one person: Proton Drive web and proton-faces, timed side by side on 80,290 photos. Why a comparison like this is not a race, how a page of photos went from 3 seconds to 62 ms without rewriting anything in Rust, and how the search went from 'every house in the library' to 'the house in our village'. With the 550 GB my own indexer wrote for nothing."
projects:
- proton-photos
mastodon: |-
  Proton keeps my photos encrypted, so it can't look inside them. proton-faces does that part at home, on a small Intel N100. On 80,290 photos, going back to 2008 takes 0.35 s. My app was slow at first and I wanted to rewrite it in Rust. The culprit was a hard disk: a page of 200 photos went from seconds to 62 ms.

  #SelfHosting #ProtonDrive #Photos #Privacy
---

In August I wrote about [how I built proton-faces](/proton-faces-search-proton-photos/): a small self-hosted application that adds search, faces and places to my Proton Photos library. At the end the index worked. The question I had left open was the one that matters every day: **is it pleasant to use?**

So I took a stopwatch. This post is about what I measured, what I had to fix at home, and how the search got much better in December.

## This is not a race

Let me start with the part that is easy to misread. There are two columns of numbers below, and one of them is always smaller. That does not make Proton slow, or badly built.

Proton Photos is **end-to-end encrypted**. Proton's servers store files they cannot open. That is why I moved my photos there, and it has a direct consequence: no server at Proton can recognise a face or a beach, or prepare a page of thumbnails in advance. Your browser receives encrypted data and decrypts it, photo after photo. The waiting time you see is the price of the lock.

proton-faces takes the other side of the deal. It runs in my house, with my own session. It reads each photo once, keeps a small decrypted thumbnail and an index, and never writes anything back.

```mermaid
flowchart LR
    P["Proton<br/>originals, encrypted"] -->|"read-only, once per photo"| N["Intel N100 at home<br/>thumbnails + index"]
    N -->|"pages, faces, search"| B["Browser"]
    P -.->|"full photo, on demand"| N
```

So the comparison is not "who codes better". It is: **what do you gain when you put a small machine you own in front of an encrypted service?**

## The film

I made a short one, a minute and a half, with the measured times running on screen. Every photo and every name is blurred, the numbers are real.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="https://mmornati.github.io/proton-faces/video/performance.html?embed=1&lang=en" title="Proton Drive and Proton Faces, timed on 80,290 photos" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 44px);border:0;border-radius:8px;background:#050505"></iframe>
</div>

*Press Play (sound on). [Open it on its own page](https://mmornati.github.io/proton-faces/video/performance.html?lang=en). It is not a video file: every frame is [drawn in JavaScript](/canvas-videos-with-voice-over-in-javascript/).*

## The numbers

Measured on 21 December 2026, one after the other, in the same Chrome on the same Mac. The library holds 80,290 photos over 27 years. Only the search dates from 24 December: I had changed the model in between, more on that below.

| | Proton Drive web | proton-faces |
|---|---:|---:|
| Open the library, first thumbnails | 3.4 s | 1.4 s |
| Jump far back, until the screen is full | 4.2 to 7.1 s | 0.35 s |
| Search "plage" (beach) | file names | about 0.4 s, by content |
| Open one person (13,289 photos) | – | 0.4 s |
| Faces found | – | 144,840 |
| People grouped | – | 11,164 |

![On the left, Proton Drive while the thumbnails of November 2023 are being decrypted; on the right, proton-faces on December 2008. All photos are blurred](/images/proton-faces-performance/jump.jpg)

The jump is the one I feel most. Scrolling a timeline is a series of guesses: a bit further, no, before that, there. At five seconds per guess you give up. At a third of a second you wander, and wandering is half the pleasure of old photos.

Search deserves a precise word too. Proton Drive can search, and it does it in a way that respects the encryption: the browser builds an index on your own machine, then looks through file names. For a document called `insurance-2026.pdf` that is perfect. For `IMG_4032.jpg` it cannot be.

What these numbers do not say:

- They come from **one house, one connection, one day**. Yours will be different.
- proton-faces starts with an advantage: its thumbnails are already decrypted. The first pass over the library had to be paid once, with about a day of computing.
- Proton moves too. Its [roadmap](https://proton.me/drive/roadmap) lists faster photo loading on the web in May 2026, and photo and album support in the official command line in July.

## The slow one was me

In November, the slow application was mine. I had reduced the number of processes to save memory, and browsing had become heavy. I asked Claude Code for a full audit, with an idea already in my head: this is Python, let's rewrite it in Rust or Go.

The measurements on the server said something else. One page of 200 photos took **1.9 to 3.5 seconds the first time, and 7 ms the second**. A language does not do that. A disk does.

The index and the thumbnails were on a big spinning hard disk, shared with other applications. Counting the faces of 200 photos needs about 200 random reads, and a spinning disk takes around 10 ms for each. There are my two seconds. The machine also had an NVMe drive with 323 GB free.

As for the machine learning, it already runs in C++ inside ONNX Runtime. A rewrite would have cost months to save a few milliseconds, and the disk would still have been there.

What we did instead:

- moved the index, the thumbnails and Proton's SDK cache to the NVMe, about 6 GB;
- added a disk cache for full-size photos already opened;
- kept thumbnails in the browser, which until then downloaded them again every hour because the signed addresses changed;
- gave SQLite a bit more memory.

| Measured inside the server | Before | After |
|---|---:|---:|
| A page of 200 photos | 1.9 to 3.5 s (cold) | **62 ms** (median) |
| One thumbnail | about 26 ms | 3 ms |
| Full photo, first opening | goes through Proton | 1.6 s, still through Proton |
| Full photo, next openings | same as the first | **8 ms** |

The first opening of a full photo has not changed, and that is normal: the original lives at Proton, encrypted, and it has to come down.

## Searching the way you remember

You don't remember a file name. You remember "the dog on the beach", "the Christmas tree in the old house", "Grandma's birthday cake". That is the search I wanted, and in December I tested it seriously.

It disappointed me three times.

**It only understood English.** "Chien sur la plage" returned noise. The fix was a multilingual text encoder trained to speak the same "language" as the image model. No photo had to be indexed again.

**It did not know my house.** I typed "maison" expecting ours. I got lovely farmhouses, new builds, and a house in Stockholm. The model was right: it knows what a house looks like, not which one is mine. So the application now reads the query first. In "maison à" followed by the name of our village, the village becomes a filter on the place, and the model ranks only the photos taken there. No new AI, under ninety lines of ordinary code.

**It was often approximately right.** That one was the model itself. CLIP dates from 2021, so I compared it with Google's **SigLIP 2**, first on a public set of 3,600 photos captioned in French:

| | CLIP, multilingual | SigLIP 2 |
|---|---:|---:|
| Right photo first, from a full sentence | 31% | **68%** |
| Right photos in the first 20, for one word | 10 | **15** |
| Time to index a photo, one thread, on the test machine | 0.13 s | 0.42 s |
| Memory for the text encoder | about 0.2 GB | about 0.6 GB |

A public benchmark is not my family, so the second test ran on the N100, on 3,000 of my own photos and ten searches. SigLIP 2 was better on eight. "Sunset" was a draw, "birthday cake" slightly worse. The clearest was "Christmas tree": CLIP did not find a single one, SigLIP 2 found almost nothing else.

One detail I like. As it came, the new text encoder took 1.2 GB of memory. Compressing all of it to 8 bits lost about ten points of accuracy. Compressing **only its vocabulary table** halved the memory, with identical scores.

### The bill

Better search is not free, so here is the invoice:

- **About 22 hours of computing**, once, to index 80,283 photos again. The old model kept answering until the new one was ready. A new photo takes about one second.
- **A slower query.** With CLIP, "plage" answered in 0.09 s in the browser. When I timed both models again inside the server, on ten searches, I got 23 ms with CLIP and **0.34 s with SigLIP 2**. The 0.4 s in the table and in the film is an estimate: the server time for "plage" (0.30 s), plus the network and the display. I happily give a third of a second for the right photo.
- **About 550 GB written to disk for nothing.** During those 22 hours, my indexer rewrote its complete files every minute. It was my observability that caught it, not me. Version 1.7.1 writes one file, every fifteen minutes.

And no vector database: comparing a query with the 80,288 photos, one by one, takes 18 ms on this machine.

## All this on an N100

The machine is a mini-PC with an Intel N100, four small cores and 16 GB of RAM, and it runs plenty of other things. On the day I write this, for proton-faces:

| | |
|---|---:|
| Memory, all three containers | about 1.6 GB |
| CPU when nobody is browsing | under 1% |
| Disk, everything included | 6.3 GB |
| of which thumbnails | 3.0 GB |

Six gigabytes to browse and search a library whose originals stay at Proton. No graphics card, no cloud API.

## What you accept in exchange

Putting something in front of an encrypted service moves part of the trust, and it would be dishonest to skip it.

- **Your thumbnails are decrypted at home.** So are the faces and the names. The encryption at Proton has not changed, but this machine must now be protected like the photos themselves: updates, encrypted disk, no careless exposure to the Internet.
- **It holds a Proton session.** The application only reads, but the session file is a key. Treat it like one.
- **Places are partial.** Only 17,463 of my photos have a position, recovered from my old Google export. A search by place cannot find a photo that does not know where it was taken.
- **It is one more thing to run.** If it stops, nothing is lost: Proton has the originals.

## Does something similar exist?

Yes, and that is good news: it shows that encryption and search can live together, as long as the computing happens on your side.

- **[Ente](https://ente.com/help/photos/features/search-and-discovery/machine-learning)** is an end-to-end encrypted photo service with faces and search by description built in. The models run on your phone or computer, and the indexes are synced encrypted. It does not work in their web version, for the same reason as everywhere: something has to do the computing.
- **[Immich](https://docs.immich.app/features/smart-search)** is the reference if you want to host everything yourself, originals included. It is a different choice: no encrypted service behind it, you are the service. The SigLIP 2 export I use comes from their work.
- **[An unofficial Android client](https://github.com/gitakoos/proton-photos)** for Proton Photos added faces and search by description on the phone itself last September.
- **[Proton Photo Hub](https://github.com/fareslassoued/proton-photo-hub)** has an idea very close to mine, and is very young.

Could Proton do it on the device one day, like Ente? Technically yes. I found nothing announced about it, and that is their choice to make. What I notice is that they left the door open: their [SDK](https://github.com/ProtonDriveApps/sdk) is public, and without it proton-faces would not exist.

## What I take from it

I did not leave Google Photos to find a faster Google Photos. I left so that my photos would be mine, and Proton does exactly that. What was missing cannot live on their servers, by design. It can live in a box the size of a sandwich, in my house.

Proton keeps the photos. The little machine finds them. Together they give me something I would not trade for what I had before.

The code is [on GitHub](https://github.com/mmornati/proton-faces), with a demo mode that needs no Proton account. SigLIP 2 is optional: `SEARCH_MODEL=siglip2`, and one night of patience.

## How it was made

The audit, the fixes, the search tests and the film were made with Claude Code between 22 November and 21 December. It is the one that talked me out of Rust, numbers in hand, and also the one that wrote the indexer that rewrote everything every minute. This post was drafted from those sessions. While checking it, we noticed that the search time in the film was from before the model change, so it was measured again and the film was corrected.
