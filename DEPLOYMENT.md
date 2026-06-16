# Deploy Your Website to Vercel (Free!)

This guide will help you deploy your personal website to Vercel and get a free public URL like `your-name.vercel.app`.

## Option 1: Deploy via Vercel Website (Easiest - Recommended)

### Step 1: Push to GitHub (if not already done)

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Make your first commit
git commit -m "Initial commit"

# Create a new repository on GitHub.com, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up/login (it's free!)
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect it's a Next.js project
5. Click "Deploy" - that's it! ✨

Your site will be live at: `your-project-name.vercel.app`

## Option 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Deploy

```bash
# From your project directory
cd /Users/Rehansheak/personal-website

# Login to Vercel (opens browser)
vercel login

# Deploy (follow prompts)
vercel

# For production deployment
vercel --prod
```

Your site will be live immediately!

## Custom Domain (Optional - Requires Paid Domain)

If you want a custom domain like `yourname.com`:

1. **Register a domain** (costs ~$10-15/year from providers like):
   - Namecheap
   - Google Domains
   - Cloudflare
   - GoDaddy

2. **Add domain in Vercel**:
   - Go to your project settings → Domains
   - Add your custom domain
   - Update DNS records as instructed by Vercel

## Notes

- ✅ Free hosting is unlimited on Vercel
- ✅ Free SSL certificate included
- ✅ Automatic deployments on git push
- ✅ No credit card required for free tier
- ✅ Subdomain (`*.vercel.app`) is free forever

Your website will automatically update whenever you push changes to your GitHub repository!
