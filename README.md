# Didi Yie - Premium Frozen Meats from Ghana

E-commerce website for Didi Yie frozen meats brand. Built with React + Vite.

## Features
- Product catalog with real product images
- Multi-currency support (GHS, GBP, USD)
- WhatsApp-based ordering system
- Shipping calculator (7 zones including Ghana, UK, USA, Canada)
- Admin panel with password protection
  - Dashboard with order counters, revenue, top products, monthly & seasonal reports
  - Order management (pending → confirmed → delivered / cancelled)
  - Product editor (name, prices, weight, description, active/inactive)
  - Shipping rate editor
- Data persistence via localStorage
- Mobile responsive

## Admin Access
- Click the ⚙️ gear icon in the navigation bar
- Password: `didiyie2026`

## Deployment to Vercel

### Option 1: GitHub + Vercel (Recommended)
1. Create a new GitHub repository
2. Push this project to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/didi-yie-website.git
   git branch -M main
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com) and sign in
4. Click "New Project" → Import your GitHub repo
5. Vercel auto-detects Vite — just click "Deploy"
6. Once deployed, go to Settings → Domains to add your custom domain

### Option 2: Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

## Custom Domain Setup
After deploying, in Vercel dashboard:
1. Go to your project → Settings → Domains
2. Add your domain (e.g., didiyie.com)
3. Follow Vercel's DNS instructions to point your domain

## Local Development
```bash
npm install
npm run dev
```

## WhatsApp Numbers
- Ghana orders: +233 24 402 8171
- UK/International: +44 7300 138450

## Social Media
- Instagram: @didi_yie
- TikTok: @didi_yie
