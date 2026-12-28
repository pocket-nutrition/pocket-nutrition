---
title: Connect the apps
description: Point the iPhone and Android apps at your own Nutrition API, vault and recognition server.
reviewed: true
---

# Connect the apps

Once your services answer over HTTPS (see [Put it behind HTTPS](./https.md)), the app lets you
replace the official servers with yours, one service at a time. The iPhone and Android apps have
the same settings, and both refuse plain `http://` addresses.

To set up several phones, or someone else's, [use a QR code](#set-up-several-phones-with-one-qr-code)
instead of typing.

## Nutrition API

1. Open **Settings › Servers › Nutrition data**, then **Use another server**.
2. Enter your API's address, for example `https://api.example.org`, and tap **Use this address**.

Searches, barcode scans and nutrition values now come from your server. **Back to official
server** undoes it.

## Vault

1. Open **Settings › Servers › Cloud vault**, then **Advanced**.
2. Enter your vault's address, for example `https://vault.example.org`, and tap **Check server**.
3. Create your account or log in as usual.

Your journal is encrypted on your phone before it leaves, with keys that never reach the server.
Your vault stores it without being able to read it, like the official one.

## Voice and photo

1. Open **Settings › Servers › Photo and voice recognition**, then **Use another server**.
2. Enter your recognition server's address, for example `https://recognition.example.org`.
3. In **API key**, enter the key you set as `RECOGNITION_API_KEY`. Leave it empty if your server
   trusts your vault (see [Host voice and photo](./voice-and-photo.md#1-choose-how-the-apps-get-in)).

Voice and photo also need a vault account: the result comes back sealed into your
vault, never through the recognition server.

Your recognition server only receives the recordings and photos: a worker turns them into foods.
See [Host voice and photo](./voice-and-photo.md).

## Set up several phones with one QR code

One QR code can fill in your servers on any phone that already has the app.

1. Install [`qrencode`](https://fukuchi.org/works/qrencode/) on your computer (`brew install qrencode` or
   `apt install qrencode`).
2. Put your addresses in this link and run the command. Keep only the servers you host:

   ```bash
   qrencode -s 8 -o servers.png 'pocketnutrition://servers?nutrition=https://api.example.org&vault=https://vault.example.org&recognition=https://recognition.example.org'
   ```

3. Scan `servers.png` with the phone's camera, check the servers the app lists, and accept.

If your recognition server needs a key, add `&recognition_key=YOUR_KEY` to the link, with any special
character [percent-encoded](https://developer.mozilla.org/en-US/docs/Glossary/Percent-encoding). Then share
the QR code only with the people it is for, and never make it on a website.

A phone already logged in to another vault keeps it: log out first, then scan again.
