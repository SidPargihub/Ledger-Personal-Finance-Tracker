# Ledger — Effortlessly Brilliant

> Brilliantly simple finances. Track every rupee — income, expenses, investments, and savings — in one beautifully crafted app. Powered by a live MySQL backend, intelligent auto-categorisation, and a future value projection engine. Your money, effortlessly organised.

---

## Features

- **Dashboard** — Live summary of income, expenses, available cash, and total invested. Includes portfolio allocation chart, recent activity feed, and spending breakdown by category.
- **Income & Expenses** — Log transactions with smart auto-categorisation that detects keywords (Swiggy → Food, Uber → Transport, Netflix → Entertainment).
- **Investments** — Track stocks, mutual funds, ETFs, FDs, bonds, and gold. Auto-calculates investment amount from quantity × buy price. Growth rate field adapts intelligently per asset class.
- **Future Value Projection** — Project any individual holding or your entire portfolio over a custom duration. Shows year-by-year growth table, blended CAGR, and per-holding breakdown.
- **Savings Goals** — Set targets and track progress with animated progress bars.
- **Budget & Goals** — Set a monthly spending limit with real-time alerts and a visual usage meter.
- **Tax Estimator** — Estimates tax liability under India's New Regime FY 2025-26 with standard deduction and rebate applied automatically.
- **Transaction History** — Search, filter by month, export to CSV, or clear all records.
- **Persistent Storage** — All data saved to MySQL via a REST API. Nothing is lost between sessions.

---

## Tech Stack

| Layer     | Technology            |
|-----------|-----------------------|
| Frontend  | HTML, CSS, Vanilla JS |
| Backend   | Node.js + Express     |
| Database  | MySQL 8               |
| ORM/Query | mysql2 (promise)      |
| Config    | dotenv                |

---

## Project Structure

```
ledger-app/
├── ledger.html        # Frontend — single-page application
├── server.js          # Backend — Express REST API
├── package.json       # Node dependencies
├── .env               # Local environment config (not committed)
└── ledger_schema.sql  # MySQL schema setup script
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v14 or higher
- [MySQL](https://dev.mysql.com/downloads/mysql/) 8.x
- [MySQL Workbench](https://dev.mysql.com/downloads/workbench/) (optional, for visual DB management)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ledger-app.git
cd ledger-app
```

### 2. Set up the database

Open MySQL Workbench (or any MySQL client), connect to your local instance, and run:

```bash
mysql -u root -p < ledger_schema.sql
```

Or open `ledger_schema.sql` in Workbench and execute it with the ⚡ button.

### 3. Configure environment

Create a `.env` file in the project root:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=your_mysql_password
DB_NAME=ledger
PORT=3000
```

> **Note:** On macOS, use `mv env .env` in Terminal if Finder won't let you create a dotfile.

### 4. Install dependencies

```bash
npm install
```

### 5. Start the server

```bash
node server.js
```

You should see:
```
Connected to MySQL database: ledger
Ledger running at http://localhost:3000
```

### 6. Open the app

Navigate to [http://localhost:3000](http://localhost:3000) in any browser.

---

## API Reference

| Method | Endpoint         | Description                             |
|--------|------------------|-----------------------------------------|
| GET    | `/api/data`      | Load all items and budget setting       |
| POST   | `/api/items`     | Add a new transaction                   |
| PATCH  | `/api/items/:id` | Update a specific item (e.g. price sync)|
| DELETE | `/api/items/:id` | Delete a single item                    |
| DELETE | `/api/items`     | Clear all items                         |
| PUT    | `/api/budget`    | Save monthly budget limit               |

---

## Stopping & Restarting

**Stop:** Press `Ctrl + C` in the terminal.

**Restart:**
```bash
cd path/to/ledger-app
node server.js
```

MySQL starts automatically on boot (macOS System Settings → MySQL → "Start MySQL when your computer starts up").

---

## .gitignore

Make sure your `.env` and `node_modules` are never committed:

```
node_modules/
.env
```

---

## Originally developed as part of a university project, later expanded into a full-featured personal finance system with investment tracking, projections, and analytics.

---

## License

MIT

---

## Future Improvements

### 🔐 Authentication & Multi-User Support
Every great empire needs walls. Ledger will introduce a full authentication layer — JWT-based login, secure session management, and individual user vaults. Your financial data, yours alone. Multiple users, each with their own isolated world of numbers.

### 📊 Advanced Analytics & Intelligent Insights
Numbers tell stories. Ledger will evolve into an analytics powerhouse — month-over-month trend lines, net worth progression charts, income vs. expense velocity graphs, and AI-powered spending pattern detection. Not just data. Revelation.

### 🤖 AI-Powered Financial Advisor
Integrate a Claude/GPT-powered conversational layer directly into the dashboard. Ask it anything — *"Am I overspending on food?"*, *"When can I afford to invest more?"*, *"What's my savings rate this quarter?"* — and receive intelligent, personalised answers drawn from your own data. Your money, with a mind.

### 📱 Progressive Web App (PWA)
Ledger deserves to live on your home screen. Full PWA support — offline capability, push notifications for budget alerts, installable on iOS and Android. The power of a native app, without the App Store.

### 🏦 Bank Statement Import
Upload a CSV or PDF bank statement and let Ledger parse, categorise, and absorb it automatically. Months of history, ingested in seconds. No manual entry. No compromise.

### 📈 Live Market Price Integration
Equity and ETF holdings will connect to live market data APIs — NSE/BSE feeds for Indian stocks, mutual fund NAV APIs from AMFI. Your portfolio value, always accurate. Always real-time. Never a guess.

### 🔄 Recurring Transactions
Define transactions that repeat — monthly SIPs, quarterly dividends, annual insurance premiums. Ledger will auto-log them, forecast their cumulative impact, and alert you before they hit. Discipline, automated.

### 🧾 UPI & Payment Integration
Connect directly to UPI transaction history via account aggregator frameworks (AA/NBFC). Every GPay, PhonePe, and Paytm transaction, pulled in automatically. The complete picture, effortlessly assembled.

### 💹 SIP Calculator & Mutual Fund Planner
A dedicated SIP planning module — enter a monthly amount, choose a duration and expected return, and Ledger will project your corpus with compounding modelled precisely. Goal-based investing, built in.

### 🌍 Multi-Currency Support
For the globally minded. Log investments in USD, track international expenses in GBP, and let Ledger convert everything to INR at live exchange rates. Borders shouldn't limit your financial clarity.

### 🌙 Dark Mode
Because brilliance should work at any hour. A fully crafted dark theme — not just an inversion, but a purpose-built visual experience that makes night-time portfolio reviews feel effortless and refined.

### 📤 Advanced Export & Reporting
Generate beautiful, print-ready financial reports — monthly summaries, annual tax reports, capital gains statements, investment performance PDFs. Shareable. Professional. Submission-ready.

### 🔔 Smart Alerts & Notifications
Budget breach warnings. SIP due reminders. Unusual spending spikes. Investment milestone celebrations. Ledger will proactively watch your finances and surface exactly what matters, exactly when it matters.

### ☁️ Cloud Sync & Backup
Your data, everywhere. Optional encrypted cloud backup to keep your financial history safe, synced across devices, and always recoverable. Power without fragility.

### 🏗️ Microservices Architecture
As Ledger scales, the monolithic backend will evolve into purpose-built microservices — a dedicated analytics service, a market data service, a notification engine. Built to handle thousands of users without ever breaking a sweat.

---

