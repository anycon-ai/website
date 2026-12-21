---
title: Sign-in and accounts
description: Choose who can use your hub, turn on email, GitHub, and Google sign-in, invite people or open sign-up, and manage accounts from the admin console.
---

This page is for the person who runs a hub. It covers who can get an account, how they sign in, and what you can do with accounts as the hub's administrator. If you haven't set up a hub yet, start with [Run your own hub](/docs/self-host/).

All settings here are environment variables on the hub container. After you change one, recreate the container as described in [Change a setting](/docs/self-host/#change-a-setting).

## Single or multi mode

A hub runs in one of two modes, set with `ANYCON_MODE`:

| | `single` (default) | `multi` |
| --- | --- | --- |
| Who gets an account | You, and people you invite | Anyone who signs up |
| Sign-in | Access token, plus email, GitHub, or Google if configured | Email, GitHub, or Google. No access tokens |
| Admins | The account created at setup, plus anyone you make admin | Emails in `ANYCON_ADMIN_EMAILS`, plus anyone made admin |
| Quotas | None | Per account |

`single` suits a hub for yourself, your family, or a small team. `multi` is the setup the public hub uses. Each account has its own nodes and devices; no account, including an admin's, can see another account's sessions.

You can switch an existing hub from `single` to `multi` and back. Accounts and devices stay. Access tokens and invitations stop working in `multi`, so before switching, link an email or a GitHub or Google account to your admin account and put that email in `ANYCON_ADMIN_EMAILS`.

## Sign-in methods

Anycon has no passwords. The sign-in page shows only the methods you configured.

| Method | Modes | Needs | On a LAN address |
| --- | --- | --- | --- |
| Access token | `single` | Nothing | Works |
| Email code | Both | An SMTP server | Works |
| GitHub | Both | A GitHub OAuth app | Public address only |
| Google | Both | A Google OAuth client | Public address only |

### Access tokens

The admin token from the hub's first start signs in the admin account. Any account on a `single` hub can create more tokens under **Account settings → Sign-in → Access tokens → New token**. Each token is shown once, and signs in that account from a new browser.

If you lose the admin token, set `ANYCON_ADMIN_TOKEN` to a new long random string, for example from `openssl rand -hex 32`, and recreate the container. The old token stops working.

### Email codes

Connect the hub to an SMTP server. Most transactional email services offer one.

| Variable | Example |
| --- | --- |
| `ANYCON_SMTP_URL` | `smtps://user:pass@smtp.example.com:465` (TLS) or `smtp://user:pass@smtp.example.com:587` (STARTTLS). Percent-encode special characters in the user name and password (`@` becomes `%40`). |
| `ANYCON_EMAIL_FROM` | `Anycon <noreply@example.com>`. Required with SMTP. Use a sender address your provider allows. |

The sign-in page then has an **Email** field. A person enters an address, presses **Send code**, and types the 6-digit code from the email, which is valid for 10 minutes. On a `single` hub, codes only go to accounts that have linked an email (see [Link an email or another sign-in](#link-an-email-or-another-sign-in)), so nobody can sign up by email. On a `multi` hub, the first code for a new address creates the account.

SMTP also lets people get notifications by email. If no email arrives, check the hub's log for warnings, and **Admin → System**, which shows when sending last succeeded or failed.

### GitHub and Google

For GitHub, open GitHub's **Settings → Developer settings → OAuth Apps** and create an OAuth app:

1. **Homepage URL**: `https://hub.example.com`
2. **Authorization callback URL**: `https://hub.example.com/auth/callback/github`
3. Copy the Client ID, generate a client secret, and set both on the hub.

For Google, create an OAuth client of type **Web application** in the Google Cloud console:

1. **Authorized redirect URI**: `https://hub.example.com/auth/callback/google`
2. Copy the client ID and secret, and set both on the hub.
3. Set the OAuth consent screen's publishing status to **In production**. In testing status, Google allows only 100 users and asks them to sign in again every 7 days. The hub only asks for the basic `openid email profile` scopes.

| Variable | Value |
| --- | --- |
| `ANYCON_OAUTH_GITHUB_CLIENT_ID`, `ANYCON_OAUTH_GITHUB_CLIENT_SECRET` | From the GitHub OAuth app. Set both or neither. |
| `ANYCON_OAUTH_GOOGLE_CLIENT_ID`, `ANYCON_OAUTH_GOOGLE_CLIENT_SECRET` | From the Google OAuth client. Set both or neither. |

You should then see **Continue with GitHub** or **Continue with Google** on the sign-in page. A few things to know:

- These buttons only work on the address in `ANYCON_PUBLIC_URL`, and your proxy must pass the original `Host` header. On a LAN address they are disabled.
- A sign-in finds its account by the provider's user ID. The first time, an email the provider reports as verified is matched against account emails. An email the provider hasn't verified is never used.
- If nothing matches, a `multi` hub creates an account. A `single` hub needs an invitation.
- The hub stores only the provider and the provider's user ID, not a username, avatar, or access token.

## Invite people

On a `single` hub, new people need an invitation.

1. Open **Admin → Invitations → New invitation**. Add a **Note** if you like, choose how long it is **Valid for** (1 day, 7 days, or 30 days), and press **Create invitation**.
2. Copy the link. It is shown only once, and it works for one person.
3. Send it. The person opens it, sees *You have been invited to this hub.*, and presses **Accept invitation** or **Continue with GitHub** or **Google**.

Someone who accepted with the button has no way to sign in from another browser yet. Ask them to add one right away: an access token, a linked email, or a linked GitHub or Google account. To cancel an unused invitation, press **Revoke** next to it.

## Link an email or another sign-in

Each person manages their own sign-in methods:

- **Email**: **Account settings → Profile → Link an email**. Enter the address, press **Send code**, then enter the code and press **Verify**.
- **GitHub or Google**: **Account settings → Sign-in → Linked accounts → Link**, on the hub's public address. Use this for a provider account whose email isn't verified.

The last sign-in method on an account can't be removed. Admins can't add, change, or remove anyone's sign-in methods.

## Open sign-up: multi mode

A minimal `multi` hub needs at least one sign-in method and an admin email:

```bash
docker run -d --name anycon-hub \
  --restart unless-stopped \
  -p 127.0.0.1:8900:8900 \
  -v anycon-data:/data \
  -e ANYCON_PUBLIC_URL=https://hub.example.com \
  -e ANYCON_MODE=multi \
  -e ANYCON_ADMIN_EMAILS=you@example.com \
  -e ANYCON_SMTP_URL=smtps://user:pass@smtp.example.com:465 \
  -e 'ANYCON_EMAIL_FROM=Anycon <noreply@example.com>' \
  ghcr.io/anycon-ai/hub:latest
```

Sign in with the admin email; your first sign-in creates your account, and it is an admin. Without SMTP or an OAuth provider, the hub refuses to start, because nobody could sign in.

| Variable | Default | What it does |
| --- | --- | --- |
| `ANYCON_ADMIN_EMAILS` | Empty | Comma-separated emails whose accounts are admins. Remove an email and restart to take the role away. |
| `ANYCON_QUOTA_DEVICES` | `10` | Devices per account, nodes included. |
| `ANYCON_QUOTA_DAEMONS` | `2` | Nodes per account. The default is `3` up to version 0.6.3. |
| `ANYCON_QUOTA_CONNECTIONS` | `10` | Devices online at the same time per account. |
| `ANYCON_QUOTA_DAILY_PAIRINGS` | `20` | Pairings and joins per account over a rolling 24 hours. |
| `ANYCON_TERMS_URL`, `ANYCON_PRIVACY_URL` | Empty | HTTPS links to your terms and privacy policy. The sign-in page shows *By continuing, you agree to the Terms of Service and acknowledge the Privacy Policy.* |
| `ANYCON_SUPPORT_EMAIL` | Empty | Where people write to you. Shown in **Help & feedback** and when an account is suspended or out of quota. |

People see their usage under **Account settings → Quota**. When they reach a limit, new pairings or connections are refused; existing ones keep working.

Opening sign-up makes you the operator other people trust: the Web UI's code is served by your hub. Set terms and a privacy policy, and a support address. On a `multi` hub, the [preview domain](/docs/self-host/#dev-server-previews-a-preview-domain) must be a different domain from the hub's.

## The admin console

Open **Admin** from the account menu in the sidebar, or go to `https://hub.example.com/admin`.

| Section | What it shows |
| --- | --- |
| **Overview** | Accounts, nodes, and devices online right now, and how many accounts there are. |
| **Accounts** | Every account. Search by name, email, or ID, and filter by status, admins, custom quota, or online. |
| **Audit log** | Sign-ins, accounts created, suspended, or deleted, devices added and revoked, and admin actions. Kept for 90 days. |
| **System** | Database, SMTP, push, GitHub, and Google status, counters since the last start, client versions, and trends over 30 days. |
| **Invitations** | Invitation links (`single` only). |

Open an account to see its **Overview**, **Devices**, **Quota** (`multi` only), and **Activity**. From there you can:

- **Make admin** or **Remove admin**. An admin set by `ANYCON_ADMIN_EMAILS` can only be removed in the configuration.
- **Suspend** the account. It is signed out and its devices disconnect at once. Its devices stay paired and reconnect after you **Unsuspend** it. You can add a note that only admins see. To suspend an admin, remove the admin role first.
- **Sign out all browsers**. Devices stay connected.
- **Revoke** a device. It has to pair again. For a node, projects and session history on that machine are not touched.
- Set a per-account **Quota** (`multi`). Lowering it doesn't disconnect anything; it only blocks new devices and connections.
- **Delete** the account. This can't be undone.

The console shows metadata only. An admin can't see session content or sign in as someone else. [Privacy and security](/docs/privacy/) lists exactly what admins see.

## Delete an account

To delete your own account, open **Account settings → Profile → Delete account…** and confirm with **Delete my account**. You need to have signed in within the last 10 minutes; if not, press **Sign in again** first. The account created when a `single` hub was set up can't be deleted.

To delete someone else's, open their account in **Admin → Accounts** and press **Delete**.

Deleting removes the account's devices, pairings, sign-in methods, notification settings, and audit records from the hub, keeping only a record of the deletion without an IP address. Its connections close at once. Session history lives on the nodes and is not touched. To use a node with another account or hub, pair it again.
