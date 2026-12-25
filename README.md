# Forex Calculator: Lot Size — Forex, Metals & Crypto Position Calculator

## Description

**Forex Calculator: Lot Size** is a beginner-friendly web application suite for calculating Forex, Precious Metals, and Cryptocurrency position sizes, Stop Loss (SL), and Take Profit (TP) levels. Built with clean HTML, Tailwind CSS, and vanilla JavaScript using the **Terracotta Desk** design system, it supports both Light and Dark themes and includes:

- **Position & Chart Price Calculator:** Calculate lot size from your account balance, select from 26 instruments (Major & Cross Forex pairs, Gold, Silver, Platinum, Palladium, BTC, ETH, SOL, XRP, LTC), and compute exact chart SL/TP prices for Buy or Sell trades.
- **Auto SL & TP Finder (`auto_sl_tp_calculator/code.html`):** Enter your dollar balance and Entry Price to automatically compute recommended Stop Loss price, Take Profit price, and Lot Size from your Risk % and R:R target.
- **Calculation Results Breakdown:** Step-by-step plain-English explanation of lot sizing, dollar risk, Risk-to-Reward ratio, and Standard / Mini / Micro lot equivalents.
- **Trading Risk Calculator:** Size positions dynamically based on your exact **Risk Percentage** (e.g., 1%), **Account Balance**, **Entry Price**, and pip distances, complete with inline input validation and market-variance disclosures.

---

## Installation Instructions

This project is a static HTML/JS application with no build step required.

1. **Export the Project ZIP:**
   From the Stitch canvas toolbar, click **Export** (`Cmd/Ctrl+Shift+E`) → **ZIP** to download the complete project folder (`DESIGN.md`, `tailwind.config.js`, `components/`, `screens/`, and `docs/`).
2. **Extract the Archive:**
   Unzip the downloaded folder to your local machine using your operating system's extraction tool.
3. **Run Locally:**
   Open `index.html`, `trade_with_ronnn/code.html`, or `trading_risk_calculator/code.html` in any modern web browser (Chrome, Safari, Firefox, Edge), or serve the folder with a local static server:
   ```bash
   npx serve .
   ```
   *(Note: An internet connection is required to load Tailwind CSS and Google Fonts from their CDNs.)*

---

## Usage

### Example 1: Forex Position & Chart Price (`EUR/USD`)
- **Pair:** `EUR/USD`
- **Account Size:** `$1,000`
- **Direction:** `Buy` at `1.0850`
- **Stop Loss / Take Profit:** `50` pips / `100` pips
- **Output:** `0.10` Standard Lots (`10,000 units`) · SL Price `1.0800` (`$50.00` risk) · TP Price `1.0950` (`$100.00` reward, `1:2.0` R:R)

### Example 2: Precious Metals (`XAU/USD` Gold)
- **Instrument:** `XAU/USD`
- **Account Size:** `$5,000`
- **Direction:** `Buy` at `2650.00`
- **Stop Loss / Take Profit:** `30` pips / `60` pips
- **Output:** `0.50` Standard Lots (`50 oz`) · SL Price `2647.00` · TP Price `2656.00`

### Example 3: Risk-Percentage Sizing (`Trading Risk Calculator`)
- **Account Balance:** `$10,000`
- **Risk Percentage:** `1%` (`$100.00` target risk)
- **Entry Price:** `1.0850` (`Buy`) · **Stop Loss:** `50` pips · **Take Profit:** `100` pips
- **Output:** `0.20` Lots (`20,000 units`) · SL Level `1.0800` · TP Level `1.0950`

### Uploading to Git (GitHub / GitLab)
1. Log in to your Git hosting service (GitHub or GitLab) and create a new repository.
2. Either upload the extracted project files directly through the web interface, or push from your terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Trade with Ronnn calculator"
   git branch -M main
   git remote add origin <your-repository-url>
   git push -u origin main
   ```

---

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository and create a new feature branch (`git checkout -b feature/your-feature`).
2. Follow the design tokens in `DESIGN.md` and `tailwind.config.js` when modifying or adding UI components.
3. Verify your changes across both Light and Dark themes and test edge cases (e.g., zero/negative inputs and small account balances).
4. Commit your changes with a clear message and open a Pull Request describing what was updated.

---

## License

This project is licensed under the **MIT License**. You are free to use, modify, and distribute this software for personal or commercial purposes, provided that the original copyright and license notice are included.
