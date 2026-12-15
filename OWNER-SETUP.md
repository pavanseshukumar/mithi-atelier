# Owner dashboard: first-time setup

The owner dashboard lives at **`/owner`** (for example `https://mithi-atelier.netlify.app/owner`). It works from anywhere, including Germany. It shows business dates in Indian Standard Time (IST) and budgets in INR.

There is exactly one owner account and no sign-up page. The account is defined by two environment variables on the server, so no password is ever stored in the code.

## 1. Make the password hash (on your own computer)

```bash
npm run owner:password
```

Type the new password twice. It is not shown on screen and must be at least 12 characters; a phrase of a few words works well. The script prints one line that starts with `scrypt:`. That line is a one-way hash: it cannot be turned back into the password. Don't send the password itself to anyone.

## 2. Set the environment variables on Netlify

Go to **Site configuration → Environment variables** and add:

| Name | Value |
| --- | --- |
| `OWNER_EMAIL` | the email address the owner signs in with |
| `OWNER_PASSWORD_HASH` | the whole `scrypt:…` line from step 1 |

Set the scope to cover **Functions**, mark both variables as secret if offered, then **trigger a new deploy**. Sign-in stays switched off until both variables exist.

## 3. Sign in

Open `/owner/login` and sign in.

- Sessions last 7 days. **Sign out** ends a session on the server immediately.
- After 5 wrong attempts from one connection (or 30 across all connections), sign-in pauses for 15 minutes.
- To change the password, repeat steps 1 and 2. Changing `OWNER_EMAIL` or `OWNER_PASSWORD_HASH` signs out every existing session.

## Email: alerts and confirmations

Once this is set up, every new enquiry or message sends two emails: an alert to the atelier with a link to the dashboard, and an automatic confirmation to the customer with their reference. Until then the site works as usual and sends nothing.

1. Sign in to the atelier's Gmail account and turn on **2-Step Verification** (Google Account → Security).
2. Open <https://myaccount.google.com/apppasswords>, create an app password named "Website", and copy the 16 letters. Treat them like a password: put them only into Netlify, never into a chat, an email or the code.
3. On Netlify, under **Environment variables**, add:

| Name | Value |
| --- | --- |
| `MAIL_USER` | the atelier's Gmail address |
| `MAIL_PASSWORD` | the 16-letter app password (mark it as secret) |
| `MAIL_NOTIFY_TO` | optional: another address for the alerts. Default: the Gmail address itself |

4. Trigger a new deploy, then open **Settings** in the dashboard and press **Send a test email**.

To stop the website from using the mailbox, delete the app password in the Google account. Changing the Google password also cancels app passwords; then create a new one.

Automatic confirmations are limited to 10 a day per address and 100 a day in total, so the forms cannot be misused to flood anyone. Each enquiry shows whether its emails went out, with a button to try again.

With an own domain later, only the variables change: `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASSWORD`, and `MAIL_FROM` if the sender differs from the sign-in.

## Where the data is kept

- **On Netlify:** in Netlify Blobs, the site's own private store, named `mithi-atelier`. There is nothing to create or configure. It is never served publicly; only the signed-in dashboard reads it.
- **In local development (`npm run dev`):** in the `.data/` folder, which git ignores.
- To force one of them, set `STORAGE_DRIVER=netlify` or `STORAGE_DRIVER=file`.

Enquiries are archived, never deleted, from the dashboard. Customer attachments are stored privately and open only for the signed-in owner.

## What the owner can change

- **Lead status, follow-up date, private notes** and the customer's details, on each enquiry.
- **Projects** (Projects): add, edit, reorder, preview and publish them, with pictures from Google Drive in the same way. A new project stays private until it is published, which needs a cover picture and a tick that it may be shown. The first two projects are shown with placeholder pictures until then; "Make private" takes any project off the website. Only a private project can be deleted.
- **Every picture on the website** (Images), by pasting a Google Drive link. The site loads it from Drive, so the file must stay there and stay shared as "Anyone with the link".
- **Budget options** (Settings). The Start Your Project form, the dashboard filters and lead records all use this list. Changing it never alters earlier enquiries; each keeps the range the customer chose.
