---
title: "From a Barely Readable Floor Plan to a House I Can Walk Through in 3D"
categories:
- ai-coding-agents
- programming
tags:
- ai
- claude-code
- threejs
- webgl
- 3d
- javascript
- floor-plan
- photogrammetry
- home
date: '2027-01-14T09:00:00+01:00'
draft: false
slug: old-floor-plan-to-3d-house-with-claude
translationKey: old-floor-plan-to-3d-house
cover: cover.jpg
showHero: true
keyfigure: '1 old scan, 20 minutes to the first walkable version'
description: "I had one bad scan of my house's floor plan and a pile of ordinary photos. I gave them to Claude Opus 5.6 to test its 3D skills: 20 minutes later I had clean plans and a house to walk through in the browser. How it was done, which scripts it wrote for itself, a drone photo compared with the 3D from the same position, what other tools do, and what is still wrong."
summary: "My house was built in 1972, renovated around 2007, and its only plan is a scan with holes in it. I gave it to Claude Opus 5.6 with my photos, to see how far it could go in 3D. It redrew the plans, built a 3D visit that works offline in a browser, and wrote its own tools on the way, from the light calculation to a check that no bed blocks a door. With a real drone photo next to the 3D view, the other tools I found, and the mistakes I left in."
mastodon: |-
  The only plan of my house is a bad scan with holes in it. I gave it to Claude Opus 5.6 with ordinary photos: twenty minutes later I had clean plans and a 3D house to walk through in the browser. A drone photo next to the 3D view shows what is right. I also list what is still wrong, because I live there and I see every mistake.

  #ThreeJS #3DModeling #ClaudeCode #AI
---

My house was built in 1972. The previous owner renovated it around 2007 or 2008, and left us the only plan we have: a scanned A4 sheet with colours full of holes, dimensions too small to read, and a few figures added by pen. The cellar is counted in the total surface, but nobody drew it.

I also have what everybody has: photos. The ones from the visit before we bought it, the move, the work on the façade, some drone shots, the cellar.

A few days after [Claude Opus 5.6](https://www.anthropic.com/news/claude-opus-5-6) came out, I wanted to test it in 3D on something real. In [Hermetic](/hermetic-3d-escape-rooms-in-a-browser-tab/) it invented the rooms, so nobody could say they were wrong. My house is different: I live in it, and I see every mistake.

So I asked for two things: real plans I could use again, and "if possible" a 3D map to visit, inside and outside.

## Same drone, same position

I start with the result. On top, a photo taken with my drone. Below, the 3D house, seen from the same point:

![Top: a drone photo of the house. Bottom: the 3D model seen from the same position, with the same roof, driveway and path](/images/old-floor-plan-to-3d-house/drone-photo-vs-3d.jpg)

*I blurred a person and the number plates. Nothing was moved in either image.*

The camera of the second image is not placed by eye. During the work, Claude computed where the drone was, from the corners of the roof visible in the photo: about 33 metres up, on the street side. I reused that position for this comparison.

The roof, the entrance, the path, the parking and the workshop on the right are where they should be. One precaution when you read this image: the garden was placed *using* this photo and a second one, so it is normal that it matches. The house comes from the plan.

You can also play the game of the differences. The roof windows are slightly off. The hedges are thinner than mine. And the weeping tree behind the house is bald, although it has its leaves when you walk next to it.

## What went in, what came out

**In**: the scan, one message, and access to my photo library. I have my own search tool in front of my Proton photos, [proton-faces](/proton-faces-search-proton-photos/), and Claude found the right albums there by itself, in read-only mode. It worked mostly on 512-pixel thumbnails.

**Out**, twenty minutes after my message:

- a PDF of six A3 pages: the levels, the façades, a section, and a list of 14 things to measure;
- DXF files, for drawing software;
- one HTML file that opens in a browser, offline, where you walk from the garden to the cellar and up to the first floor.

Here is the same corner of the house, before and after:

![Left: the old scan with missing colours and handwritten figures. Right: the redrawn plan with clean walls, doors and dimensions](/images/old-floor-plan-to-3d-house/old-plan-new-plan.jpg)

The detail I like most is in the colours of the dimensions. **Black**: read on the original plan. **Blue**: measured on the scan, plus or minus 5 cm. **Orange**: estimated from photos, to be checked. A plan that says where its numbers come from is much more useful than a plan that looks sure of itself.

It also compared the surfaces it drew with the ones written on the scan. Most of the ground floor falls within 2%. A few rooms do not: the entrance is 10% off, an upstairs toilet 27%. There, the drawing and the figures of the original simply do not agree.

## How do you get 3D from flat pictures?

There is no magic step where photos turn into a house. Each source does one job:

- **the plan** gives the walls and the scale;
- **the photos** give what a plan never says: materials, furniture, the slope of the roof, the look of the cellar;
- **I** give the rest, because I know the house.

Everything then goes into one small file, in metres. A wall is a rectangle, with its openings:

```js
// a door, from 13.10 m to 13.90 m along the wall, 2.04 m high
w([12.80,6.36,16.42,6.46], [['porte',13.10,13.90,0,2.04]]),
```

This file is 113 lines long, and it is the real product. The plans, the DXF files and the 3D are all generated from it:

```mermaid
flowchart LR
  S[Old scan] --> M["modele.mjs<br/>the house, in metres"]
  P[Photos] --> M
  U[My corrections] --> M
  M --> A[PDF and DXF plans]
  M --> B[3D visit in the browser]
  M --> C[GLB for 3D software]
```

So when I correct a door, I correct it everywhere.

## "Can you make it much more realistic?"

The first 3D version was right, but it looked like a game from the nineties. I wrote exactly one sentence: great, but could everything be much more realistic and defined? Twenty-six minutes later:

![The living room in the first version, with flat colours and a block for a sofa, then in the final version with real light, brick wall, curtains and plants](/images/old-floor-plan-to-3d-house/living-room-first-version-vs-final.jpg)

It went back to the photos first, room by room. The white brick wall, the oak floor set into the grey tiles and the blue wall near the narrow window are really mine. The sofas and plants are inspired by the photos, they are not copies.

![Six views of the 3D visit: kitchen, dining room, cellar, terrace, an upstairs bedroom and the entrance](/images/old-floor-plan-to-3d-house/rooms.jpg)

There is no photo in the file and no downloaded 3D model. Wood, tiles, bricks, leaves and furniture are all made by code.

## The tools it built for itself

This is the part that surprised me most. I did not install 3D software, and neither did Claude. It looked for Blender on my Mac, did not find it, and went on without. When it needed a tool, it wrote it:

| It needed to... | So it wrote... |
| --- | --- |
| Draw the plans | a generator for the pages and the DXF files |
| Get realistic light | a small ray tracer, which follows light as it bounces between more than a million triangles |
| Know where a photo was taken from | a script that finds the camera position from known points |
| Look at its own work | a script that opens Chrome, visits the rooms and takes screenshots |
| Check that you can visit everything | a robot that walks from the garden to each of the 24 places |

The light is computed once, in about 25 seconds, then stored in the page. That is why the visit runs at 60 frames per second on my Mac.

It was not a straight line. The first light calculation took so long that it was stopped, and a later one gave broken images. The cause was a handful of surfaces with an invalid direction: a few "not a number" values that contaminated everything they touched. Once fixed, the same calculation went from 52 seconds to 6. Without looking at its own screenshots, it would have delivered that.

### Measuring with a photo

The most useful script is the one for the camera. Take a photo where you recognise a few points that are also on the plan: the corner of a wall, a door frame. There is only one position from which these points fall in the right place in the picture. Find it, and the photo becomes a measuring tape.

It was used three times:

- **The workshop.** I said it was in the wrong place, and lower than the parking. Two drone photos were enough to move it to the right spot.
- **The pillar.** The scan shows a big block between the living room and the dining room. I said it was a pillar, "40 by 40 I would say". Two photos gave between 36 and 46 cm.
- **The kitchen door.** I only said the sliding door was much wider and in the middle. Two photos gave 1.90 m, within about 10 cm. The first version had 1 m.

## The corrections, or why you still need a human

After the first version, I left comments directly on the PDF, as I would for a colleague: "this one opens inwards, hinges on the left". Eight comments, plus some messages in the chat. Most of them were about doors. A plan with holes does not say which way a door opens, so Claude had chosen, and often wrongly.

Two are worth telling.

**The mirrored façades.** Two of the four façades were drawn reversed, left and right. The 3D was correct, which confused me: I asked if it was on purpose. It was not. The plan has south at the top, and that is a perfect trap.

**The bed in front of the bathroom.** In the 3D, my bed was blocking a door:

![Left: the bed and its bedside table block the bathroom door. Right: the bed has moved and the door is free](/images/old-floor-plan-to-3d-house/bed-in-front-of-the-door.jpg)

No test could see it, because no test looked for it. Claude moved the bed according to my photos, then wrote a new check: no furniture in front of any opening in the whole house. **One remark from me became a rule for all the rooms.** For me this is the right way to work with an agent.

## So, no more need for software?

I looked at what others do. The idea is not new, and it is moving fast.

**The classic tools** are still there. [Sweet Home 3D](https://www.sweethome3d.com/) is free and open source, and you draw your home yourself. [openPlan3D](https://github.com/laanlabs/openPlan3D) does it in the browser, also open source, and accepts the scans of a recent iPhone. [Polycam](https://poly.cam/blog/2d-to-3d-home-layouts-a-beginner-s-guide) can start from a photo of a plan or from a scan with the phone, and announces a precision of about half an inch for the scan. For exact dimensions, that is where I would go.

**The same thing with Claude** already has its tutorials, like [the one from fal.ai](https://fal.ai/learn/tools/floor-plan-to-3d-home-with-claude), which goes from a plan to one HTML page. MeltFlex, who sell a competing service, [tested it with several models](https://www.meltflexai.com/blog/claude-house-design), Opus 5.6 included. The rooms are in the right place. But a plan says nothing about the outside, so Claude invented a cladding, a roof and a chimney. This is exactly what my photos changed.

**The research** is more careful. [Blueprint-Bench](https://arxiv.org/abs/2509.25229) asked models to draw the plan of an apartment from about twenty photos, and nothing else. In September 2025, most did no better than chance. The models have changed since, but I keep the lesson: photos alone are not enough, and even a bad plan is worth a lot. [Pano2BIM](https://arxiv.org/abs/2611.00097) combines a plan and a 360° photo, as I did with ordinary ones, and presents its results as preliminary.

My answer, then: **for a one-off need like mine, I no longer look for the software first**. I described what I wanted, and the tools were written for my case. But I would not say it replaces the others:

- with Sweet Home 3D, I would move the sofa myself, with the mouse. Here I have to ask;
- a phone scan measures. Claude deduces;
- and neither replaces an architect. I will not order a kitchen from this plan before measuring the wall.

## What is still wrong

I could go on correcting, and I know how: one sentence and one photo each time. For a test, I stopped here. On the list:

- **the cellar** is a hypothesis. No plan shows it, and its walls were deduced from photos;
- **the heights** and the slope of the roof are estimated;
- **the workshop** is closed: no photo of the inside, so nothing was invented;
- **the garden** is an approximation, with one bald tree when you look from the sky;
- **on a phone**, it was only simulated on the Mac.

The 14 measurements of the last page are still waiting for me and my tape measure.

One more thing, about privacy. The visit file works offline and contains no photo. But to build it, the model had to look at pictures of my home, and that is a choice to make knowingly. I worry less about the images in this post: the house was for sale when we visited it, in spring 2020, so it already had its listing online. I asked Claude to look for it. It found neither the listing nor its photos, but it did find the sale: the address, the date, the surface and the price are public, as for most sales in France.

The visit file stays with me. A listing shows a few rooms; a complete visit, with every door, does not need to be online.

## What I take from it

From my first message to the last correction, 1 hour and 40 minutes went by on 24 December. The final code is about 155 KB, and I did not write a line of it.

The 3D is impressive, but I will remember something else. The old plan was bad, the photos were small and none had been taken for this. Put together, with somebody who knows the house to say "no, not there", they were enough.

If you have an old plan in a drawer, try it. Give the photos too, ask what is measured and what is guessed, and tell me in the comments which door opened the wrong way.
