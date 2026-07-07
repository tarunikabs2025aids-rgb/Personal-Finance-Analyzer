from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
import os
import seed_data

app = Flask(__name__, static_folder='frontend', static_url_path='')
CORS(app)  # Enable CORS for cross-origin frontend requests

@app.route('/')
def serve_index():
    return app.send_static_file('index.html')

@app.route('/<path:path>')
def serve_static(path):
    # Ensure static files are served properly from the frontend directory
    if os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    return app.send_static_file('index.html')

@app.route('/api/stocks', methods=['GET'])
def get_stocks():
    summary = []
    for ticker, stock in seed_data.STOCKS.items():
        summary.append({
            "ticker": stock["ticker"],
            "name": stock["name"],
            "sector": stock["sector"],
            "current_price": stock["current_price"],
            "description": stock["description"],
            "beta": stock["beta"],
            "wacc": stock["wacc"],
            "terminal_growth": stock["terminal_growth"],
            "shares_outstanding": stock["shares_outstanding"]
        })
    return jsonify(summary)

@app.route('/api/stocks/<ticker>', methods=['GET'])
def get_stock_detail(ticker):
    ticker = ticker.upper()
    if ticker not in seed_data.STOCKS:
        return jsonify({"error": f"Ticker {ticker} not found"}), 404
    
    stock = seed_data.STOCKS[ticker]
    return jsonify({
        "ticker": stock["ticker"],
        "name": stock["name"],
        "sector": stock["sector"],
        "description": stock["description"],
        "current_price": stock["current_price"],
        "shares_outstanding": stock["shares_outstanding"],
        "beta": stock["beta"],
        "wacc": stock["wacc"],
        "terminal_growth": stock["terminal_growth"],
        "history": stock["history"]
    })

@app.route('/api/stocks/<ticker>/financials', methods=['GET'])
def get_stock_financials(ticker):
    ticker = ticker.upper()
    if ticker not in seed_data.STOCKS:
        return jsonify({"error": f"Ticker {ticker} not found"}), 404
    
    return jsonify(seed_data.STOCKS[ticker]["financials"])

@app.route('/api/dcf', methods=['POST'])
def calculate_dcf():
    data = request.get_json() or {}
    
    ticker = data.get("ticker", "AAPL").upper()
    if ticker not in seed_data.STOCKS:
        return jsonify({"error": f"Ticker {ticker} not found"}), 404
        
    stock = seed_data.STOCKS[ticker]
    
    # Extract inputs or fallback to stock defaults
    revenue_growth = float(data.get("revenue_growth", 8.0)) / 100.0  # e.g. 8%
    operating_margin = float(data.get("operating_margin", 25.0)) / 100.0  # e.g. 25%
    discount_rate = float(data.get("discount_rate", stock["wacc"])) / 100.0  # WACC
    terminal_growth = float(data.get("terminal_growth", stock["terminal_growth"])) / 100.0
    tax_rate = float(data.get("tax_rate", 21.0)) / 100.0  # standard US corporate tax
    
    # Retrieve base financials from 2025 (last historical year)
    financials = stock["financials"]
    base_revenue = financials["income_statement"][-1]["revenue"]
    base_cash = financials["balance_sheet"][-1]["cash_and_equiv"]
    base_debt = financials["balance_sheet"][-1]["total_debt"]
    shares = stock["shares_outstanding"]
    
    # We will project for 5 years
    projections = []
    current_rev = base_revenue
    
    total_pv_fcf = 0.0
    for year in range(1, 6):
        proj_rev = current_rev * (1 + revenue_growth)
        proj_ebit = proj_rev * operating_margin
        proj_taxes = proj_ebit * tax_rate
        
        # Free Cash Flow approximation: EBIT * (1 - Tax) - Capex/NWC (usually reinvested, simulated here as 15% of EBIT for simplicity)
        reinvestment = proj_ebit * 0.15
        proj_fcf = proj_ebit * (1 - tax_rate) - reinvestment
        
        # Present value factor
        pv_factor = 1 / ((1 + discount_rate) ** year)
        pv_fcf = proj_fcf * pv_factor
        
        total_pv_fcf += pv_fcf
        
        projections.append({
            "year": 2025 + year,
            "revenue": round(proj_rev, 2),
            "ebit": round(proj_ebit, 2),
            "taxes": round(proj_taxes, 2),
            "fcf": round(proj_fcf, 2),
            "pv_fcf": round(pv_fcf, 2)
        })
        current_rev = proj_rev
        
    # Terminal Value calculation (Gordon Growth Model)
    # TV = FCF_5 * (1 + g) / (WACC - g)
    fcf_5 = projections[-1]["fcf"]
    
    # Avoid division by zero or negative denominator
    if discount_rate <= terminal_growth:
        discount_rate = terminal_growth + 0.01
        
    terminal_value = (fcf_5 * (1 + terminal_growth)) / (discount_rate - terminal_growth)
    pv_terminal_value = terminal_value / ((1 + discount_rate) ** 5)
    
    enterprise_value = total_pv_fcf + pv_terminal_value
    equity_value = enterprise_value + base_cash - base_debt
    fair_value = equity_value / shares
    
    current_price = stock["current_price"]
    upside_downside = ((fair_value - current_price) / current_price) * 100
    
    return jsonify({
        "ticker": ticker,
        "base_year": 2025,
        "base_revenue": base_revenue,
        "base_cash": base_cash,
        "base_debt": base_debt,
        "shares_outstanding": shares,
        "projections": projections,
        "total_pv_fcf": round(total_pv_fcf, 2),
        "terminal_value": round(terminal_value, 2),
        "pv_terminal_value": round(pv_terminal_value, 2),
        "enterprise_value": round(enterprise_value, 2),
        "equity_value": round(equity_value, 2),
        "fair_value_per_share": round(fair_value, 2),
        "current_price": current_price,
        "upside_downside_percent": round(upside_downside, 2)
    })

if __name__ == '__main__':
    # Try running on port 5000
    app.run(host='127.0.0.1', port=5000, debug=True)
