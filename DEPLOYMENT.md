# 🚀 Deployment Guide for Adware Simulator

This guide will help you deploy your Adware Simulator project to make it accessible to users worldwide through a hosted link.

## 🌐 Recommended Deployment Options

### 1. **Vercel (Easiest - Recommended)**

**Why Vercel?**
- Created by the Next.js team
- Zero configuration deployment
- Automatic SSL certificates
- Global CDN
- Free tier available
- Perfect for Next.js projects

**Steps to Deploy:**

1. **Prepare for Deployment**
   ```bash
   # Build the project to check for errors
   pnpm build
   
   # Install Vercel CLI (already done)
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```
   - You'll be prompted to sign up/login with GitHub, GitLab, or Bitbucket

3. **Deploy the Project**
   ```bash
   vercel
   ```
   - Follow the prompts:
     - Set up and deploy? **Y**
     - Which scope? Choose your account
     - Link to existing project? **N**
     - Project name: **adware-simulator** (or your preferred name)
     - In which directory is your code located? **.**

4. **Production Deployment**
   ```bash
   vercel --prod
   ```

**Your project will be live at:** `https://adware-simulator-[random-id].vercel.app`

---

### 2. **Netlify (Alternative Option)**

**Steps:**
1. Build the project: `pnpm build`
2. Install Netlify CLI: `npm install -g netlify-cli`
3. Login: `netlify login`
4. Deploy: `netlify deploy --prod --dir=.next`

---

### 3. **GitHub Pages + GitHub Actions (Free)**

**Steps:**
1. Push your code to GitHub
2. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Next.js to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: latest
          
      - name: Install dependencies
        run: pnpm install
        
      - name: Build
        run: pnpm build
        
      - name: Export
        run: pnpm next export
        
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./out
```

---

### 4. **Railway (Modern Alternative)**

**Steps:**
1. Install Railway CLI: `npm install -g @railway/cli`
2. Login: `railway login`
3. Initialize: `railway init`
4. Deploy: `railway up`

---

## 🛠️ Pre-Deployment Checklist

- [x] ✅ Project builds successfully (`pnpm build`)
- [x] ✅ All routes work properly (no 404 errors)
- [x] ✅ Environment variables configured (if any)
- [x] ✅ Package.json updated with proper name
- [x] ✅ README.md is comprehensive
- [x] ✅ .gitignore file is present

## 🔧 Configuration Files Added

### `vercel.json`
```json
{
  "name": "adware-simulator",
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/$1"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}
```

## 🌍 After Deployment

Once deployed, your users can access your Adware Simulator by:

1. **Clicking the hosted link** (e.g., `https://adware-simulator.vercel.app`)
2. **Sharing the URL** with students, colleagues, or anyone interested in cybersecurity education
3. **Bookmarking** for easy access

## 📊 Expected Performance

- **Load Time**: < 2 seconds globally
- **Availability**: 99.9% uptime
- **Global Access**: Available worldwide
- **Mobile Friendly**: Responsive design works on all devices

## 🔒 Security Considerations

- ✅ HTTPS enabled by default
- ✅ Educational content only (no real security threats)
- ✅ Safe for public access
- ✅ No sensitive data collection

## 📈 Monitoring & Analytics

Consider adding:
- **Vercel Analytics** (free tier available)
- **Google Analytics** for usage tracking
- **Hotjar** for user behavior insights

## 🚀 Quick Deploy Command

For the fastest deployment with Vercel:

```bash
# One-time setup
npm install -g vercel
vercel login

# Deploy (run this in your project directory)
vercel --prod
```

## 📝 Custom Domain (Optional)

To use your own domain:
1. Deploy to Vercel first
2. Go to Vercel Dashboard → Your Project → Settings → Domains
3. Add your custom domain
4. Update DNS records as instructed

---

**🎉 Congratulations!** Your Adware Simulator will be accessible to users worldwide through a professional hosted link!
