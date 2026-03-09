# Deploy the app with S3 static website hosting

This guide walks you through hosting the workshop app as a **static website** on **Amazon S3**. No server to manage—just a bucket and a few settings.

**Time:** ~10–15 minutes  
**Cost:** Very low (S3 storage + requests; free tier usually covers small demos)

---

## What you need

- AWS account with CLI configured (`aws configure`)
- This repo (the `index.html`, `css/`, and `js/` files)
- A unique bucket name (e.g. `aws-workshop-demo-YOURNAME`; must be globally unique)

---

## Step 1: Create an S3 bucket

1. Open **AWS Console** → **S3** → **Create bucket**.
2. **Bucket name:** e.g. `aws-workshop-demo-yourname` (use your name or a random suffix).
3. **Region:** Choose your preferred region (e.g. `us-east-1`).
4. Leave **Block Public Access** as default for now; we’ll change it in the next step.
5. Click **Create bucket**.

Or via CLI (replace `YOUR-BUCKET-NAME` and `us-east-1`):

```bash
aws s3 mb s3://YOUR-BUCKET-NAME --region us-east-1
```

---

## Step 2: Enable static website hosting

1. In S3, open your bucket.
2. Go to the **Properties** tab.
3. Scroll to **Static website hosting** → **Edit**.
4. Choose **Enable**.
5. **Hosting type:** Host a static website.
6. **Index document:** `index.html`.
7. **Error document (optional):** `index.html` (so client-side routing or 404s still show the app).
8. Save.

CLI equivalent (after bucket exists):

```bash
aws s3 website s3://YOUR-BUCKET-NAME --index-document index.html --error-document index.html
```

---

## Step 3: Set bucket policy (allow public read)

For the site to be publicly viewable, the bucket (or the objects) must allow public read.

1. In your bucket, go to the **Permissions** tab.
2. Under **Block public access**, click **Edit**, uncheck **Block all public access**, and confirm.
3. Under **Bucket policy**, click **Edit** and use a policy like this (replace `YOUR-BUCKET-NAME`):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
    }
  ]
}
```

4. Save.

---

## Step 4: Upload the app files

From the root of this repo (where `index.html` lives):

```bash
aws s3 sync . s3://YOUR-BUCKET-NAME --exclude ".git/*" --exclude "docs/*" --exclude "*.md" --exclude ".gitignore"
```

Or upload only the needed files:

```bash
aws s3 cp index.html s3://YOUR-BUCKET-NAME/
aws s3 cp css/style.css s3://YOUR-BUCKET-NAME/css/
aws s3 cp js/app.js s3://YOUR-BUCKET-NAME/js/
```

You can also drag-and-drop `index.html`, `css/`, and `js/` into the bucket in the S3 console.

---

## Step 5: Get your website URL

1. In the bucket, go to **Properties** → **Static website hosting**.
2. At the top you’ll see **Bucket website endpoint**, e.g.  
   `http://YOUR-BUCKET-NAME.s3-website-REGION.amazonaws.com`

Open that URL in a browser. You should see the workshop app.

---

## Checklist

- [ ] Bucket created with a unique name  
- [ ] Static website hosting enabled (index + error = `index.html`)  
- [ ] Block public access turned off and bucket policy added  
- [ ] `index.html`, `css/`, and `js/` uploaded  
- [ ] Website endpoint opens and shows the app  

---

## Optional: CloudFront (custom domain + HTTPS)

For a custom domain and HTTPS:

1. Create a **CloudFront distribution**.
2. **Origin domain:** choose your S3 **website endpoint** (e.g. `YOUR-BUCKET-NAME.s3-website-us-east-1.amazonaws.com`), not the bucket’s normal S3 endpoint.
3. Add an **Alternate domain name (CNAME)** and attach a certificate (e.g. from ACM).
4. Use the CloudFront URL or your domain as the app URL.

---

## Troubleshooting

- **403 Forbidden:** Check bucket policy and that “Block public access” is off for this bucket.
- **404 on refresh or deep link:** Error document is set to `index.html` so the app always loads; if you use another error doc, adjust as needed.
- **Wrong region in URL:** Use the exact **Static website hosting** endpoint from the bucket’s **Properties** tab.
