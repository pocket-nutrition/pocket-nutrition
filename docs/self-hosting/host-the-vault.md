---
title: Host your vault
description: Run your own vault, the end-to-end encrypted copy of the journal, with Docker Compose, on its own.
---

# Host your vault

The vault keeps an end-to-end encrypted copy of your journal: the apps encrypt it before sending
it, and the server never holds the keys. It stands on its own: you need neither the Nutrition API
nor anything else to run it.

## 1. Set your secrets

Start from the folder you [set up](./docker-compose.md). Open `.env` and fill in:

- `VAULT_DB_PASSWORD`, the password of the vault's database;
- `VAULT_PRELOGIN_SECRET`, which keeps login challenges stable across restarts.

## 2. Start the vault

```bash
docker compose --profile vault up -d vault
```

The vault answers on `http://localhost:8010`, with a health check at `/healthz`.

## 3. Create your account, then close sign-ups

Anyone who can reach the vault can create an account. Create yours from the app (see below), then
set `VAULT_REGISTRATION=closed` in `.env` and apply it:

```bash
docker compose --profile vault up -d vault
```

To create accounts later without opening sign-ups, set `VAULT_ADMIN_TOKEN`: it enables the admin
endpoint that creates them.

## 4. Make it reachable from the apps

The apps only talk to HTTPS servers. Put the vault [behind HTTPS](./https.md) with the domain you
set as `VAULT_DOMAIN`, then [connect the apps](./connect-the-apps.md#vault).

:::warning[Back up the vault]
The vault stores the encrypted journals of its users. It cannot read them, but losing its database
loses them: back up the `vault-db-data` volume.
:::

## 5. Optional: run the web viewer

The web viewer opens a vault's journal in a browser, on a computer, and decrypts it there. The
official one, `me.pocketnutrition.org`, only reads the official vault. To read yours, run your own
copy of the image `ghcr.io/pocket-nutrition/vault-web` and give it your addresses when it starts:

| Variable | Default | What it sets |
|---|---|---|
| `VAULT_URL` | `https://vault.pocketnutrition.org` | The vault the viewer logs in to |
| `API_URL` | `https://api.pocketnutrition.org` | The Nutrition API it reads daily targets from |
| `DATASET_URL` | `https://community.pocketnutrition.org` | The Food Dataset site it signs people in to |

Leave a variable unset to keep the official service. A value must be an `https://` address; plain
`http://` is accepted only for `localhost` and `127.0.0.1`. An invalid value stops the container with
a message naming the variable.

The addresses are fixed by whoever runs the container: a link cannot point the viewer at another
vault, so nobody can send your users a viewer that logs in somewhere else.

Then:

1. Serve the viewer [over HTTPS](./https.md), on its own domain.
2. Let the vault accept it: add `VAULT_CORS_ORIGINS: https://<viewer domain>` to the `vault` service's
   `environment` in `docker-compose.yml`, then start the vault again. Without it, the browser blocks
   the login.
3. If you run [your own API](./run-the-api.md) too, set `API_URL` to it and allow the viewer there:
   `PN_CORS_ALLOWED_ORIGINS: https://<viewer domain>` on the API service.

## 6. Optional: reports and votes with your accounts

[Reports and votes](../architecture/feedback.md) need a vault account. To accept the accounts of your vault on
[your own API](./run-the-api.md):

1. Set `VAULT_CONTRIBUTOR_SECRET` in `.env`. Never change it afterwards: the codes stored with the reports
   already sent would lead nowhere.
2. Set `TRUSTED_VAULTS` to the domain of your vault. The vault decides who may read reports, so list only
   vaults you trust.
3. Set `TOKEN_AUDIENCES` to the domains of your API and of your Food Dataset site, for example
   `api.example.org,dataset.example.org`, with the port when it is not 443. Your API refuses reports and votes
   made for any other name.
4. For the Food Dataset site, run the web viewer above with `DATASET_URL` set to your site, and set `VAULT_URL`
   and `VIEWER_URL` to your addresses in `.env`. Signing in needs HTTPS.
5. Start the services again: `docker compose --profile vault up -d vault api community`.

Then name a moderator, who can read the reports on the Food Dataset site, or block an account:

```bash
docker compose exec vault python -m app.contributor_admin set-role <username> moderator
docker compose exec vault python -m app.contributor_admin set-role <username or code> blocked
```

`python -m app.contributor_admin find <code>` names the account behind the code shown with a report.

## Good to know

The apps tell people about the official viewer only; a self-hosted viewer is shared with its users
by its address.

- **Voice and photo** deliver their results through the vault. To host them too, see
  [Host voice and photo](./voice-and-photo.md).
- [The vault repository](https://github.com/pocket-nutrition/vault) documents its protocol and
  threat model.
