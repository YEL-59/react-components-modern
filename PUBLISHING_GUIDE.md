# 📦 How to Publish Your NPM Package

## 🚀 Step-by-Step Publishing Guide

### Step 1: Prepare Your Package

First, make sure your package is ready:

```bash
# Install dependencies
npm install

# Build your package
npm run build

# Test that everything works
npm test
```

### Step 2: Setup GitHub Repository

1. **Create a new repository on GitHub:**
   - Go to [github.com](https://github.com)
   - Click "New repository"
   - Name it (e.g., `react-components-library`)
   - Make it public
   - Don't initialize with README (you already have one)

2. **Connect your local project to GitHub:**

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Make your first commit
git commit -m "Initial commit: Modern React Components Library"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Update package.json for Publishing

Update your `package.json` with the correct information:

```json
{
  "name": "@your-username/react-components",
  "version": "1.0.0",
  "description": "A modern React component library with Zod, React Query, React Hook Form, and Shadcn/ui",
  "main": "dist/index.js",
  "module": "dist/index.esm.js",
  "types": "dist/index.d.ts",
  "files": [
    "dist",
    "README.md",
    "SETUP_GUIDE.md"
  ],
  "repository": {
    "type": "git",
    "url": "https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git"
  },
  "homepage": "https://github.com/YOUR_USERNAME/YOUR_REPO_NAME#readme",
  "bugs": {
    "url": "https://github.com/YOUR_USERNAME/YOUR_REPO_NAME/issues"
  },
  "author": "Your Name <your.email@example.com>",
  "license": "MIT",
  "keywords": [
    "react",
    "components",
    "ui",
    "library",
    "typescript",
    "zod",
    "react-query",
    "react-hook-form",
    "shadcn",
    "tailwind"
  ]
}
```

### Step 4: Login to NPM

```bash
# Login to NPM (you'll need your NPM account)
npm login

# Check if you're logged in
npm whoami
```

### Step 5: Publish to NPM

```bash
# Build your package first
npm run build

# Check what files will be published
npm pack --dry-run

# Publish your package
npm publish --access public
```

**Note:** If you're using a scoped package name (like `@your-username/package-name`), you need the `--access public` flag for the first publish.

### Step 6: Create a Release on GitHub

1. Go to your GitHub repository
2. Click "Releases" → "Create a new release"
3. Tag version: `v1.0.0`
4. Release title: `v1.0.0 - Initial Release`
5. Description: Copy from your README or write a summary
6. Click "Publish release"

## 🔄 Updating Your Package

### For Bug Fixes (Patch)
```bash
# Make your changes, then:
npm version patch  # 1.0.0 → 1.0.1
git push --follow-tags
npm publish
```

### For New Features (Minor)
```bash
npm version minor  # 1.0.0 → 1.1.0
git push --follow-tags
npm publish
```

### For Breaking Changes (Major)
```bash
npm version major  # 1.0.0 → 2.0.0
git push --follow-tags
npm publish
```

## 📝 Pre-Publish Checklist

- [ ] Package builds successfully (`npm run build`)
- [ ] Tests pass (`npm test`)
- [ ] README.md is complete and helpful
- [ ] SETUP_GUIDE.md has clear instructions
- [ ] package.json has correct info (name, version, repository)
- [ ] .gitignore excludes node_modules and dist
- [ ] License is included
- [ ] Keywords are relevant for discovery

## 🎯 Quick Commands Summary

```bash
# 1. Setup GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main

# 2. Build and publish
npm run build
npm login
npm publish --access public

# 3. Update versions
npm version patch    # Bug fixes
npm version minor    # New features  
npm version major    # Breaking changes
git push --follow-tags
npm publish
```

## 🔍 Verify Your Package

After publishing, check:

1. **NPM Registry:** Visit `https://www.npmjs.com/package/@your-username/package-name`
2. **Installation Test:** 
   ```bash
   # In a new project
   npm install @your-username/package-name
   ```
3. **Import Test:**
   ```jsx
   import { Button } from '@your-username/package-name'
   ```

## 🚨 Troubleshooting

### Common Issues:

**1. Package name already exists:**
- Change the name in package.json
- Use a scoped name: `@your-username/package-name`

**2. Build fails:**
- Check your rollup.config.js
- Ensure all dependencies are installed
- Fix any TypeScript errors

**3. Can't publish:**
- Make sure you're logged in: `npm whoami`
- Check if you have publish permissions
- Use `--access public` for scoped packages

**4. Files missing in published package:**
- Check the "files" array in package.json
- Use `npm pack --dry-run` to preview

## 🎉 Success!

Once published, your package will be available to everyone:

```bash
npm install @your-username/react-components
```

And they can use it like:

```jsx
import { 
  Button, 
  LoginForm, 
  useAuth,
  QueryProvider 
} from '@your-username/react-components'
```

## 📈 Promotion Tips

1. **Add badges to README:**
   ```markdown
   ![npm version](https://badge.fury.io/js/@your-username%2Fpackage-name.svg)
   ![downloads](https://img.shields.io/npm/dm/@your-username/package-name.svg)
   ```

2. **Share on social media:**
   - Twitter with #ReactJS #NPM hashtags
   - LinkedIn with your network
   - Dev.to with a detailed article

3. **Submit to directories:**
   - [Awesome React Components](https://github.com/brillout/awesome-react-components)
   - [React.parts](https://react.parts/)

4. **Create examples:**
   - CodeSandbox demos
   - Storybook documentation
   - Live demo website

Your modern React component library is now ready for the world! 🚀
