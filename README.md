# StockPulse - Stock Ticker Web Application

A full-stack Stock Ticker Web Application built with **Next.js (App Router)**, **Tailwind CSS**, and **TypeScript**.

## Features

- **Modular Dashboard Architecture**: Sidebar navigation with quick-access watchlists, top header with live update timestamps, and main metrics dashboard.
- **Backend API Route**: `/api/stock?symbol=TICKER` endpoint retrieving quotes, daily high/low, change metrics, and 7-day historical prices with fallback resiliency.
- **Search & Tracking**: Dynamic search input supporting ticker symbols (defaulting to `GOOGL`), uppercase transformation, and popular quick-pick chips.
- **Key Metrics Display**: Cards displaying Current Price, Daily Change & %, 24h High/Low, Volume, and Market Capitalization.
- **Interactive 7-Day Chart**: Recharts-powered SVG area/line graph with smooth curves, gradient shading, and custom formatted tooltips.
- **Graceful Error Handling**: Non-blocking warning banner displaying clear error explanations and quick-switch suggestions when invalid tickers are entered.

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
npm start
```
