# Genki Kanji Drill

A practice app for the 145 kanji (plus vocab) in Genki I, lessons 3–12.
It's a plain static site: no build step and nothing to install.

```
index.html               the whole app
favicon.ico, apple-touch-icon.png, icon-*.png
manifest.webmanifest     lets you "Add to Home Screen" like an app
sw.js                    makes it work offline
functions/api/progress.js   optional: syncs progress between devices (Cloudflare only)
```

## 1. Put it on GitHub

1. On github.com click **New repository**, name it (e.g. `kanji-drill`) and create it.
2. Click **uploading an existing file**.
3. Drag in **everything in this folder, including the `functions` folder**.
   Drag the folder itself so GitHub keeps the `functions/api/` path.
4. Click **Commit changes**.

## 2. Deploy on Cloudflare **Pages** (not a Worker)

This is the same setup as the recruitment tracker. It has to be a **Pages** project,
or the `functions` folder won't run.

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** tab →
   **Connect to Git** (Import an existing Git repository).
2. Pick the repo.
3. Build settings: Framework preset **None**, build command **empty**,
   build output directory **`/`**.
4. **Save and Deploy**. You get a `something.pages.dev` link.

Every time you commit to GitHub after this, Cloudflare redeploys automatically.

## 3. Turn on sync between devices (optional)

Without this step the app still works fully, and progress is saved on each device.

1. **Workers & Pages** → **KV** → **Create a namespace** (e.g. `kanji-progress`).
2. Open your Pages project → **Settings** → **Bindings** → **Add** → **KV namespace**.
   - Variable name: **`KANJI_KV`** (exactly this)
   - KV namespace: the one you just made
3. **Redeploy**: Deployments tab → ⋯ on the latest deployment → **Retry deployment**.
   A binding only takes effect on the next deploy.
4. Open the site → Practice tab → scroll to **Sync between devices** →
   type a private code → **Turn on**. Enter the same code on your phone or tablet.

If the sync box says *"no KV namespace is bound as KANJI_KV"*, the binding
name is wrong or you haven't redeployed yet.

## GitHub Pages instead?

Also works: repo → Settings → Pages → Deploy from branch → `main` / root.
Everything works except sync, because GitHub Pages can't run the `functions` folder.

## Install like an app

Open the site on your phone or tablet → browser menu → **Add to Home Screen**.
It then opens full screen and works without internet.
