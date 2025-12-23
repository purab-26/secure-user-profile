# GitHub Repository Setup Guide

## Step 1: Create a New Repository on GitHub

1. Go to https://github.com/new
2. **Repository name**: `secure-user-profile` (or any name you prefer)
3. **Description**: "Secure User Profile & Access Control System - Full-stack app with JWT auth and encrypted data storage"
4. **Visibility**: Choose Public or Private
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **"Create repository"**

## Step 2: Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
cd "c:\Users\ACER\Desktop\Purab Nitin Sawant"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

**Replace:**
- `YOUR_USERNAME` with your GitHub username
- `YOUR_REPO_NAME` with the repository name you created

## Step 3: Push Your Code

Run the commands above to push your code to GitHub.

---

## Alternative: Using GitHub CLI (if installed)

If you have GitHub CLI installed:

```bash
gh repo create secure-user-profile --public --source=. --remote=origin --push
```

---

## What's Included in Your Repository

✅ All source code (backend & frontend)
✅ README.md with project documentation
✅ .gitignore (excludes .env, node_modules, etc.)
✅ .env.example (template for environment variables)
✅ Tests
✅ Setup documentation

## What's NOT Included (for security)

❌ .env files (contains sensitive credentials)
❌ node_modules (dependencies)
❌ Build files

---

## After Pushing

Your repository will be live on GitHub! Others can:
- Clone your repository
- See your code
- Contribute (if public)
- Use it as a portfolio project

