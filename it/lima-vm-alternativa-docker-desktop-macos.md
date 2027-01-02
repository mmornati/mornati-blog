---
title: "Lima VM: un'alternativa a Docker Desktop su macOS"
url: https://blog.mornati.net/it/lima-vm-alternativa-docker-desktop-macos/
author: Marco Mornati
date: 2021-09-05
language: it
description: "Sostituire Docker Desktop con Lima VM su macOS: API Docker, registri privati e installazione completa della macchina virtuale con un file di configurazione riutilizzabile."
tags: ["docker"]
translations:
  en: https://blog.mornati.net/lima-vm-docker-desktop-alternative-for-macosx.md
  fr: https://blog.mornati.net/fr/lima-vm-alternative-docker-desktop-macos.md
---

# Lima VM: un'alternativa a Docker Desktop su macOS

Il 31 agosto Docker ha sorpreso tutti con [un annuncio](https://www.docker.com/blog/updating-product-subscriptions/) su Docker Desktop: l'applicazione non sarà più gratuita per le aziende più grandi.
È una decisione normale e legittima, ma il conto finale può pesare sul budget informatico di una grande società.

Lo stesso giorno, grazie all'[articolo Medium di Akihiro Suda](https://medium.com/nttlabs/containerd-and-lima-39e0b64d2a59), ho scoperto che per macOS esiste una possibile alternativa... ma ho dovuto migliorare un po' quello che descrive, perché le mie esigenze erano più ampie.

> **Aggiornamento, dicembre 2026:** Lima offre ora [un modello Docker ufficiale](https://lima-vm.io/docs/examples/containers/docker/), e i passaggi manuali di questo articolo non servono più per avere l'API Docker sul Mac:

```bash
brew install lima docker
limactl start template:docker
export DOCKER_HOST=$(limactl list docker --format 'unix://{{.Dir}}/sock/docker.sock')
```

Il resto dell'articolo descrive la configurazione di settembre 2021. Alcuni dettagli sono invecchiati: il file di esempio usa Ubuntu 21.04, non più supportato, e `apt-key` è sparito dalle versioni recenti di Ubuntu.

## Installazione

L'installazione di Lima con Homebrew è semplicissima:

```bash
brew install lima
```

Alla fine avete due comandi principali sul Mac: `lima` per entrare nella macchina virtuale e lanciare comandi "linux"; `limactl` per gestire la macchina, crearla, avviarla, fermarla...

Lima inoltra in automatico tutte le porte della VM verso il Mac e condivide i volumi: è tutto facile come con Docker Desktop.
La differenza principale è che di default non usa `docker-engine` ma direttamente `containerd`. Per un uso semplice basta.

## Avviare e usare i container

Il comando per parlare con il containerd predefinito è [nerdctl](https://github.com/containerd/nerdctl)... ma in fondo cambia solo il nome, perché ci sono tutti i comandi (anche compose).

Per semplificare, aggiungete un alias sul Mac:

```bash
alias docker="lima nerdctl"
```

## L'API Docker

Containerd non espone un'API come quella di Docker: alcune applicazioni quindi non possono parlare con Docker né controllarlo. Per esempio, negli unit test Java con [Testcontainers](https://java.testcontainers.org/) è obbligatorio.
Ma Lima è un Linux e Docker è open source... quindi si può usare Docker al posto di containerd.
Come suggerisce Akihiro Suda nei commenti del suo articolo, è abbastanza semplice:

```bash
curl -fsSL https://get.docker.com | lima
lima dockerd-rootless-setuptool.sh install
```

Poi bisogna accedere al `docker.sock` dal Mac, con questo comando:

```bash
ssh -p 60022 -i ~/.lima/_config/user -o NoHostAuthenticationForLocalhost=yes -L ~/docker.sock:/run/user/$(id -u)/docker.sock 127.0.0.1
```

A questo punto avete un file `docker.sock` nella vostra cartella personale.
Configurate l'applicazione che ha bisogno dell'API Docker perché usi quel socket.
Per verificare che funzioni tutto, lanciate dal Mac questo comando, che equivale a `docker images`:

```bash
curl --unix-socket ~/docker.sock http://localhost/images/json
```

![Il comando curl sul socket Docker restituisce l'immagine nginx in JSON](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860076/blog/blog/lima-vm-docker-desktop-alternative-for-macosx/00-u6-UjN2U7.png.png)

Funziona, ma alla lunga è fastidioso: ogni volta che vi serve l'API Docker dovete ricordarvi di lanciare questo comando.

**ATTENZIONE**: prima di lanciare il comando ssh, controllate se il file `docker.sock` esiste già sul Mac. Se non è stato cancellato dopo l'esecuzione precedente, ssh non può crearne un altro con lo stesso nome, e non funzionerà niente.

![Errore ssh: cannot bind to path docker.sock, address already in use](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860076/blog/blog/lima-vm-docker-desktop-alternative-for-macosx/01-zv9jBoYQD.png.png)

## Un registro privato

Per usare un registro privato, tutto quello che serve per il login deve essere installato dentro la VM.
Nel mio caso uso sempre i registri GCR/GAR... quindi ho installato il pacchetto gcloud nella VM Lima.

```bash
echo "deb [signed-by=/usr/share/keyrings/cloud.google.gpg] https://packages.cloud.google.com/apt cloud-sdk main" | sudo tee -a /etc/apt/sources.list.d/google-cloud-sdk.list
sudo apt-get install apt-transport-https ca-certificates gnupg
curl https://packages.cloud.google.com/apt/doc/apt-key.gpg | sudo apt-key --keyring /usr/share/keyrings/cloud.google.gpg add -
sudo apt-get update && sudo apt-get install -y google-cloud-sdk
```

Poi collegate Docker al registro gcloud che vi interessa:

```bash
export DOCKER_HOST=unix:///run/user/$(id -u)/docker.sock
gcloud auth configure-docker --quiet
docker login xxxx
```

**NOTA:** quasi di sicuro dovrete fare il login a gcloud per usare il registro privato (`gcloud auth login`).

## Mettere tutto in un file di configurazione

Invece di configurare tutto a mano ogni volta, potete mettere quello che vi serve nel file lima.yaml.
La cosa importante è che tutti i comandi siano **idempotenti**, perché vengono eseguiti a ogni avvio della VM.
Ecco un esempio del mio script:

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

**ATTENZIONE:** la prima creazione è lunga (diversi minuti, a seconda delle prestazioni del Mac). Quando sembra finita, non lo è.
Potete seguire i log con `tail -f ~/.lima/default/serial.log`. È tutto finito quando leggete:

```text
[  OK  ] Finished Execute cloud user/final scripts.
[  OK  ] Reached target Cloud-init target.
```

Ora potete lanciare tutti i comandi docker con:

```bash
lima docker xxxx
```

Basta quindi aggiungere l'alias giusto sul Mac:

```bash
alias docker="lima docker"
```

**ATTENZIONE:** sulla macchina sono installati anche containerd e nerdctl, ma non condividono niente con il Docker Engine. Se avviate un container in containerd, l'immagine scaricata non può essere vista né usata da Docker: la prima volta che avviate lo stesso container in docker, sarà scaricata di nuovo.

![lima docker run scarica l'immagine nginx e la avvia](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860077/blog/blog/lima-vm-docker-desktop-alternative-for-macosx/02-NA3tmE5nY.png.png)

![curl su localhost:8080 restituisce la pagina di benvenuto di nginx](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860078/blog/blog/lima-vm-docker-desktop-alternative-for-macosx/03-jCm0iMmx9.png.png)

## Creare la VM Lima completa

Per creare una VM Lima come quella che ho descritto, potete usare [il mio file di esempio](https://gist.github.com/mmornati/988cca81c5260707a453beb2d3578bd0), in questo modo:

```bash
limactl start default.yaml
```

### Aggiornamento del 7 settembre 2021

Lo script è stato aggiornato con qualche miglioria interessante:

* Dei `probes` aspettano la fine completa dell'installazione, con tre passi in più: docker-ce, gcloud e la configurazione dell'utente

![Output di limactl start con le cinque condizioni opzionali, fino a READY](https://res.cloudinary.com/blog-mornati-net/image/upload/v1786860079/blog/blog/lima-vm-docker-desktop-alternative-for-macosx/04-n1_gIVB6y.png.png)

* La configurazione di Docker rootless ora espone l'API Docker anche in TCP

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

* La porta dell'API (2375) è esposta in automatico sul Mac. Potete usare qualsiasi applicazione che dipende da Docker con `export DOCKER_HOST=tcp://localhost:2375`. Tenetela su `127.0.0.1` come qui sotto: questa porta non ha autenticazione

```yaml
portForwards:
  - guestPort: 2375
    hostIP: "127.0.0.1" 
```

Non serve più l'inoltro SSH con docker.sock (resta possibile, perché Docker rootless espone l'API in entrambi i modi).

### Aggiornamento dell'8 settembre 2021

L'ultima versione del gist è stata provata con successo su diversi progetti con Testcontainers.
Sul Mac configurate solo `testcontainers/ryuk` perché usi il socket giusto:

```bash
export TESTCONTAINERS_DOCKER_SOCKET_OVERRIDE=/run/user/502/docker.sock
```

L'UID (502) può essere diverso nella vostra VM. Per trovare quello giusto lanciate:

```bash
lima echo "/run/user/$(id -u)/docker.sock"
```

Non cambierà finché non ricreate la VM, quindi potete aggiungerlo al `.zshrc` o al `.bashrc` del Mac.

Così dovreste avere un'esperienza migliore con Docker e con l'installazione della VM.
