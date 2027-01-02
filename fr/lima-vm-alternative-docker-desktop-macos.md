---
title: "Lima VM : une alternative à Docker Desktop sur macOS"
url: https://blog.mornati.net/fr/lima-vm-alternative-docker-desktop-macos/
author: Marco Mornati
date: 2021-09-05
language: fr
description: "Remplacer Docker Desktop par Lima VM sur macOS : API Docker, registres privés et installation complète de la machine virtuelle avec un fichier de configuration réutilisable."
tags: ["docker"]
translations:
  en: https://blog.mornati.net/lima-vm-docker-desktop-alternative-for-macosx.md
  it: https://blog.mornati.net/it/lima-vm-alternativa-docker-desktop-macos.md
---

# Lima VM : une alternative à Docker Desktop sur macOS

Le 31 août, Docker a surpris tout le monde avec [une annonce](https://www.docker.com/blog/updating-product-subscriptions/) sur Docker Desktop : l'application ne sera plus gratuite pour les grandes entreprises.
C'est une décision normale et légitime, mais la facture finale peut peser sur le budget informatique d'une grande société.

Le même jour, grâce à l'[article Medium d'Akihiro Suda](https://medium.com/nttlabs/containerd-and-lima-39e0b64d2a59), j'ai découvert une alternative possible pour macOS... mais j'ai dû améliorer un peu ce qu'il décrit, car mes besoins étaient plus larges.

> **Mise à jour, décembre 2026 :** Lima propose maintenant [un modèle Docker officiel](https://lima-vm.io/docs/examples/containers/docker/), et les étapes manuelles de cet article ne sont plus nécessaires pour avoir l'API Docker sur votre Mac :

```bash
brew install lima docker
limactl start template:docker
export DOCKER_HOST=$(limactl list docker --format 'unix://{{.Dir}}/sock/docker.sock')
```

Le reste de l'article décrit la configuration de septembre 2021. Certains détails ont vieilli : le fichier d'exemple utilise Ubuntu 21.04, qui n'est plus maintenu, et `apt-key` a disparu des versions récentes d'Ubuntu.

## Installation

L'installation de Lima avec Homebrew est très simple :

```bash
brew install lima
```

Ensuite, vous avez deux commandes principales sur votre Mac : `lima` pour entrer dans la machine virtuelle et lancer des commandes « linux » ; `limactl` pour gérer la machine, la créer, la démarrer, l'arrêter...

Lima redirige automatiquement tous les ports de la VM vers le Mac et partage les volumes : tout est aussi simple qu'avec Docker Desktop.
La principale différence est que, par défaut, il n'utilise pas `docker-engine` mais directement `containerd`. Pour un usage simple, cela suffit.

## Lancer et utiliser des conteneurs

La commande pour parler au containerd par défaut est [nerdctl](https://github.com/containerd/nerdctl)... mais au fond, seul le nom change, car toutes les commandes (même compose) sont là.

Pour simplifier, ajoutez un alias sur votre Mac :

```bash
alias docker="lima nerdctl"
```

## L'API Docker

Containerd n'expose pas une API comme celle de Docker : certaines applications ne peuvent donc pas parler à Docker ni le piloter. Par exemple, dans les tests unitaires Java avec [Testcontainers](https://java.testcontainers.org/), c'est obligatoire.
Mais Lima est un Linux, et Docker est open source... on peut donc utiliser Docker à la place de containerd.
Comme Akihiro Suda le suggère dans les commentaires de son article, c'est assez simple :

```bash
curl -fsSL https://get.docker.com | lima
lima dockerd-rootless-setuptool.sh install
```

Il faut ensuite accéder au `docker.sock` depuis le Mac, avec cette commande :

```bash
ssh -p 60022 -i ~/.lima/_config/user -o NoHostAuthenticationForLocalhost=yes -L ~/docker.sock:/run/user/$(id -u)/docker.sock 127.0.0.1
```

Vous avez alors un fichier `docker.sock` dans votre dossier personnel.
Configurez l'application qui a besoin de l'API Docker pour qu'elle utilise ce socket.
Pour vérifier que tout marche, lancez depuis le Mac cette commande, équivalente à `docker images` :

```bash
curl --unix-socket ~/docker.sock http://localhost/images/json
```

![La commande curl sur le socket Docker renvoie l'image nginx en JSON](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860076/blog/blog/lima-vm-docker-desktop-alternative-for-macosx/00-u6-UjN2U7.png.png)

Ça marche, mais c'est assez pénible : chaque fois que vous avez besoin de l'API Docker, il faut penser à lancer cette commande.

**ATTENTION** : avant de lancer la commande ssh, vérifiez si le fichier `docker.sock` existe déjà sur votre Mac. S'il n'a pas été supprimé après l'exécution précédente, ssh ne peut pas en créer un autre avec le même nom, et rien ne marchera.

![Erreur ssh : cannot bind to path docker.sock, address already in use](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860076/blog/blog/lima-vm-docker-desktop-alternative-for-macosx/01-zv9jBoYQD.png.png)

## Un registre privé

Pour utiliser un registre privé, tout ce qu'il faut pour vous connecter doit être installé dans la VM.
Dans mon cas, j'utilise toujours les registres GCR/GAR... j'ai donc installé le paquet gcloud dans la VM Lima.

```bash
echo "deb [signed-by=/usr/share/keyrings/cloud.google.gpg] https://packages.cloud.google.com/apt cloud-sdk main" | sudo tee -a /etc/apt/sources.list.d/google-cloud-sdk.list
sudo apt-get install apt-transport-https ca-certificates gnupg
curl https://packages.cloud.google.com/apt/doc/apt-key.gpg | sudo apt-key --keyring /usr/share/keyrings/cloud.google.gpg add -
sudo apt-get update && sudo apt-get install -y google-cloud-sdk
```

Puis connectez Docker au registre gcloud voulu :

```bash
export DOCKER_HOST=unix:///run/user/$(id -u)/docker.sock
gcloud auth configure-docker --quiet
docker login xxxx
```

**NOTE :** il faut sûrement vous connecter à gcloud pour utiliser le registre privé (`gcloud auth login`).

## Tout mettre dans un fichier de configuration

Au lieu de tout configurer à la main à chaque fois, vous pouvez mettre tout ce qu'il vous faut dans le fichier lima.yaml.
Le point important : toutes les commandes doivent être **idempotentes**, car elles s'exécutent à chaque démarrage de la VM.
Voici un exemple de mon script :

```yaml
provision:
  # `system` is executed with the root privilege
  - mode: system
    script: |
      #!/bin/bash
      set -eux -o pipefail
      if ! apt list --installed | grep docker-ce; then
        curl -fsSL https://get.docker.com | sh -
        echo 'export DOCKER_HOST=unix:///run/user/$(id -u)/docker.sock' > /etc/profile.d/docker.sh
      else
        echo "Docker already installed"
      fi

      if ! apt list --installed | grep google-cloud-sdk; then
        echo "deb [signed-by=/usr/share/keyrings/cloud.google.gpg] https://packages.cloud.google.com/apt cloud-sdk main" | tee -a /etc/apt/sources.list.d/google-cloud-sdk.list
        apt-get install apt-transport-https ca-certificates gnupg
        curl https://packages.cloud.google.com/apt/doc/apt-key.gpg | apt-key --keyring /usr/share/keyrings/cloud.google.gpg add -
        apt-get update && apt-get install -y google-cloud-sdk
      else
        echo "Google Cloud already installed"
      fi

    
  # `user` is executed without the root privilege
  - mode: user
    script: |
      #!/bin/bash
      set -eux -o pipefail
      dockerd-rootless-setuptool.sh install
      gcloud auth configure-docker --quiet
```

**ATTENTION :** la première création est longue (plusieurs minutes selon la puissance de votre Mac). Quand la création semble terminée, elle ne l'est pas.
Vous pouvez suivre les logs avec `tail -f ~/.lima/default/serial.log`. Tout est fini quand vous lisez :

```text
[  OK  ] Finished Execute cloud user/final scripts.
[  OK  ] Reached target Cloud-init target.
```

Vous pouvez maintenant lancer toutes les commandes docker avec :

```bash
lima docker xxxx
```

Il suffit donc d'ajouter le bon alias sur votre Mac :

```bash
alias docker="lima docker"
```

**ATTENTION :** containerd et nerdctl sont aussi installés sur la machine, mais ils ne partagent rien avec le Docker Engine. Si vous lancez un conteneur dans containerd, l'image téléchargée n'est ni visible ni utilisable par Docker : au premier démarrage du même conteneur dans docker, elle sera téléchargée de nouveau.

![lima docker run télécharge l'image nginx et la démarre](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860077/blog/blog/lima-vm-docker-desktop-alternative-for-macosx/02-NA3tmE5nY.png.png)

![curl sur localhost:8080 renvoie la page d'accueil de nginx](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860078/blog/blog/lima-vm-docker-desktop-alternative-for-macosx/03-jCm0iMmx9.png.png)

## Créer la VM Lima complète

Pour créer une VM Lima comme celle que j'ai décrite, vous pouvez utiliser [mon fichier d'exemple](https://gist.github.com/mmornati/988cca81c5260707a453beb2d3578bd0), de cette façon :

```bash
limactl start default.yaml
```

### Mise à jour du 7 septembre 2021

Le script a été mis à jour avec quelques améliorations intéressantes :

* Des `probes` attendent la fin complète de l'installation, avec trois étapes en plus : docker-ce, gcloud et la configuration de l'utilisateur

![Sortie de limactl start avec les cinq conditions optionnelles, jusqu'à READY](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860079/blog/blog/lima-vm-docker-desktop-alternative-for-macosx/04-n1_gIVB6y.png.png)

* La configuration de Docker rootless expose maintenant aussi l'API Docker en TCP

```yaml
- mode: user
  script: |
      #!/bin/bash
      set -eux -o pipefail
      dockerd-rootless-setuptool.sh install
      if ! grep DOCKERD_ROOTLESS_ROOTLESSKIT_FLAGS ~/.config/systemd/user/docker.service; then
        /usr/bin/sed -i '/Environment=.*/a Environment=DOCKERD_ROOTLESS_ROOTLESSKIT_FLAGS="-p 0.0.0.0:2375:2375/tcp"' ~/.config/systemd/user/docker.service
        /usr/bin/sed -i 's/ExecStart=.*/ExecStart=\/usr\/bin\/dockerd-rootless.sh -H tcp:\/\/0.0.0.0:2375/g' ~/.config/systemd/user/docker.service
      else 
       echo "Docker service already configured"
      fi
      /usr/bin/systemctl --user daemon-reload
      /usr/bin/systemctl --user restart docker.service
      gcloud auth configure-docker --quiet
```

* Le port de l'API (2375) est automatiquement exposé sur le Mac. Vous pouvez utiliser n'importe quelle application qui dépend de Docker avec `export DOCKER_HOST=tcp://localhost:2375`. Gardez-le sur `127.0.0.1` comme ci-dessous : ce port n'a pas d'authentification

```yaml
portForwards:
  - guestPort: 2375
    hostIP: "127.0.0.1" 
```

Plus besoin de redirection SSH avec docker.sock (elle reste possible, car Docker rootless expose l'API des deux façons).

### Mise à jour du 8 septembre 2021

La dernière version du gist a été testée avec succès sur plusieurs projets utilisant Testcontainers.
Sur le Mac, configurez seulement `testcontainers/ryuk` pour qu'il utilise le bon socket :

```bash
export TESTCONTAINERS_DOCKER_SOCKET_OVERRIDE=/run/user/502/docker.sock
```

L'UID (502) peut être différent dans votre VM. Pour trouver le bon, lancez :

```bash
lima echo "/run/user/$(id -u)/docker.sock"
```

Il ne changera pas tant que vous ne recréez pas la VM : vous pouvez donc l'ajouter au `.zshrc` ou au `.bashrc` de votre Mac.

Vous devriez avoir ainsi une meilleure expérience avec Docker et l'installation de la VM.
