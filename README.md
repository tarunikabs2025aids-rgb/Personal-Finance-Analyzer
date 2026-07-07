# AuraFinance - Premium Financial Analysis & DCF Valuation Dashboard

AuraFinance is an advanced, high-fidelity web application designed for financial modeling, equity valuation, and performance analysis of market assets. It combines a clean, modular Python Flask backend with a visually stunning, responsive glassmorphic frontend built using standard web technologies (HTML5, Vanilla CSS3, and ES6 JavaScript).

---

## Key Features

1. **Interactive Executive Dashboard**: 
   - Portfolio net worth summary, day profit/loss ticker trackers, and current asset allocations.
   - Beautiful portfolio breakdown charts visualizing percentage allocations.
   - Comprehensive watchlist table displaying current quote prices, 24h delta updates, and market capitalization.

2. **Market Explorer & Timeframe Analytics**:
   - Stock price timeline visualizer using Chart.js, complete with gradient glows and interactive tooltip crosshairs.
   - Toggles for historical timelines (1 Month, 3 Months, 6 Months, 1 Year).
   - Dynamic profile descriptions and key statistics (shares outstanding, beta, and quote averages).

3. **Financial Statement Auditing**:
   - Complete 5-year historical reports covering **Income Statements**, **Balance Sheets**, and **Cash Flow Statements**.
   - Striped, scrollable financial tables with accounting-style positive/negative formatting.
   - Direct export/print layout optimization for offline distribution.

4. **Discounted Cash Flow (DCF) Simulator**:
   - Five interactive parameters: Revenue Growth Rate, Operating Margin, WACC (Discount Rate), Terminal Growth Rate, and Corporate Tax Rate.
   - Real-time intrinsic value estimates, equity valuations, net debt balances, and upside/downside percentage flags.
   - Animated SVG semiradial gauge illustrating the asset's current valuation margin of safety.

5. **AI Financial Advisor**:
   - Live chat bubble simulator designed to answer questions regarding solvency metrics, profitability comparisons, or asset profiles.
   - Intelligent text generation parsing query intents for tailored numeric explanations.

6. **Dual Mode Connectivity**:
   - **Online Mode**: Connected to the Flask API backend server for real-time asset data queries and computed valuations.
   - **Offline Standalone Mode**: Automatically fall back to local high-fidelity seed statistics if the backend is down. Open `frontend/index.html` directly in the browser with 100% operational functionality.

---

## Technical Stack

- **Backend**: Python 3, Flask, Flask-Cors
- **Frontend**: HTML5, Vanilla CSS3, ES6 JavaScript, Chart.js (CDN)
- **Startup Automation**: Batch file setup script (.bat)

---

## Quick Start

### 1. Standalone Frontend (No Setup Required)
To run the dashboard instantly in offline demonstration mode:
1. Double-click the file [frontend/index.html](file:///c:/Users/Tarunika/OneDrive/Documents/financial%20An/frontend/index.html) in your browser.
2. The UI will start in **Demo Mode (Offline)** and use the local high-fidelity stock database.

### 2. Full-Stack Server Deployment
To start the Flask server and run the API:
1. Double-click the file [start.bat](file:///c:/Users/Tarunika/OneDrive/Documents/financial%20An/start.bat) in the root directory.
2. The script will verify Python, create a virtual environment (`.venv`), install all requirements, and launch the Flask server on `http://127.0.0.1:5000`.
3. Open your browser and navigate to `http://127.0.0.1:5000` to interact with the fully connected dashboard.

---

## Financial Formulas Used

### 1. Discounted Cash Flow (DCF) Model
Free Cash Flow for projected years \(1 \le t \le 5\) is estimated as:
\[FCF_t = Rev_t \times Operating\_Margin \times (1 - Tax\_Rate) - Reinvestment\]
*Where Reinvestment is modeled as 15% of Operating Profit (EBIT).*

Discounting each projection back to present value using WACC:
\[PV(FCF_t) = \frac{FCF_t}{(1 + WACC)^t}\]

Terminal Value (TV) at year 5 using the Gordon Growth Model:
\[TV = \frac{FCF_5 \times (1 + Terminal\_Growth)}{WACC - Terminal\_Growth}\]
\[PV(TV) = \frac{TV}{(1 + WACC)^5}\]

Enterprise Value (EV) calculation:
\[EV = \sum_{t=1}^{5} PV(FCF_t) + PV(TV)\]

Equity Value & Share Fair Value:
\[Equity\_Value = EV + Cash - Debt\]
\[Fair\_Value\_Per\_Share = \frac{Equity\_Value}{Shares\_Outstanding}\]
