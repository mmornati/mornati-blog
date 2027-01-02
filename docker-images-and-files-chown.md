---
title: "Docker images and files chown"
url: https://blog.mornati.net/docker-images-and-files-chown/
author: Marco Mornati
date: 2017-11-05
language: en
description: "How the chown command affects Docker image size, and how to avoid wasting disk space by understanding image layers and copy-on-write."
tags: ["docker","chown","images","optimization","devops"]
translations:
  it: https://blog.mornati.net/it/immagini-docker-e-chown-dei-file.md
  fr: https://blog.mornati.net/fr/images-docker-et-chown-des-fichiers.md
---

# Docker images and files chown

## Overview

I had never thought much about the impact the **chown** command (which changes the owner of a file) can have on the final Docker image. I now think chown should be avoided as much as possible, because it produces bigger images than necessary.

Let's review together how Docker works, to understand what I just said.

## Docker Image Layers

As you surely know, any Docker image consists of a stack of layers:

![Diagram of a container based on ubuntu:15.04: four read-only image layers, with a thin read/write container layer on top](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859987/blog/blog/docker-images-and-files-chown/01-0_7afKkmuMtuOGywTq.jpg.jpg)

In the official Docker documentation, you can find:

> *A Docker image is built up from a series of layers. Each layer represents an instruction in the image's Dockerfile. Each layer except the very last one is read-only. […] Each layer is only a set of differences from the layer before it.*

For any instruction contained in your Dockerfile (and in all the `FROM` images) you get an additional layer. You can check it with the **history** command:

```bash
docker history mmornati/docker-ghostblog:1.16.0
```

```text
CREATED BY                                       SIZE
/bin/sh -c #(nop) CMD ["/bin/sh" "/ghost/...     0B
/bin/sh -c #(nop) VOLUME [/ghost-override]       0B
/bin/sh -c #(nop) HEALTHCHECK &{["CMD-SHE...     0B
/bin/sh -c #(nop) EXPOSE 2368                    0B
/bin/sh -c #(nop) ENV NODE_ENV=production        0B
/bin/sh -c #(nop) WORKDIR /ghost                 0B
/bin/sh -c #(nop) ENV HOME=/ghost                0B
/bin/sh -c #(nop) USER ghost                     0B
/bin/sh -c chown -R ghost:ghost /ghost && ...    108MB
/bin/sh -c #(nop) COPY dir:ec27a30893731c0...    108MB
/bin/sh -c addgroup -S -g 1276 ghost && ...      5.13kB
/bin/sh -c #(nop) LABEL maintainer=Marco ...     0B
/bin/sh -c #(nop) CMD ["node"]                   0B
/bin/sh -c apk add --no-cache --virtual .b...    3.91MB
/bin/sh -c #(nop) ENV YARN_VERSION=0.27.5        0B
/bin/sh -c addgroup -g 1000 node && ad...        45.6MB
/bin/sh -c #(nop) ENV NODE_VERSION=6.11.3        0B
/bin/sh -c #(nop) ENV NPM_CONFIG_LOGLEVEL...     0B
/bin/sh -c #(nop) CMD ["/bin/sh"]                0B
/bin/sh -c #(nop) ADD file:89e72bfc19e8162...    4.81MB
```

In the output, you can see the list of commands and the disk space taken by each one. Read it from the bottom up: the last line is the first layer.

## Copy-on-Write

To manage the files across these layers, Docker uses the copy-on-write strategy:

> *Copy-on-write is a strategy of sharing and copying files for maximum efficiency. If a file or directory exists in a lower layer within the image, and another layer (including the writable layer) needs read access to it, it just uses the existing file. The first time another layer needs to modify the file (when building the image or running the container), the file is copied into that layer and modified. This minimizes I/O and the size of each of the subsequent layers.*

Simply put, when you change a file that comes from another layer, Docker copies it into the layer where you are modifying it. In your final image the file is there twice, and takes twice the disk space (once per layer).

**What if you need to delete a file present in another layer?** Following what we just saw, the file is "hidden" in the final layer because you deleted it, but the disk space is still taken, because the file is still present in the previous layer! So, to save space, removing it is useless.

This is why, for example, the **clean all** in the following commands is useless if your goal is to save disk space:

```dockerfile
RUN yum -y install php
RUN yum clean all
```

This one, instead, produces a single layer, with the PHP package installed and the yum cache correctly cleaned:

```dockerfile
RUN yum -y install php && yum clean all
```

## The Chown Problem

What about chown? It follows the same rules: for Docker, changing the owner of a file means copying that file into the new layer and changing its owner there. Every time you do it, you take up more disk space than you need. The history above contains an example, from the image I was using for this blog:

```text
/bin/sh -c chown -R ghost:ghost /ghost && ...    108MB
/bin/sh -c #(nop) COPY dir:ec27a30893731c0...    108MB
```

Reading from the bottom up, the first line copies a folder into the image (one layer) and the second one changes the owner of its files (another layer). Result: 108 MB for the copy **+** 108 MB for the chown. **I was wasting 108 MB of space because of the chown!**

## The Fix

To save disk space, we always have to think about **how to reduce the number of layers**. For the chown problem specifically, recent versions of Docker let you set the owner of the files as a parameter of the `COPY` command (`--chown=<user>`):

```dockerfile
COPY --from=plugin-builder --chown=node \
    /builder/cloudinary-store \
    $GHOST_INSTALL/current/core/server/adapters/storage/cloudinary-store
```

The copy and the change of owner happen in the same command, and so in a single layer.

Here is the result after refactoring the image of this blog (about 270 MB - 108 MB):

![Output of docker images: docker-ghostblog 1.16.2 takes 164MB, version 1.16.0 took 270MB](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786859989/blog/blog/docker-images-and-files-chown/03-0_pPmGpr6TAHkvELrU.png.png)

When you build images for production, think about the disk space, and keep in mind that your goal is to reduce the number of layers.
