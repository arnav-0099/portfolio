# 🚀 Arnav Saini - Personal Portfolio Website

A dynamic personal portfolio website for **Arnav Saini** (Computer Science Engineer at Lovely Professional University), inspired by [soumyajit.vercel.app](https://soumyajit.vercel.app/) and [hamishw.com](https://hamishw.com/).

---

## ✨ Features

- 🌌 **Interactive Starfield & Particle Constellation Background:** High-performance HTML5 Canvas simulation with smooth mouse interaction.
- ⚡ **Dynamic Typewriter:** Animated rotating headlines for your key titles (Computer Science Engineer, Full-Stack Developer, IoT Enthusiast, Cybersecurity Advocate).
- 🎨 **4 Visual Themes:** 1-click theme switcher with Cosmic Violet (Soumyajit style), Sleek Onyx (Hamish style), Cyberpunk Neon, and Emerald Matrix.
- 🎴 **Dynamic Interactive Project Cards:**
  - Category filters: Web Development, IoT & Hardware, Cybersecurity, Cloud.
  - Interactive project detail modals with tech stack pills.
- 🛠️ **Live In-Browser Simulators:**
  1. **ESP32 Smart Energy Meter:** Real-time voltage/current sliders, theft detection toggle, buzzer/LED warning animation, and Blynk IoT cloud telemetry sync.
  2. **Personal Analytics Dashboard:** Interactive data filters and live Canvas charts.
  3. **CyberSmart 5-Domain Validator:** Interactive cybersecurity readiness checklist based on your CDP training.
- 🖼️ **Personal Photo Manager:**
  - Interactive in-browser photo customizer with instant preview & localStorage persistence.
  - Drop your photo file as `assets/images/profile.jpg` or `assets/images/profile.png` for permanent deployment.
- 🎓 **Interactive Education Timeline:** Showcasing Lovely Professional University (7.98 CGPA), Greenland Public School (72%), and Little Flower Convent (87.20%).
- 📜 **Certifications & Milestones Showcase:** Accredited credentials from Coursera, Infosys, and WNS CyberSmart.
- 📬 **Interactive Contact Form & Direct Emailing:** Client-side validation, direct mailto fallback, and 1-click clipboard copy.
- 📄 **Interactive Resume Modal & Printable View:** Direct viewing with print-to-PDF support.
- 🚀 **100% Vercel-Ready:** Zero-build-step static architecture with `vercel.json` security headers and fast CDN caching.

---

## 📁 Directory Structure

```
arnav-saini-portfolio/
├── index.html                  # Main homepage
├── vercel.json                 # Vercel deployment configuration & caching
├── package.json                # Project metadata
├── README.md                   # Documentation & deployment guide
├── css/
│   ├── style.css               # Core styling, glassmorphism, responsive grid
│   ├── animations.css          # Keyframes, glow effects, floating badges
│   └── themes.css              # 4 Color themes (Cosmic, Onyx, Cyberpunk, Emerald)
├── js/
│   ├── data.js                 # Central structured data source (CV information)
│   ├── particles.js            # Interactive particle canvas network
│   ├── typewriter.js           # Dynamic typewriter hero animation
│   ├── renderer.js             # Dynamic DOM rendering & category filtering
│   ├── interactive-demos.js    # ESP32 Energy Meter & Analytics simulators
│   ├── photo-manager.js        # Live photo upload & preview manager
│   └── main.js                 # Global navigation, theme switcher, contact form
└── assets/
    └── images/
        └── profile-avatar.svg  # High-resolution vector profile avatar
```

---

## ⚡ How to Run Locally

You can test the website immediately on your computer:

```bash
# Using Python
python -m http.server 3000
```
Then open `http://localhost:3000` in your web browser.

---

## 🚀 How to Deploy to Vercel in 1 Minute (Free)

### Method 1: Via GitHub (Recommended)
1. Initialize Git in the project folder and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of personal portfolio"
   git branch -M main
   git remote add origin https://github.com/arnav-0099/portfolio.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com/) and click **"Add New Project"**.
3. Import your `portfolio` repository.
4. Click **"Deploy"** (Vercel automatically detects the static website).
5. Done! Your portfolio will be live at `https://your-name.vercel.app`.

### Method 2: Via Vercel CLI (Instant)
1. Open PowerShell / Terminal in the `arnav-saini-portfolio` folder.
2. Run:
   ```bash
   npx vercel
   ```
3. Follow the quick prompts and your portfolio will be deployed instantly!

---

## 🖼️ How to Add Your Personal Photo

1. **Option A (In-Browser Live Test):** Click the **"Change Photo"** button or camera icon on the avatar in the portfolio to upload/drop your photo. It will update immediately and remember your choice.
2. **Option B (Permanent File):** Copy your photo file into `assets/images/` and name it `profile.jpg` (or `profile.png`). It is automatically wired to display seamlessly!

---

## 🛠️ Customization

All your portfolio data (projects, skills, education, contact info, bio, stats) is centrally managed in **`js/data.js`**. Whenever you add a new project or certification, simply add an entry to `data.js` and the portfolio will update automatically!
