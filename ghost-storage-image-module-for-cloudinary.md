---
title: "Ghost: storage image module for Cloudinary"
url: https://blog.mornati.net/ghost-storage-image-module-for-cloudinary/
author: Marco Mornati
date: 2016-08-31
language: en
description: "How to build and use a custom storage module for Ghost blog platform that uploads images to Cloudinary."
tags: ["ghost","cloudinary","storage","images","nodejs"]
---

# Ghost: storage image module for Cloudinary

## Overview

Since the version **0.6.x** of [Ghost](https://ghost.org/) blog platform it is possible to customize, adding a module, the management of post images.
By default all the images are uploaded into the server **content** folder, this means, for example, that you need (a lot of) space on your server and you have to backup the content folder to be sure to be able to restore everything.

With the **storage** feature, you can add a module to manage images on an external service, such as Cloudinary, Amazon S3, Google Drive, ...

![Config.js](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860005/blog/blog/ghost-storage-image-module-for-cloudinary/00-r6qyz86q3mhfmaw7qnmo.png.png)

The "problem" is that Ghost is going faster adding every day new features, improving the code and coming out with new versions. All this modules, maintained by non-Ghost developers, are often outdated and sometimes broken if your version of ghost is newer than the one used to create the module.

As I'm using Cloudinary since a couple of years now I added to my blog the Cloudinary storage module... and **updated it for the 0.10.x version of Ghost**. You can download this version from my [GitHub repo](https://github.com/mmornati/ghost-cloudinary-store). Original Author: *Seth Brasile* 

![Cloudinary](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860005/blog/blog/ghost-storage-image-module-for-cloudinary/01-raknhb3xn4od8aakm2fx.jpg.jpg)

## The Module

The module is really simple: all the images you upload to your blog will be sent to Cloudinary and the result url is stored into the article.

![CloudinaryUpload](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860006/blog/blog/ghost-storage-image-module-for-cloudinary/02-v5avpzrwvrnnmvndphod.png.png)

## Code

```javascript
var Promise = require('bluebird');
var cloudinary = require('cloudinary');
var util = require('util');

baseStore = require('../../../core/server/storage/base');

// TODO: Add support for private_cdn
// TODO: Add support for secure_distribution
// TODO: Add support for cname
// TODO: Add support for cdn_subdomain
// https://cloudinary.com/documentation/node_additional_topics#configuration_options

function CloudinaryStore(config) {
    baseStore.call(this);
    this.config = config || {};
    cloudinary.config(config);
}

util.inherits(CloudinaryStore, baseStore);

CloudinaryStore.prototype.save = function(image) {
  var secure = this.config.secure || false;

  return new Promise(function(resolve) {
    cloudinary.uploader.upload(image.path, function(result) {
      resolve(secure ? result.secure_url : result.url);
    });
  });
};

CloudinaryStore.prototype.delete = function(image) {

  return new Promise(function(resolve) {
    cloudinary.uploader.destroy('zombie', function(result) {
      resolve(result)
    });
  });
};

CloudinaryStore.prototype.exists = function(filename) {
  return new Promise(function(resolve) {
    if (cloudinary.image(filename, { })) {
        resolve(true);
    } else {
        resolve(false);
    }
  });

}

CloudinaryStore.prototype.serve = function() {
  return function (req, res, next) {
    next();
  };
};

module.exports = CloudinaryStore;
```

## Contributing

If you want to test it and if you find anything that isn't working or could be improved, send me a message and I'll work on it :)
