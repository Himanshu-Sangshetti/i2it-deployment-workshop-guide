# AWS Deployment Workshop

A hands-on workshop for deploying a web application on **AWS** using three different approaches: **S3 static hosting**, **AWS Amplify**, and **EC2**. Each option offers a different level of control, governance, and complexity—suitable for different use cases and teams.

---

## What’s in this repo

- **Sample app** – A portfolio-style static site. You’ll deploy this same app using S3, Amplify, and EC2.
- **Step-by-step guides** – One guide per deployment method in `docs/`, so you can follow along or try it yourself after the workshop.

---

## Comparison: S3 vs Amplify vs EC2

| Aspect | S3 Static | Amplify | EC2 |
|--------|-----------|---------|-----|
| **Best for** | Static sites (HTML/CSS/JS), docs, landing pages | Static + JAMstack, CI/CD, preview branches | Full-stack apps, custom runtimes, full control |
| **Governance** | Minimal: bucket + policy | Medium: Amplify app + branch rules | Full: you manage OS, server, firewall |
| **Setup** | Bucket + static website hosting + optional CloudFront | Connect repo, configure build, deploy | Launch instance, install server (e.g. nginx), deploy files |
| **CI/CD** | Manual or your own pipeline | Built-in (Git-based) | Your own (e.g. GitHub Actions, CodeDeploy) |
| **Cost** | Very low (storage + requests) | Low–medium | Higher (instance + storage + data) |
| **SSL** | Via CloudFront or S3 website URL | Managed by Amplify | You configure (e.g. Let’s Encrypt) |

Use **S3** when you only need to serve static files with minimal setup. Use **Amplify** when you want Git-based deploys and previews. Use **EC2** when you need a full server (APIs, custom software, or strict governance).

---

## Prerequisites

- An **AWS account** ([create one](https://aws.amazon.com/free/) if needed).
- **AWS CLI** installed and configured (`aws configure` with access key and region).
- **Git** (to clone this repo and, for Amplify, connect a repository).
- For **EC2**: basic familiarity with SSH and a terminal.

---

## Step-by-step guides

| # | Method | Guide | Summary |
|---|--------|--------|---------|
| 1 | **S3 Static** | [docs/01-S3-STATIC-HOSTING.md](docs/01-S3-STATIC-HOSTING.md) | Create an S3 bucket, enable static website hosting, upload the app, set bucket policy. |
| 2 | **Amplify** | [docs/02-AMPLIFY.md](docs/02-AMPLIFY.md) | Connect a Git repo (or upload this app), configure build if needed, deploy with Amplify. |
| 3 | **EC2** | [docs/03-EC2.md](docs/03-EC2.md) | Launch an EC2 instance, install nginx, upload the app, open HTTP/HTTPS in security group. |

Open the doc for the method you want and follow the steps in order.

---

## Project structure

```
.
├── index.html          # Portfolio landing (hero + three deploy methods)
├── css/
│   └── style.css      # Styles
├── js/
│   └── app.js         # Deployment badge
├── docs/
│   ├── 01-S3-STATIC-HOSTING.md
│   ├── 02-AMPLIFY.md
│   └── 03-EC2.md
└── README.md
```

---

## After the workshop

- Try deploying the same app with **all three** methods and compare the URLs and behavior.
- Optionally add **CloudFront** in front of S3 for custom domain and HTTPS.
- For Amplify, try a **branch** (e.g. `staging`) and see preview URLs.
- For EC2, try **user data** or a small script to automate nginx + app deployment.

---

## License

This project is for educational use as part of the AWS Deployment Workshop.
