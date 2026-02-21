# 💹 WealthUp Dashboard

A financial wellness dashboard built with **Next.js** + **Tailwind CSS**.

![WealthUp Dashboard](https://img.shields.io/badge/Next.js-14-black?logo=next.js) ![Tailwind](https://img.shields.io/badge/Tailwind-3.0-38bdf8?logo=tailwind-css)

## ✨ Features

- 📊 **Animated WealthUp Score Gauge** — SVG half-circle with smooth fill animation
- 🎯 **Financial Independence Age** — Current trajectory vs your potential
- 📈 **Score Breakdown** — 6-category progress bars (Emergency Funds, Liquidity, Investments, etc.)
- 🗺️ **Personalized Roadmap** — 3-step journey with locked/unlocked states
- 💰 **Fund Recommendations** — Interactive fund selector with amount picker
- 📱 **Responsive Design** — Works on mobile & desktop

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/wealthup.git
cd wealthup
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
wealthup/
├── components/
│   ├── ScoreGauge.js        # Animated SVG gauge
│   ├── FinancialAge.js      # Age comparison card
│   ├── ScoreBreakdown.js    # 6-category progress bars
│   ├── RoadmapSteps.js      # 3-step roadmap
│   └── FundCard.js          # Fund pill component
├── pages/
│   ├── _app.js
│   └── index.js             # Main dashboard
├── styles/
│   └── globals.css
├── tailwind.config.js
└── package.json
```

## 🛠️ Tech Stack

- **Next.js 14** — React framework
- **Tailwind CSS** — Utility-first styling
- **Google Fonts** — Inter + Poppins
- **SVG Animations** — Pure CSS gauge animation

## 📦 Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/wealthup)

```bash
npm i -g vercel
vercel
```
