---
title: "I Write My Posts with an AI. Changing One Word Shouldn't Need a Pull Request"
url: https://blog.mornati.net/i-write-my-posts-with-an-ai-changing-one-word-shouldnt-need-a-pull-request/
author: Marco Mornati
date: 2026-12-23
language: en
description: "The posts on this blog start as my notes and become articles over hours, sometimes days, of work with Claude Code: research, data, checks, tests, three languages. Reviewing them through pull requests worked for big changes and got in the way for small ones: a word, a paragraph I wanted to write myself, a draft I was not ready to push. So I built a review desk: the post opens on localhost like a sheet of paper, I correct it in place or leave notes in the margin, and one command hands everything to Claude, which applies it in all three languages and answers each note."
tags: ["ai","claude-code","writing","blogging","code-review","python","workflow"]
translations:
  it: https://blog.mornati.net/it/scrivo-i-miei-articoli-con-unia-cambiare-una-parola-senza-pull-request.md
  fr: https://blog.mornati.net/fr/jecris-mes-articles-avec-une-ia-changer-un-mot-sans-pull-request.md
---

# I Write My Posts with an AI. Changing One Word Shouldn't Need a Pull Request

Most posts on this blog are written with an AI. I don't hide it, and many of them end with a short "how it was made". But "written with an AI" says very little about how it actually goes, and the part that took me the longest to get right isn't the writing. It's the **review**: reading the draft, changing what I don't like, and getting a new version without starting over.

This post is about that loop: where a post comes from, how I used to review it, why that stopped working for small changes, and the small tool I built on this blog to fix it. You may already know the idea from my slides: it's the same problem I solved with [Peitho](https://blog.mornati.net/peitho-slides-as-code-review-loop-for-coding-agents/), in a much smaller form.

## 1. A post starts as notes

Almost every post starts with a project or an idea, and a file of notes. Sometimes ten lines, sometimes three pages. They are not written for a reader: half sentences, links, numbers I remember, things I want to say in a certain order.

I give those notes to Claude Code, in the blog's repository. And inside the notes, there are instructions as much as content:

- "**do some research** on this", when I know a topic exists but not what has been published on it;
- "**find data** for this part", when a claim needs a number;
- "**check this**", when I'm not sure I remember right;
- "**run a test**", when the answer can be measured instead of argued.

That last one changed the most. The numbers in the [Searching the house](https://blog.mornati.net/why-an-llm-cannot-find-the-living-room-light/) series come from a benchmark of 60 questions on a frozen copy of my house, built and run while the posts were being written. In [the post about a PC doing too much](https://blog.mornati.net/a-pc-doing-too-much-the-same-alert-analysed-three-times-by-an-ai/), the agent queried my observability tool to check every claim the AI analyses made. For [Peitho](https://blog.mornati.net/peitho-slides-as-code-review-loop-for-coding-agents/), the market research came before the first line of code.

Then come hours of back and forth, sometimes several days. The agent does the legwork: sources, data, tests, the first draft, the French and Italian versions. What stays mine is the idea, the choices, what I share and what I keep out of the blog, and the last word on each sentence.

That last word is where it got complicated.

## 2. The first loop: a pull request

At the beginning, the review went through a pull request. The agent opened one with the three languages, I read the diff, left a few comments, and wrote "go ahead". A new commit, another read, and so on.

It works, and for a big change it's still the right tool: a section to rewrite, a structure to rethink, a post to split in two. But for most of the review, it was too heavy:

- **I wasn't always ready to push.** A draft still moves a lot. Opening a pull request for something I'm going to rewrite tomorrow is ceremony.
- **For one word, I had to describe where it was.** "In the second paragraph after the table, the word 'probably'". The agent usually found it. Sometimes it changed the sentence next to it too, or rewrote more than I'd asked.
- **Sometimes I just wanted to write it myself.** A paragraph that doesn't sound like me, a joke that doesn't land: faster to type than to explain. But if I fixed the French by hand, the English and the Italian now said something else.
- **Every comment was a round trip.** Five remarks meant five little conversations, or one long message where I described five places in words.

None of this is dramatic. It's friction, and friction on the last step means you stop doing the last step properly.

## 3. The same wall as my slides

I'd already hit this wall with presentations. That's the whole story of [Peitho](https://blog.mornati.net/peitho-slides-as-code-review-loop-for-coding-agents/): once an agent makes writing fast, the slow part is everything that comes after, and above all **the small, precise change**. Pointing at an element instead of describing it. Fixing a word without regenerating the slide.

Peitho answers it for decks reviewed by several people: a server, accounts, versions, an MCP server for the agent. For my blog, the situation is much simpler. I'm the only reviewer, on my laptop, and the posts are Markdown files in a Git repository. The answer can be a page on localhost.

## 4. The review desk

```sh
make review
```

opens `http://127.0.0.1:8791`, a page I call the **review desk**. The post shows as a sheet of paper, rendered from its Markdown, with a margin on the right. From there, two gestures cover almost everything.

**Correct it in place.** Double-click a paragraph (or press `E`) and its Markdown opens in an editor. I change what I want and save: the text goes **straight into the file**. Below the editor, an optional field says why, for Claude: "past tense", "too formal", "the reader should smile here".

![Correcting a paragraph in place: the Markdown of the block, and an optional note for Claude](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093621/blog/blog/review-desk-writing-workflow/edit-in-place.jpg.jpg)

**Leave a note.** Hover a paragraph and press the note (or `N`), or select a few words and note on those, or use the top of the margin for a note on the whole post. Notes stick in the margin, next to their paragraph, like sticky notes on paper. The words they are about stay highlighted in the text.

![Two notes in the margin of a post, each pinned to the words it is about](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093622/blog/blog/review-desk-writing-workflow/margin-notes.jpg.jpg)

I review in one language, the one I'm reading. Often French, sometimes English. The others follow, as we'll see.

The rest is comfort: `⌘K` lists the posts (filters for languages, drafts, posts with notes), the page follows the system's light or dark mode, and corrections show as handwritten diffs in their margin card.

## 5. "Hand it to Claude"

When I'm done, the yellow button at the top says **Hand it to Claude**. It doesn't send anything: it copies one command.

![The Hand it to Claude panel: one command to paste in Claude Code](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093622/blog/blog/review-desk-writing-workflow/hand-it-to-claude.jpg.jpg)

```
/blog-review content/en/posts/<folder>/index.md
```

I paste it in Claude Code. `/blog-review` is a skill in the repository, about fifty lines of instructions, and it does one pass:

1. it reads every open item through a small command line (`review.py feedback`), each with its paragraph and the exact words selected;
2. it reads **the whole post and its translations** before changing anything, because a note often touches more than its paragraph: a renamed term, a claim repeated in the summary or the description;
3. it **applies everything**. A note: it does what the note asks. A correction: my text is already in the file, so it leaves it alone, fixes an obvious typo at most, and makes the text around it flow;
4. it **carries every change into the other two languages**, with the same meaning, not word for word;
5. it **answers each item**: `resolve` with one line saying what it did, or `ask` with a question when a note is unclear, contradictory, or when it disagrees. It does not guess.

The page reads the files every two seconds, so I watch the answers arrive without reloading. Done notes come back stamped, with Claude's line under them. Questions come back in pink, with a box to answer: my answer reopens the note for the next pass.

![After the pass: a correction carried into the translations, and a question waiting for me](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093619/blog/blog/review-desk-writing-workflow/after-the-pass.jpg.jpg)

And to see what really changed, **Changes** (or `C`) shows a word diff of the whole post since the round started. That's the part that gives me confidence: if the agent touched something nobody asked for, it shows.

![The Changes view: a word diff of everything that moved since the start of the round](https://res.cloudinary.com/blog-mornati-net/image/upload/v1797093620/blog/blog/review-desk-writing-workflow/changes.jpg.jpg)

### A real round

Here is a real one, on [the post about a PC doing too much](https://blog.mornati.net/a-pc-doing-too-much-the-same-alert-analysed-three-times-by-an-ai/). I reviewed the French version on 12 December, from 16:39 to 16:56: four notes, in French, in about a quarter of an hour.

- **Two notes were about words.** The draft said "pair-à-pair". My note: wouldn't we say "peer-to-peer" in French too, is that the common word? Claude agreed, wrote "peer-to-peer (P2P)" the first time and "P2P" after, and did the same in a quote further down.
- **One note was a hypothesis, and it was wrong.** The draft said the AI couldn't see the PC's domain names and that I didn't know why yet, maybe because the PC is on powerline Ethernet. My note said I thought that was it: the Raspberry Pi that watches the traffic sees the Wi-Fi, the powerline adapter is plugged into the ISP box, so I'd have to move a cable. Check the old post about the setup, and the network. Claude checked, and answered: it isn't the cabling, the traffic of the PC goes through the mirror like everyone else's. The service that collects the names leaves out, on purpose, the devices on a list **I** set up at the end of November. The section was rewritten around that. It became the best part of the post, and its description: [the "gap" it found was my own rule](https://blog.mornati.net/a-pc-doing-too-much-the-same-alert-analysed-three-times-by-an-ai/#the-gap-it-found-was-my-own-rule). Claude also chose not to quote that list or its numbers, and said so in its answer.
- **One note was "go and check".** The draft gave "about 8 US cents" per analysis. My note: you can check this on the Claude Platform console, I opened it for you in Chrome. The answer: the console only gives totals per day and per model, so there is no cost per analysis to read there; the public prices confirm the order of magnitude. The text now says "about 8 to 9 cents" and explains that it's a calculation, not a line on an invoice.

The four notes were in French. The same pass changed the three languages, in one commit.

What struck me, rereading that round: **half of the notes weren't about wording.** They were research requests, pinned to the exact sentence they were about. That's what my notes looked like at the very start of the post, "check this", "find data", and the review desk lets me keep asking that until the last minute, without describing where.

The screenshots in this post replay that round on the English version, with my notes translated, plus a correction and a note added for the demo.

### The video

As for [Peitho](https://blog.mornati.net/peitho-slides-as-code-review-loop-for-coding-agents/) and [Ichnos](https://blog.mornati.net/ichnos-code-got-cheap-ci-did-not/), the video isn't a video file: every frame is drawn in JavaScript on a canvas, over a synthetic voice ([how it's made](https://blog.mornati.net/canvas-videos-with-voice-over-in-javascript/)). It plays the whole loop: notes, a correction, the hand-over, the pass, the stamps and the question.

<div style="container-type:inline-size;margin:1.5rem 0">
<iframe src="https://blog.mornati.net/videos/review-desk/?embed=1&lang=en" title="The review desk, explained" loading="lazy" allow="fullscreen; autoplay" allowfullscreen style="display:block;width:100%;height:calc(56.25cqw + 40px);border:0;border-radius:8px;background:#f6f9fc"></iframe>
</div>

*Press Play (sound on). Switch the language in the control bar or turn on the subtitles. [Open it full page](https://blog.mornati.net/videos/review-desk/?lang=en) to get the chapter list.*

## 6. How it's built

The review desk was written with Claude Code, of course, in one pull request in early December. It's about 1,500 lines in [the blog's repository](https://github.com/mmornati/mornati-blog/tree/main/scripts/review), and small on purpose:

- **Python, standard library only.** `review.py` is both the server and the command line, `reviewlib.py` holds the logic, and the whole interface is one HTML file. Nothing to install.
- **Local only.** The server listens on `127.0.0.1`, refuses any other host name, and refuses write requests coming from another site. A page open somewhere else in my browser can't write into my posts.
- **A post is a list of blocks**: front matter, paragraphs, headings, lists, code, shortcodes. A note is anchored to **the text of its block**, not to a line number, so it follows the paragraph when the text above it moves.
- **Review data lives outside the content**, in `.review/<lang>/<post>.json`, ignored by Git. Hugo never sees it, and it never ends up in a commit.
- **A correction goes into the file at once**, and stays open until the agent has carried it into the translations.
- **Each round has a baseline**: the text when the round started. That's what the word diff compares to. **New round** takes the current text as the new baseline and clears the done notes.
- **The agent only uses the command line**: `pending`, `feedback`, `resolve`, `ask`. It never edits the review files by hand, and the page picks up its answers from them.

## 7. Limits

- **Alone, and local.** No accounts, no colleagues, no shared link. For that, there is Peitho, and its server.
- **Anchors are text.** When Claude rewrites a whole paragraph, its notes lose their place and move to the top of the margin, marked "its paragraph was rewritten since". For a done note it doesn't matter. For an open one, I have to find it again.
- **A correction goes straight into the file.** That's the point, and it means "undo" is Git.
- **It's not a preview of the site.** The page renders Markdown, not my Hugo theme: shortcodes show as code, the front matter shows as it's written. Good enough to read and correct, not to judge the layout.
- **Some rough edges.** When one paragraph becomes three, the Changes view shows the diff and then the new paragraphs again. Selecting words at the very edge of a word sometimes takes a letter or two too many.
- **It still needs a reader.** The stamps say what Claude did, the diff shows it. I still read it.

## Who writes?

The honest answer: the first draft of most sentences on this blog is written by an AI, from my notes and with my sources. What the review desk changed is the cost of the last step. Writing a sentence myself is now cheaper than explaining what I want, so I do it more often. A doubt about a number becomes a note on that number, instead of a message I'll write later. And the other two languages follow, which they never did when I fixed things by hand.

It's a small tool. It's also, I think, the right shape for working with an agent on anything you care about: **you point, it does the work, it tells you what it did, and you can see it.**

## How this post was made

This post started from a few lines of my notes in a Claude Code session. Claude Code read the review desk's code and history, looked for a free date in the publishing calendar, replayed a real review round on a copy of the PC post for the screenshots and the video, and wrote the first draft in the three languages. Then the post went through the review desk, like the others.
