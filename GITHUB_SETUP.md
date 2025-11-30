# GitHub Setup Guide for Your Project

## Step 1: Create a Repository on GitHub

1. Go to https://github.com/new
2. Enter repository name: `employee-attendance-system`
3. Add description: "A full-stack web application for managing employee attendance with role-based dashboards"
4. Choose visibility: **Public** (or Private if you prefer)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **Create repository**

## Step 2: Add Remote and Push

After creating the repository on GitHub, copy the repository URL and run these commands:

```bash
# Replace USERNAME with your GitHub username
git remote add origin https://github.com/USERNAME/employee-attendance-system.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 3: Verify on GitHub

Visit: https://github.com/USERNAME/employee-attendance-system

You should see all your files and commits!

## 📊 What's Already Committed

- ✅ Backend code (Express API with MongoDB)
- ✅ Frontend code (React + Vite)
- ✅ .gitignore (node_modules, .env, etc. excluded)
- ✅ README.md (Complete documentation)
- ✅ package.json files (All dependencies)

## 🚫 What's NOT Committed (Good!)

- ❌ node_modules/ (excluded by .gitignore)
- ❌ .env files (keep secrets safe!)
- ❌ dist/ builds
- ❌ .DS_Store / system files

## Future Commits

For future changes, use:

```bash
# Stage changes
git add .

# Commit with meaningful message
git commit -m "Add new feature: ..."

# Push to GitHub
git push
```

## 📚 Useful Git Commands

```bash
# Check status
git status

# View changes
git diff

# View commit history
git log

# Create a new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Merge branch
git merge feature/new-feature

# Delete branch
git branch -d feature/new-feature
```

## ⚙️ Configure .gitignore Globally (Optional)

If you want to add backend .env file:

```bash
# Create .env in backend folder
cd backend
echo "PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance-system
JWT_SECRET=your_secret_key" > .env

# It won't be committed because .gitignore excludes .env
```

---

**Need help?** Check GitHub's official documentation: https://docs.github.com/en/github/getting-started-with-github
