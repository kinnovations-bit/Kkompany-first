# K Kompany Website

AI-powered digital marketing agency website built with Next.js 15.

## Tech Stack
- **Next.js 15** — App Router
- **TypeScript** — Type safety
- **Tailwind CSS** — Styling
- **Framer Motion** — Animations
- **EmailJS** — Contact form
- **Vercel** — Hosting

---

## 🚀 Deployment Guide (Step by Step)

### Step 1 — Set up EmailJS
1. Go to [emailjs.com](https://www.emailjs.com/) and create a free account
2. Click **Add New Service** → choose Gmail or your GoDaddy email
3. Click **Email Templates** → **Create New Template**
4. Set template variables: `{{from_name}}`, `{{from_email}}`, `{{phone}}`, `{{service}}`, `{{message}}`
5. Set **To Email**: `contactus@kkompany.in`
6. Note down: Service ID, Template ID, Public Key

### Step 2 — Set up Environment Variables
Create a `.env.local` file in the project root:
```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

### Step 3 — Push to GitHub
```bash
# In your project folder
git init
git add .
git commit -m "Initial commit — K Kompany website"
git branch -M main
git remote add origin https://github.com/kinnovations-bit/kkompany-website.git
git push -u origin main
```

### Step 4 — Deploy to Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **Add New Project**
3. Import your `kkompany-website` repository
4. Add Environment Variables (from Step 2)
5. Click **Deploy** 🚀

### Step 5 — Connect kkompany.in Domain
1. In Vercel project → **Settings** → **Domains**
2. Add `kkompany.in` and `www.kkompany.in`
3. Vercel will show you DNS records to add
4. Go to **GoDaddy** → **DNS Management** for kkompany.in
5. Add the records Vercel shows you (A record and CNAME)
6. Wait 15-30 minutes for DNS propagation
7. Your site is live at kkompany.in ✅

---

## 💻 Local Development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## 📦 Build for Production
```bash
npm run build
npm start
```

---

## 📁 Project Structure
```
kkompany/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Home page
│   ├── robots.ts           # SEO robots
│   └── sitemap.ts          # SEO sitemap
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Navigation
│   │   └── Footer.tsx      # Footer
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── TickerSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── WhyUsSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── WorkSection.tsx
│   │   ├── ProcessSection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── ClientsSection.tsx
│   │   ├── BlogSection.tsx
│   │   ├── CtaSection.tsx
│   │   └── ContactSection.tsx
│   └── ui/
│       ├── Cursor.tsx
│       ├── WhatsAppButton.tsx
│       ├── SectionLabel.tsx
│       └── RevealWrapper.tsx
├── lib/
│   └── constants.ts        # All content data
├── types/
│   └── index.ts            # TypeScript types
├── utils/
│   └── cn.ts               # Class utility
├── hooks/
│   ├── useScrollReveal.ts
│   └── useCursor.ts
├── styles/
│   └── globals.css
└── public/
    └── images/             # All website images
```

---

## ✅ Features
- Pixel-perfect recreation of approved design
- Mobile responsive (all screen sizes)
- Light mode forced (no dark mode issues)
- Custom orange cursor
- Smooth Framer Motion animations
- Scroll reveal on all sections
- EmailJS contact form → contactus@kkompany.in
- SEO optimized (metadata, OG tags, sitemap, robots)
- Security headers
- WhatsApp floating button
- Animated ticker, logo strip
- All real client images embedded

---

## 📞 Support
contactus@kkompany.in | +91 93840 12342
