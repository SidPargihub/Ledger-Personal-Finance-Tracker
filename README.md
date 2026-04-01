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

## Built for

VIT Chennai — Web Programming Course Project (Semester 4, B.Tech CSE)

---

## License

MIT
