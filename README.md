# Ranking.lk — Standalone Public Website (HTML / CSS / JS)

This directory contains the completely extracted and standalone frontend of the **Ranking.lk** public website. It has **no backend or database dependencies** and can be hosted directly on any static web server (Apache, Nginx, Netlify, Vercel, GitHub Pages, Firebase Hosting, Cloudflare Pages, or standard cPanel shared hosting).

---

## 📁 Directory Structure

```
public_site/
├── index.html            # Complete Home Page with Carousel, Features, Streams, Stats, News & CTA
├── students.html         # Students Page (Ranks, Challenge Intro, AI Weakness Diagnostic Preview)
├── how-it-works.html     # Detailed 6-Step Growth Loop & Workflow Explanation
├── leaderboards.html     # Interactive Leaderboard with Grade, Subject, Province & Search Filters
├── packages.html         # Subscription & Pricing Plans with features and pricing breakdown
├── parents.html          # Parents Overview & Child Growth Tracking
├── rewards.html          # King of the Month, Trophies, Medals & Cash Prizes
├── contact.html          # Contact Page with Phone, Email, Office Address & Working Query Form
├── assets/
│   ├── css/
│   │   └── style.css     # Master stylesheet, animations, keyframes, scrollbars
│   ├── js/
│   │   └── main.js       # Mobile navigation, carousel slider, dropdowns, table filter simulator
│   └── images/           # Logos, badges, and project assets
└── README.md             # Documentation
```

---

## 🚀 How to Run Locally

### Option 1: Open Directly in Any Web Browser
Simply double-click `index.html` or drag and drop it into Chrome, Edge, Firefox, or Safari.

### Option 2: Run with VS Code Live Server
1. Open the `public_site/` folder in Visual Studio Code.
2. Right-click `index.html` and click **"Open with Live Server"**.

### Option 3: Run with Python Built-in Server
Open your terminal in the `public_site/` directory and run:
```bash
python -m http.server 8000
```
Then visit: `http://localhost:8000`

### Option 4: Run with PHP Built-in Server
```bash
php -S localhost:8000
```

---

## 🌐 Deploying to Production

You can drag and drop this entire `public_site/` folder directly into:
1. **cPanel File Manager** -> `public_html/`
2. **Netlify Drop** (drag and drop the folder)
3. **Vercel** / **Cloudflare Pages** / **GitHub Pages**
