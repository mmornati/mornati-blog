---
title: "13 GB in 17 days: what my XPENG uploads, and XPENG's answer"
categories:
- smart-home
tags:
- xpeng
- electric-car
- privacy
- gdpr
- data-act
- networking
- monitoring
date: '2027-02-19T09:00:00+01:00'
draft: false
slug: 13-gb-in-17-days-what-my-xpeng-uploads
translationKey: xpeng-app-uploads
cover: cover.jpg
showHero: true
keyfigure: '13.4 GB sent in 17 days'
description: "My network monitoring saw my iPhone send 13.4 GB to an XPENG storage in 17 days. I wrote to the manufacturer, with my measurements and six questions. They answered every one. What these uploads contain, the setting that turns them off, what stays vague, and how to ask your own manufacturer."
summary: "A network alert, a phone sending up to 3.7 GB in a day, and a question to XPENG. The answer: road data to improve driver assistance, which may include images from the exterior cameras, and a setting in the car that I had turned on and forgotten. A support team that really answers, and a short guide to writing to yours."
mastodon: |-
  My network monitoring saw my iPhone send 13.4 GB to an XPENG storage in 17 days. I wrote to them with my measurements and six questions, and they answered every one. It is road data for driver assistance, it may include images from the exterior cameras, and I had turned the setting on myself and forgotten it.

  #XPENG #Privacy #GDPR #EV
---

This week I explained [how I get my XPENG's data](/getting-your-xpeng-data-three-ways/), then [what it teaches me](/a-teslamate-for-my-xpeng/). That leaves the other direction: what the car itself sends.

I had promised this follow-up. In early December, in [the post about my alerts](/paeon-ten-days-on-call-what-real-alerts-taught-me/), an unknown device was sending about 1 GB in one go to a storage whose name suggested XPENG. The unknown device was my iPhone. And to the question "what is in it?", I answered: I don't know yet.

Now I do. I asked, and XPENG answered.

## What I could see

At home, [a Raspberry Pi receives a copy of the house's traffic](/who-is-really-using-my-fibre-mirroring-home-traffic-to-a-raspberry-pi/). It does not read the content, which is encrypted. It sees who talks to whom, when, and how much.

In November, it looked like this: when my phone got back on the home Wi-Fi after a drive, it would sometimes send large files, 30 to 360 MB each, to an Alibaba Cloud storage in Frankfurt. At the same moment, it was contacting XPENG's servers.

![The ten upload days, from the smallest to the largest: from 41 MB to 3.7 GB, 13.4 GB in total](/images/xpeng-app-uploads/uploads-en.png)

*The days are sorted by size, not by date: the real curve would tell you when I take the car.*

**13.4 GB in 17 days.** That is not telemetry. Speed and battery level fit in a few megabytes. At this size, you think of video.

## The question

I could have written a worried article. I wrote an email.

It contained my measurements, what I knew and what I did not. I had read their privacy notice and their Data Act page, without finding what I was seeing. I added that I was not against the idea: if this data helps to improve the car, why not. Then six questions:

1.  Which data, and what for?
2.  Does it come from the phone, or from the car?
3.  Are there images from the cameras?
4.  On what basis, and where can I review my choice?
5.  Kept for how long, where, and who can access it?
6.  Which setting controls it?

I also asked for a copy of my data. The acknowledgement came two days later, with a thank you for the research. The full answer followed in December.

## The answer

Six answers, in order, with no empty phrases. In short:

*   **It is road data.** XPENG calls it *Road Segment Data*. It is used to train and improve XPILOT, the driver assistance.
*   **It comes from the car.** The phone only carries it.
*   **Yes, there may be images and videos**, taken by the exterior cameras.
*   **It is de-identified and encrypted in the car**, before it reaches the phone, and linked neither to the identification number nor to the account.
*   **It is a programme you join by choice**, with a switch on the car's screen.

{{< dav file="upload-flow" caption="The path of the data, according to XPENG's answer. Step 3 is what I see from home: the size, not the content." >}}

This also explains why I could see it: if the car goes through the phone, and the phone through my Wi-Fi, everything ends up on my fibre.

## The setting I had forgotten

The switch is called "Road Segment Data Sharing" and is on the car's screen, under **Settings → General → Privacy & Security**. Turned off, nothing more is sent by this function.

It was on, so it was my choice. I did not remember it: probably a screen accepted too quickly, on the day you discover a new car and mostly want to drive it. That one is on me. **I monitor every packet on my network, and I had not gone back over my own car's settings.**

If you have an XPENG, go and look. Not necessarily to turn it off: to know.

## What I keep in mind

These are XPENG's answers. I have no way to verify them: from home I see the size and the destination, never the content. Two points remain open.

*   **How long.** The data is deleted regularly, depending on training needs. There is no figure.
*   **Where.** It is mainly stored in Frankfurt. But it can also be processed outside Europe, including at the headquarters in China, with the contractual clauses provided for by the GDPR and access limited to the teams that train the models.

Nothing hidden: they wrote it themselves, because I asked. Everyone can decide whether that suits them.

And driver assistance does improve with real roads. I would rather be told, and be able to say yes or no.

## Well done to the support team

It should also be said when things go well. I sent a technical question, a long one, with server names and megabytes. Someone read it, passed it to the right teams, and answered me point by point. Not every support team does that.

The answer even contained two extra things: a copy of my account's data, in an encrypted file whose password came separately, and the link to the Data Act portal. That portal is what provides the export with one row per second, from which Monday's whole article started.

I had written to understand what was leaving my car. I came away with the means to get my data back.

## Writing to your manufacturer

This works for a car, but also for a camera, a watch or a robot vacuum.

*   **Find the right address.** The data protection one, in the privacy notice, rather than general support.
*   **Give facts.** Dates, volumes, a destination. And say what you do not know.
*   **Number your questions.** It is harder to skip one.
*   **Quote your rights, without threatening.** [Article 15 of the GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj) for a copy of your personal data, Article 4 of the [Data Act](https://eur-lex.europa.eu/eli/reg/2023/2854/oj) for the data the product generates. Under the GDPR, the answer is due within one month, which can be extended if the request is complex.
*   **Stay curious.** I asked to understand, not to be right. Just as well: half of the answer was in my own settings.

And if you do not have a Raspberry Pi watching your network, start simpler: go through your car's privacy settings. Five minutes, while parked.

*Written with the help of Claude Code, from my own measurements and my exchange with XPENG, which I summarise. I have no link with XPENG, apart from my G6.*
