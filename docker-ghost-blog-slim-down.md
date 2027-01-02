---
title: "Docker Ghost Blog slim down"
url: https://blog.mornati.net/docker-ghost-blog-slim-down/
author: Marco Mornati
date: 2017-09-14
language: en
description: "Reducing a 1GB Ghost blog Docker image to a fraction of its size using Alpine base images and multi-stage builds."
tags: ["docker","ghost","alpine","multi-stage","optimization"]
translations:
  it: https://blog.mornati.net/it/ghost-su-docker-immagine-a-dieta.md
  fr: https://blog.mornati.net/fr/blog-ghost-docker-image-au-regime.md
---

# Docker Ghost Blog slim down

A big image isn't ideal if it contains build and development tools.

I spent the last two days working on the [Docker image used for this blog](https://github.com/mmornati/docker-ghostblog) following this basic idea:

> The image used during the development is maybe not the best one for the production environment.

In the end one thing was clear: I didn't need a **1GB** image just to run the Ghost Blog.

![Image mmornati/docker-ghostblog v1.8.5: 1.11 GB](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859983/blog/blog/docker-ghost-blog-slim-down/00-oaid9fkubxvnis2qagw5.png.png)

The image contained a lot of useless stuff and a lot of intermediate layers.

![docker history of the image: about thirty layers, among them 323 MB and 123 MB of apt packages and 289 MB for the Ghost installation](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859984/blog/blog/docker-ghost-blog-slim-down/01-uzw5w5kftxcuywn2vdgg.png.png)

## Step 1: change the base image

Before, I was using the [Node 6](https://github.com/nodejs/docker-node/blob/17c50cb300581280805a4183524fbf57840f3a7e/6.11/Dockerfile) which is great for development of a Node.js application, but it contains a lot of stuff that is not necessary in production.

Now I decided to use the [alpine](https://github.com/nodejs/docker-node/blob/17c50cb300581280805a4183524fbf57840f3a7e/6.11/alpine/Dockerfile) version of Node.

What is the difference? **265 MB** vs **19 MB**!

![Size of the Node images on Docker Hub: 265 MB for 6.11.2, 87 MB for slim, 19 MB for alpine](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859984/blog/blog/docker-ghost-blog-slim-down/02-qe9i7koa9fagrdnwzgtb.png.png)

## Step 2: multi-stage build

Since version 17.05, Docker has [multi-stage builds](https://docs.docker.com/build/building/multi-stage/): in the same Dockerfile you can use multiple **FROM** statements. Each can use a specific image and starts a new build stage.

You can then copy artifacts from one stage to another. For example:

* **Stage 1**: build the front application from its sources
* **Stage 2**: build the Java back application from its sources
* **Stage 3**: create the final image with the binaries of stages 1 and 2

This way, stage 1 has the packages required to build and check the front application, stage 2 has the Java tools and libraries... but the final image, the one you deploy in production, has none of these build tools.

You can check the result of this big refactor by looking at this [Dockerfile](https://github.com/mmornati/docker-ghostblog/blob/master/Dockerfile).

The installation of Ghost, using the GhostCLI, doesn't work correctly in the node alpine image. For this build stage I used the standard node image, **but it is not the one used in the final container**.

## Step 3: separate the migration

I also decided to separate the Ghost database migration script and the Ghost Blog.
So far I have used the migration script only twice, but it takes a lot of space in the blog image.

There is now a new [Docker image](https://github.com/mmornati/docker-ghostdbmigrate) to use when a database migration is required:

```bash
docker run -it --rm --name blogmigrate -e NODE_ENV=production -e DB_CURRENT_VERSION=1.0.2 -v /Users/mmornati/ghost-blog-test:/ghost-override mmornati/docker-ghostdbmigrate:v1.8.6
```

Use the same version as the Ghost blog you want to run!

## Result

![docker images: v1.8.6 weighs 267 MB, v1.8.5 weighed 1.11 GB](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859985/blog/blog/docker-ghost-blog-slim-down/03-qbqcwuq7fw7uqhz3xulf.png.png)

Impressive, isn't it? :)
