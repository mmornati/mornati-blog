---
title: "OnePlus 2 - Double SIM and \"Ask every time\" bug - Workaround"
url: https://blog.mornati.net/oneplus-2-double-sim-and-ask-every-time-bug-workaround/
author: Marco Mornati
date: 2015-11-21
language: en
description: "Workaround for the \"Ask Every Time\" dual SIM bug on OnePlus 2 with OxygenOS 2.1.2, using True Phone Dialer to bypass system dialer limitations."
tags: ["oneplus-2","oxygenos","dual-sim","bug","workaround","android"]
---

# OnePlus 2 - Double SIM and "Ask every time" bug - Workaround

One week ago, November 13th, OnePlus started updating the OnePlus 2 phones with the latest OxygenOS update: 2.1.2.
You can find details about it directly on the OnePlus forum:

https://forums.oneplus.net/threads/oxygenos-2-1-2-update-will-roll-out-to-oneplus-2-today.405301/

The good thing, at least for me, is the CameraApp performance improvements; The really bad thing is the DualSim "Ask Every Time" problem. Changes in dual sim settings aren't persisted at all, which means, every time you have to specify the SIM card you want to use for your call.

## Dialer Workaround
To fix this problem when you are making phone calls from the phone, you can install a different dialer and use internal settings for the dual sim, ignoring the system one.
You can for example use "[True Phone Dialer](https://play.google.com/store/apps/details?id=com.hb.dialer.free)" which adds some interesting features for the dual Sim usage.

![True Phone Dialer](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860091/blog/blog/oneplus-2-double-sim-and-ask-every-time-bug-workaround/00-unnamed_erox2b.png.png)

* SIM card selection by Contact or Contact Group
* Last used SIM for a contact (for example on a missing call you can automatically recall your contact with the SIM received the call)
* Dual SIM filter you can apply, for example, when you are linked to a bluetooth device

In the end, it's an interesting application to use even without the native settings problem

This Workaround is **NOT** working for a (my) bluetooth car System (Renault/TomTom). If you make a call directly selecting a number from the InCar "dialer", you bypass the "True Phone Dialer" and the SIM configuration is read into the global settings.
So it's a workaround that doesn't work in any situation.

I'll explain later how you can **automatically** switch the phone settings when you enter in your car. :D

Hopefully a new update will come out soon to fix and allow us to continue working correctly with the dual sim functionality.
