# Naresh Store - Multi-Subdomain Landing Pages

Beautiful, modern landing pages for naresh.store with custom subdomain routing on Vercel.

## 🚀 Features

- **4 Stunning Landing Pages**
  - Main site: `naresh.store`
  - App page: `app.naresh.store`
  - Pricing page: `pricing.naresh.store`
  - India-specific: `india.naresh.store`

- **Modern Design**
  - ✨ Glassmorphism effects
  - 🎨 Vibrant gradients
  - 🌊 Smooth animations
  - 📱 Fully responsive
  - 🎯 Premium typography (Google Fonts: Inter & Outfit)

- **SEO Optimized**
  - Meta tags for all pages
  - Open Graph support
  - Twitter Cards
  - Optimized for search engines

- **Subdomain Routing**
  - Automatic routing via `vercel.json`
  - Wildcard subdomain support
  - Easy to add new subdomains

## 📋 Prerequisites

- Node.js 18.0 or higher
- npm or yarn
- Vercel account
- Domain registered on Namecheap (or any DNS provider)

## 🛠️ Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Visit `http://localhost:3000` for the main page
   - All pages are accessible at:
     - `/` - Main landing page
     - `/app` - App page
     - `/pricing` - Pricing page
     - `/india` - India page

## 🌐 Deployment to Vercel

### Step 1: Deploy to Vercel

```bash
# Install Vercel CLI (if not installed)
npm install -g vercel

# Deploy
vercel

# For production
vercel --prod
```

Or push to GitHub and import the project in Vercel Dashboard.

### Step 2: Add Domains in Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Go to **Settings** → **Domains**
4. Add the following domains:
   - `naresh.store`
   - `app.naresh.store`
   - `pricing.naresh.store`
   - `india.naresh.store`

Vercel will show DNS instructions for each domain.

### Step 3: Configure DNS in Namecheap

1. Login to [Namecheap](https://www.namecheap.com/)
2. Go to **Domain List** → Click **Manage** on your domain
3. Open **Advanced DNS** tab
4. Delete all existing A/CNAME records (except email records if you use them)

5. **Add these DNS records:**

   **Root Domain:**
   ```
   Type: A Record
   Host: @
   Value: 76.76.21.21
   TTL: Automatic
   ```

   **Subdomains (add one CNAME per subdomain):**
   ```
   Type: CNAME
   Host: app
   Value: cname.vercel-dns.com
   TTL: Automatic
   ```

   ```
   Type: CNAME
   Host: pricing
   Value: cname.vercel-dns.com
   TTL: Automatic
   ```

   ```
   Type: CNAME
   Host: india
   Value: cname.vercel-dns.com
   TTL: Automatic
   ```

   **Wildcard (for unlimited future subdomains):**
   ```
   Type: CNAME
   Host: *
   Value: cname.vercel-dns.com
   TTL: Automatic
   ```

6. **Save all records**

### Step 4: Wait for DNS Propagation

DNS changes can take 5-30 minutes (sometimes up to 2 hours). You can check propagation status:
- In Vercel Dashboard: Click "Refresh" on the Domains page
- Using online tools: [whatsmydns.net](https://www.whatsmydns.net/)

### Step 5: Verify Deployment

Visit these URLs to confirm everything works:
- `https://naresh.store`
- `https://app.naresh.store`
- `https://pricing.naresh.store`
- `https://india.naresh.store`

## 🎨 Customization

### Adding New Pages

1. Create a new file in `/pages/`, e.g., `pages/new-page.tsx`
2. Add routing in `vercel.json`:
   ```json
   {
     "source": "/",
     "has": [{ "type": "host", "value": "new.naresh.store" }],
     "destination": "/new-page"
   }
   ```
3. Add DNS record in Namecheap:
   ```
   Type: CNAME
   Host: new
   Value: cname.vercel-dns.com
   ```

### Modifying Styles

- Global styles: `styles/globals.css`
- Component-specific: JSX `<style jsx>` blocks in each component
- Design tokens: CSS custom properties in `globals.css`

### SEO Customization

Edit the `SEOHead` component props in each page to customize:
- Page titles
- Meta descriptions
- Keywords
- Open Graph images

## 📁 Project Structure

```
/
├── components/
│   ├── SEOHead.tsx       # SEO meta tags component
│   ├── Hero.tsx          # Hero section component
│   └── FeatureCard.tsx   # Feature card component
├── pages/
│   ├── _app.tsx          # Next.js App wrapper
│   ├── _document.tsx     # HTML document structure
│   ├── index.tsx         # Main landing page
│   ├── app.tsx           # App subdomain page
│   ├── pricing.tsx       # Pricing subdomain page
│   └── india.tsx         # India subdomain page
├── styles/
│   └── globals.css       # Global styles & design system
├── vercel.json           # Subdomain routing config
├── package.json          # Dependencies
└── tsconfig.json         # TypeScript config
```

## 🔧 Technologies Used

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** CSS (Glassmorphism, CSS Variables)
- **Fonts:** Google Fonts (Inter, Outfit)
- **Hosting:** Vercel
- **DNS:** Namecheap (or any DNS provider)

## 🐛 Troubleshooting

### Subdomain not working?
1. Wait 15-30 minutes for DNS propagation
2. Click "Refresh" in Vercel Domains page
3. Check for typos in DNS records
4. Verify CNAME value is exactly `cname.vercel-dns.com`

### Build errors?
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

### SSL certificate issues?
Vercel automatically provisions SSL certificates. If you see SSL errors:
1. Wait 24-48 hours for certificate issuance
2. Ensure DNS records are correct
3. Contact Vercel support if issue persists

## 📝 License

MIT License - feel free to use this for your own projects!

## 🤝 Support

For questions or issues:
- Check the troubleshooting section above
- Review Vercel's [custom domain documentation](https://vercel.com/docs/concepts/projects/domains)
- Contact support if needed

---

Built with ❤️ for the Indian market and beyond
