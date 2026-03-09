# Deploy the app with AWS Amplify

This guide walks you through deploying the workshop app using **AWS Amplify Hosting**. Amplify gives you Git-based deployments, preview URLs for branches, and managed SSL—with no server to manage.

**Time:** ~10–15 minutes  
**Cost:** Low (Amplify hosting; free tier available)

---

## What you need

- AWS account
- This repo in a **Git** host (GitHub, GitLab, Bitbucket, or AWS CodeCommit)
- If you don’t have a repo yet: create one, push this project, then connect it in Amplify

---

## Option A: Connect an existing Git repository (recommended)

### Step 1: Push this project to Git

If you haven’t already:

```bash
git init
git add index.html css/ js/ docs/ README.md
git commit -m "Initial commit - workshop app"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Use your actual repo URL and branch name (`main` or `master`).

### Step 2: Create an Amplify app from Git

1. In **AWS Console**, go to **AWS Amplify**.
2. Click **New app** → **Host web app**.
3. Choose **GitHub** (or GitLab / Bitbucket / CodeCommit).
4. Authorize AWS to access your Git provider if prompted.
5. Select the **repository** and **branch** (e.g. `main`).
6. Click **Next**.

### Step 3: Configure build settings

For this **static** app there is no build step. You can use Amplify’s default or a minimal config.

- If Amplify detects a framework (e.g. React), you may see a build phase. For this repo we only have static files, so you can either:
  - Use **monorepo** and set **App build specification** to “No build” or a simple copy, or  
  - Use the built-in **amplify.yml** if we add one (see below).

**Simple approach:** In the build settings page, choose **Allow Amplify to automatically detect build settings** or add a custom `amplify.yml` in the repo like this:

```yaml
version: 1
frontend:
  phases:
    build:
      commands: []
  artifacts:
    baseDirectory: /
    files:
      - '**/*'
  cache:
    paths: []
```

That tells Amplify “no build commands; just use the repo as-is and deploy everything.”

4. Click **Next**, review, then **Save and deploy**.

### Step 4: Wait for the first deployment

Amplify will clone the repo and deploy. When it’s done, you’ll get a URL like:

`https://main.XXXXXXXX.amplifyapp.com`

Open it to see the workshop app.

---

## Option B: Deploy without Git (manual deploy)

If you don’t want to use Git yet:

1. In **AWS Amplify**, click **New app** → **Host web app**.
2. Choose **Deploy without Git provider**.
3. **App name:** e.g. `workshop-demo`.
4. Drag and drop a **ZIP** of your app (must include `index.html` at the root):
   - Zip the contents so that `index.html` is at the root of the ZIP (not inside a folder).
5. Click **Save and deploy**.

You’ll get an Amplify URL. Later you can connect a Git repo to the same app for automatic deployments.

---

## Using the included amplify.yml (optional)

This repo can include an `amplify.yml` so that when you connect Git, Amplify knows to deploy the static files without running any build. If the file is present:

- Amplify will use it automatically.
- No need to change build settings in the console for this static app.

If you use Option A and your repo has `amplify.yml`, you can leave “Allow Amplify to automatically detect” and it should work.

---

## Branch-based previews

1. In the Amplify app, go to **Hosting** (or the left menu).
2. Under **Branch**, you’ll see your main branch and its URL.
3. To get preview URLs for other branches: go to **App settings** → **General** and add a branch (e.g. `staging`). Push to that branch; Amplify will build and give you a unique URL for it.

---

## Checklist

- [ ] Repo pushed to GitHub/GitLab/Bitbucket (or ZIP for manual deploy)  
- [ ] Amplify app created and connected to repo (or manual deploy)  
- [ ] Build configured (no build or amplify.yml)  
- [ ] First deployment succeeded  
- [ ] App URL opens and shows the workshop app  

---

## Troubleshooting

- **Build fails:** Ensure `index.html` is at the repo root and that `amplify.yml` (if used) has `baseDirectory: /` and `files: ['**/*']`.
- **Blank page:** Check that the deployed artifact contains `index.html`, `css/style.css`, and `js/app.js` in the correct paths.
- **Wrong branch:** In Amplify, open the app and confirm which branch is connected; switch or add the branch you’re using.
