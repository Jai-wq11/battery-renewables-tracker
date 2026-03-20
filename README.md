# 🔋 Battery & Renewable Energy Tracker

A comprehensive web-based dashboard for monitoring battery price forecasts and renewable energy investment opportunities in APAC markets.

## 🎯 Features

- **Battery Price Tracker**: Real-time lithium-ion battery pack prices, commodity prices (lithium, cobalt, nickel), and key manufacturers
- **APAC Renewable Energy Opportunities**: Solar, wind, and battery storage projects across Australia, Japan, South Korea, India, China, and Southeast Asia
- **Investment Signals**: ETF tracking (TAN, ICLN, LIT, REMX), key stocks, funding rounds, and policy changes
- **News Feed**: Auto-updated news on battery technology, renewable deals, and policy changes
- **Market Filters**: Filter by country/market and signal strength (opportunity/watch/risk)
- **Mobile-Friendly**: Responsive design works on all devices

## 🚀 Quick Start

### View the Dashboard

1. Open the dashboard in your browser:
   ```bash
   open /Users/ty/.openclaw/workspace/battery-renewables-tracker/index.html
   ```

2. The dashboard includes sample data and works immediately without any setup!

### Auto-Refresh Data

The dashboard automatically:
- Loads the latest data on page load
- Displays color-coded investment signals (green/yellow/red)
- Filters content by market and signal strength
- Updates timestamps for data freshness

## 📊 Data Updates

### Manual Data Fetch

Run the data fetcher to update market information:

```bash
cd /Users/ty/.openclaw/workspace/battery-renewables-tracker
./fetch-data.js
```

This creates `data/market-data.json` with latest stock and commodity prices.

### Market Intelligence Scan

Run the market scanner to find latest news and developments:

```bash
# Shell version (basic)
/Users/ty/.openclaw/workspace/scripts/battery-renewables-scan.sh

# Enhanced JavaScript version (recommended)
/Users/ty/.openclaw/workspace/scripts/battery-renewables-scan-enhanced.js
```

This updates `data/latest-scan.json` with:
- Latest battery price news and forecasts
- APAC renewable energy deals and projects
- Government policy changes and subsidies
- Manufacturer announcements
- Commodity price movements

## ⏰ Automated Updates with OpenClaw Cron

Set up automatic scans using OpenClaw's cron functionality:

```bash
# Scan every 6 hours for market updates
openclaw cron add "0 */6 * * *" \
  --name "battery-renewables-scan" \
  --command "/Users/ty/.openclaw/workspace/scripts/battery-renewables-scan-enhanced.js"

# Check status
openclaw cron list

# View logs
openclaw cron logs battery-renewables-scan
```

### Recommended Schedule

- **Market Scan**: Every 6 hours (6am, 12pm, 6pm, 12am)
- **Data Fetch**: Every 2 hours during market hours

```bash
# Market intelligence scan (every 6 hours)
openclaw cron add "0 */6 * * *" \
  --name "battery-scan" \
  --command "/Users/ty/.openclaw/workspace/scripts/battery-renewables-scan-enhanced.js"

# Market data fetch (every 2 hours, 9am-5pm)
openclaw cron add "0 9-17/2 * * *" \
  --name "market-data-fetch" \
  --command "/Users/ty/.openclaw/workspace/battery-renewables-tracker/fetch-data.js"
```

## 📁 Project Structure

```
battery-renewables-tracker/
├── index.html                  # Main dashboard (single file, dark theme)
├── fetch-data.js              # Market data fetcher (stocks, commodities)
├── data/
│   ├── latest-scan.json       # Latest market scan results
│   └── market-data.json       # Stock and commodity data
└── README.md                  # This file

scripts/
├── battery-renewables-scan.sh           # Shell-based market scanner
└── battery-renewables-scan-enhanced.js  # Enhanced scanner with intelligence
```

## 🎨 Dashboard Sections

### 1. Battery Price Tracker
- Lithium-ion battery pack prices (current + forecast)
- Commodity prices: lithium, cobalt, nickel
- Key manufacturers: CATL, BYD, LG, Samsung SDI, Panasonic
- Market share and capacity data

### 2. Investment Signals
- **ETFs**: TAN (Solar), ICLN (Clean Energy), LIT (Lithium), REMX (Rare Earth)
- **Stocks**: ALB, CATL, LG Energy, Enphase, and more
- Real-time prices and changes
- Color-coded signals for investment opportunities

### 3. APAC Renewable Energy Opportunities
- Major solar, wind, and storage projects
- Project capacity, investment size, and status
- Filterable by country and signal
- Links to source information

### 4. News Feed
- Latest developments in battery technology
- APAC renewable energy deals
- Government policy changes and subsidies
- Auto-categorized by market and signal strength

## 🎯 Signal System

The dashboard uses a three-tier signal system:

- **🟢 GREEN (Opportunity)**: Investment opportunities, growth signals, positive developments
- **🟡 YELLOW (Watch)**: Neutral developments, market adjustments, monitoring required
- **🔴 RED (Risk)**: Concerns, delays, market risks, regulatory issues

Signals are automatically determined based on:
- Price movements and trends
- News sentiment analysis
- Policy developments
- Supply/demand dynamics

## 🔧 Customization

### Adding New Data Sources

Edit `fetch-data.js` to add new API sources:

```javascript
// Example: Add a new commodity
async function fetchNewCommodity() {
    // Your API call here
    return { price, change, unit };
}
```

### Customizing Search Topics

Edit `battery-renewables-scan-enhanced.js` to modify search queries:

```javascript
const searchTopics = [
    {
        query: 'your custom search query',
        category: 'your-category',
        market: 'target-market'
    }
    // Add more topics...
];
```

### Styling

All CSS is embedded in `index.html`. Modify the `<style>` section to customize:
- Color scheme (currently dark blue/teal theme)
- Layout and spacing
- Mobile responsiveness

## 📱 Mobile Usage

The dashboard is fully responsive and works on:
- Desktop browsers (Chrome, Safari, Firefox, Edge)
- Tablets (iPad, Android tablets)
- Mobile phones (iOS, Android)

No installation required - just open `index.html` in any browser!

## 🔒 Data Privacy

- All data is processed locally or saved to your workspace
- No external tracking or analytics
- Data files are stored in `data/` directory
- Safe for sensitive investment research

## 🛠️ Troubleshooting

### Dashboard shows old data
1. Check if `data/latest-scan.json` exists and is recent
2. Run the scan script manually: `./scripts/battery-renewables-scan-enhanced.js`
3. Click "Refresh Data" button in the dashboard

### Scripts not executable
```bash
chmod +x /Users/ty/.openclaw/workspace/scripts/battery-renewables-scan*.{sh,js}
chmod +x /Users/ty/.openclaw/workspace/battery-renewables-tracker/fetch-data.js
```

### Missing dependencies
All scripts use Node.js built-ins only - no npm packages required!

## 📈 Data Sources (Recommended)

For production use, integrate these free/freemium APIs:

- **Stock Data**: Yahoo Finance, Alpha Vantage, Finnhub
- **Commodities**: Quandl, Trading Economics, Investing.com
- **News**: NewsAPI, Brave Search API (via OpenClaw)
- **Crypto/Commodities**: CoinGecko, CryptoCompare

## 🤝 Contributing

This dashboard is part of your OpenClaw workspace. Customize freely:

1. Add new markets or regions
2. Integrate additional data sources
3. Enhance the UI with charts (Chart.js, D3.js)
4. Add export functionality (CSV, PDF)
5. Create alerts for specific signals

## 📝 License

Personal use within your OpenClaw workspace.

---

**Built with**: HTML5, CSS3, Vanilla JavaScript  
**Theme**: Dark mode with blue/teal accents  
**Compatibility**: All modern browsers  
**Last Updated**: 2026-03-20
