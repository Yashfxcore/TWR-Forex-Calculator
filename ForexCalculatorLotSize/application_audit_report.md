# Application Audit Report: Trade with Ronnn. Forex & Risk Calculator Suite

## 1. Executive Summary

This audit evaluates the calculation accuracy, functional reliability, input validation, and cross-screen consistency of the **Trade with Ronnn.** web application suite, comprising three interactive screens built on the Terracotta Desk design system:

1. **Trade with Ronnn. (Position & Chart Price Calculator)** — `TradeWithRonnn.html`
2. **Calculation Results (Breakdown View)** — `CalculationResults.html`
3. **Trading Risk Calculator (Risk-Percentage Sizing Tool)** — `RiskCalculator.html`

Overall, the application demonstrates strong visual clarity, clean responsive layout behavior (verified at 1280px desktop width with zero rendered overflow or contrast errors), and accessible form controls with live-region updates (`aria-live="polite"`). Core arithmetic for individual screens executes reliably in the browser without runtime errors.

However, the audit identified **five confirmed discrepancies** across the suite that could undermine user trust or produce inconsistent trade sizing if left unresolved:

- **Divergent Lot-Sizing Models:** The main calculator uses a fixed balance-ratio formula (`Account / 10,000`), whereas the Trading Risk Calculator sizes positions dynamically by Risk Percentage and Stop Loss distance.
- **Disconnected Cross-Screen State:** Navigating from the main calculator to the Calculation Results screen is not wired; the Results screen displays only four hardcoded preset scenarios.
- **Inconsistent Asset Coverage:** The three screens support 26, 19, and 11 instruments respectively.
- **Silent Minimum-Lot Clamping Risk:** On small accounts, clamping lot size up to `0.01` in the Risk Calculator can cause actual dollar risk to exceed the user's selected risk percentage without an explicit warning.
- **Uneven Validation & Formatting:** Error handling is explicit in the Risk Calculator but silent in the main calculator, and lot-size decimal formatting differs between screens.

In addition, **three areas require further investigation** regarding broker-specific contract specifications, live exchange-rate feeds, and non-USD account currencies. Addressing these findings is essential to ensure consistent, trustworthy position sizing before production release.

---

## 2. Section-by-Section Analysis

### 2.1 Position Sizing & Core Mathematical Formulas

**Documented Observation:**
The application currently implements two distinct position-sizing methodologies across its screens:

- **Fixed Balance-Ratio Model (`TradeWithRonnn.html` and `CalculationResults.html`):**
  Both screens compute lot size using `rawLots = account / 10000` (equivalent to `0.01` standard lots per `$100` of account balance). For example, a `$1,000` account produces `0.1` lots (`10,000` units), a `$2,000` account produces `0.2` lots, and a `$5,000` account produces `0.5` lots—regardless of the Stop Loss pip distance or selected instrument.

- **Risk-Percentage Model (`RiskCalculator.html`):**
  This screen computes lot size using standard risk-management formulas:
  - `riskUsd = balance * (riskPct / 100)`
  - `rawLots = riskUsd / (slPips * pipVal)`
  - `lots = Math.max(0.01, Math.round(rawLots * 100) / 100)`
  For a `$10,000` account at `1%` risk (`$100`) and a `50`-pip Stop Loss on `EUR/USD` (`$10.00` per pip per standard lot), the output is `0.20` lots.

**Assessment:**
While both formulas are mathematically valid within their respective contexts (a simplified beginner rule of thumb versus professional risk-based sizing), presenting both in the same application without clear differentiation creates a confirmed discrepancy. A trader entering `$1,000` and `50` pips on `EUR/USD` sees `0.1` lots (`$50.00` or `5.0%` risk) on `TradeWithRonnn.html`, compared to `0.02` lots (`$10.00` or `1.0%` risk) on `RiskCalculator.html` at the default `1%` risk setting.

---

### 2.2 Stop Loss, Take Profit, and Chart Price Level Calculations

**Documented Observation:**
All three screens calculate Stop Loss (SL) and Take Profit (TP) chart price levels from the user's `Entry Price`, `Direction` (`buy` or `sell`), and pip distances using instrument-specific `pipSize` and `decimals` metadata:

- `slPrice = entry - sign * slPips * pipSize` (where `sign = 1` for Buy, `-1` for Sell)
- `tpPrice = entry + sign * tpPips * pipSize`
- Risk-to-Reward ratio is computed as `tpPips / slPips`.

For `XAU/USD` (Gold), `pipSize` is configured as `0.10` with `2` decimal places. A Buy entry at `2650.00` with `30` SL pips and `60` TP pips accurately yields an SL price of `2647.00` and a TP price of `2656.00` (`1:2.0` R:R). For `BTC/USD`, `pipSize` is `1.00` with `2` decimal places, and for `EUR/USD`, `pipSize` is `0.0001` with `4` decimal places.

**Assessment:**
The directional arithmetic (`Buy` placing SL below entry and TP above; `Sell` reversing both) is accurate across all three screens. One minor discrepancy exists in formatting: `TradeWithRonnn.html` formats lot size to 1 decimal place when `rounded * 10` is an integer (`0.1`) and 2 decimal places otherwise (`0.15`), whereas `RiskCalculator.html` consistently formats lot size to 2 decimal places (`0.20`).

---

### 2.3 Asset Coverage & Pip Value Accuracy

**Documented Observation:**
Instrument availability and pip-value lookup tables vary across the three files:

- `TradeWithRonnn.html` provides **26 instruments** (7 major Forex pairs, 10 cross pairs, 4 precious metals, and 5 cryptocurrencies).
- `CalculationResults.html` defines **19 instruments** in `PIP_VALUE_PER_STANDARD_LOT` and `PAIR_PRICE_META` (omitting 7 cross pairs present in the main calculator) and exposes 4 quick-scenario buttons (`EUR/USD`, `XAU/USD`, `GBP/JPY`, `BTC/USD`).
- `RiskCalculator.html` provides **11 instruments** (6 Forex pairs, 2 metals, and 3 cryptocurrencies), omitting `NZD/USD`, `USD/CHF`, `XPT/USD`, `XPD/USD`, `XRP/USD`, `LTC/USD`, and 9 cross pairs.

Furthermore, all three screens rely on **static USD pip values per standard lot** (e.g., `USD/JPY` = `$6.60`, `EUR/GBP` = `$12.60`, `USD/CAD` = `$7.20`, `XAU/USD` = `$10.00`, `XAG/USD` = `$50.00`, `BTC/USD` = `$1.00`).

**Assessment:**
For USD-quoted pairs (`EUR/USD`, `GBP/USD`, `AUD/USD`, `XAU/USD`), static pip values remain exact (`$10.00` per standard lot). However, for non-USD-quoted pairs (`USD/JPY`, `EUR/GBP`, `USD/CAD`, `GBP/JPY`), true pip value fluctuates with live exchange rates. While `RiskCalculator.html` includes a footer disclosure noting that live spreads, slippage, and market volatility may cause slight variance, `TradeWithRonnn.html` and `CalculationResults.html` do not display an equivalent variance notice.

---

### 2.4 Input Validation, Error Handling, and Edge Cases

**Documented Observation:**
Error handling differs substantially between the two interactive calculator screens:

- **`RiskCalculator.html`:** Implements explicit validation via an accessible `#error-banner` (`role="alert"`). It blocks calculation and displays clear guidance if `balance <= 0`, `riskPct <= 0` or `> 100`, `entry <= 0`, `slPips <= 0`, `tpPips <= 0`, or if `slPriceRaw <= 0` or `tpPriceRaw <= 0`.
- **`TradeWithRonnn.html`:** Contains no error alert banner. Negative inputs are silently clamped via `Math.max(0, ...)`, and `slPrice` / `tpPrice` are silently clamped at `0` (`Math.max(0, entry - ...)`). If a user enters an SL distance large enough to push the SL price below zero, the UI displays `SL Price: 0.00` without warning.

**Confirmed Edge-Case Discrepancy in `RiskCalculator.html`:**
Because `lots` is clamped to a `0.01` micro-lot minimum (`Math.max(0.01, ...)`), entering a small account balance (such as `$50` at `1%` risk = `$0.50` intended risk) with a `50`-pip SL on `EUR/USD` yields `rawLots = 0.001`, which clamps up to `0.01` lots. The UI then displays `actualRiskUsd` as `$5.00` (`10%` of the `$50` account) while the top badge still reads `Max Risk: $0.50 (1.0%)`, without alerting the user that the minimum lot size forced a 10x increase in actual risk.

---

### 2.5 Cross-Screen Navigation, State Continuity, and Accessibility

**Documented Observation:**
- **Navigation & State:** `CalculationResults.html` links back to `TradeWithRonnn.html`, and `RiskCalculator.html` links back to `TradeWithRonnn.html`. However, `TradeWithRonnn.html` has no link to either `CalculationResults.html` or `RiskCalculator.html`, and user inputs are not passed between screens via URL parameters or `localStorage`.
- **Theme & Sandboxing:** All three screens share a `twr-theme` `localStorage` toggle wrapped in `try/catch` blocks, preventing `SecurityError` exceptions in sandboxed iframe environments.
- **Offline Dependency:** All three screens load Tailwind CSS and Google Fonts from external CDNs (`cdn.tailwindcss.com` and `fonts.googleapis.com`), meaning they require an active internet connection to render styled layouts and icons.

---

## 3. Confirmed Issues vs. Areas Needing Further Investigation

### Confirmed Issues
1. **Unlinked Calculator Flow:** `TradeWithRonnn.html` cannot pass live user inputs to `CalculationResults.html`.
2. **Inconsistent Asset Lists:** 26 assets in `TradeWithRonnn.html` vs. 19 in `CalculationResults.html` vs. 11 in `RiskCalculator.html`.
3. **Minimum-Lot Clamping Mismatch (`RiskCalculator.html`):** Clamping `lots` to `0.01` can cause actual dollar risk to exceed the top `Max Risk` badge without a warning.
4. **Silent Price Clamping (`TradeWithRonnn.html`):** Large SL distances silently clamp `slPrice` to `0.00` instead of showing a validation alert.
5. **Inconsistent Lot Formatting:** 1-or-2 decimal places in `TradeWithRonnn.html` vs. fixed 2 decimal places in `RiskCalculator.html`.

### Areas Needing Further Investigation
1. **Broker Contract Size Standards:** Crypto (`BTC/USD`, `ETH/USD`, `SOL/USD`) and Metals (`XAG/USD`) contract sizes vary by broker (e.g., 1 lot = 1 BTC vs. 10 BTC). Target broker specifications should be confirmed.
2. **Live Exchange-Rate Integration:** Determine whether static pip values are acceptable for the target audience or if a lightweight FX rate feed is required for cross-currency pairs.
3. **Non-USD Account Denominations:** All screens assume a USD account balance; support for EUR, GBP, or JPY accounts requires further product scoping.

---

## 4. Actionable Recommendations

1. **Unify Asset & Metadata Definitions:** Extract `PIP_VALUE_PER_STANDARD_LOT` and `PAIR_PRICE_META` into a single shared configuration so all 26 instruments—including Metals and Crypto—are available and identical across all three screens.
2. **Pass Live State to Calculation Results:** Add a **"View Detailed Breakdown"** action on `TradeWithRonnn.html` (and `RiskCalculator.html`) that passes `pair`, `balance`, `entry`, `sl`, `tp`, `direction`, and `mode` via URL query parameters to `CalculationResults.html`.
3. **Add Minimum-Lot Over-Risk Warning:** In `RiskCalculator.html`, compare `actualRiskUsd` against `riskUsd`; whenever `rawLots < 0.01` forces clamping up to `0.01`, display a clear warning banner explaining that actual risk exceeds the target percentage due to the `0.01` minimum lot size.
4. **Standardize Validation & Lot Formatting:** Port the `#error-banner` validation pattern from `RiskCalculator.html` to `TradeWithRonnn.html` (preventing silent `0.00` SL price clamping), and standardize lot-size display to 2 decimal places across all screens.
5. **Add Variance Disclosure & Offline Packaging:** Include the market-variance disclosure on `TradeWithRonnn.html` and `CalculationResults.html`, and optionally compile a self-contained single-file HTML build if offline Android/iOS access is a core requirement.

---

## 5. Conclusion

The **Trade with Ronnn.** calculator suite provides a strong, beginner-friendly foundation with accurate directional price math and clean visual hierarchy. However, hidden discrepancies—specifically divergent sizing rules across screens, unlinked results navigation, uneven asset lists, and silent minimum-lot clamping on small accounts—present tangible risks to user trust and trade-sizing accuracy. Implementing the five targeted recommendations above will align the calculations, close edge-case gaps, and deliver a cohesive, reliable tool for both novice and experienced traders.
