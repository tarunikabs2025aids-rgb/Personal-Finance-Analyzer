import random
from datetime import datetime, timedelta

def generate_stock_history(start_price, trend, volatility, days=365):
    """Generates daily historical stock prices using geometric Brownian motion."""
    prices = []
    current_price = start_price
    current_date = datetime.now() - timedelta(days=days)
    
    for i in range(days):
        # Calculate daily return using trend (drift) and volatility
        daily_return = (trend / 252) + (volatility / (252 ** 0.5)) * random.normalvariate(0, 1)
        current_price = max(1.0, current_price * (1 + daily_return))
        
        # Simple volume simulation
        volume = int(random.uniform(5, 50) * 1000000)
        
        prices.append({
            "date": current_date.strftime("%Y-%m-%d"),
            "close": round(current_price, 2),
            "open": round(current_price * random.uniform(0.98, 1.02), 2),
            "high": round(current_price * random.uniform(1.00, 1.04), 2),
            "low": round(current_price * random.uniform(0.96, 1.00), 2),
            "volume": volume
        })
        current_date += timedelta(days=1)
        
    return prices

# Financial statements for AAPL (Apple)
AAPL_FINANCIALS = {
    "income_statement": [
        {"year": 2021, "revenue": 365817, "gross_profit": 152836, "operating_income": 108949, "net_income": 94680, "eps": 5.61},
        {"year": 2022, "revenue": 394328, "gross_profit": 170782, "operating_income": 119437, "net_income": 99803, "eps": 6.11},
        {"year": 2023, "revenue": 383285, "gross_profit": 169148, "operating_income": 114301, "net_income": 96995, "eps": 6.13},
        {"year": 2024, "revenue": 391035, "gross_profit": 180683, "operating_income": 123216, "net_income": 93736, "eps": 6.16},
        {"year": 2025, "revenue": 408500, "gross_profit": 191200, "operating_income": 128500, "net_income": 101200, "eps": 6.75}
    ],
    "balance_sheet": [
        {"year": 2021, "total_assets": 351002, "total_liabilities": 287912, "cash_and_equiv": 34940, "total_debt": 124719, "equity": 63090},
        {"year": 2022, "total_assets": 352755, "total_liabilities": 302083, "cash_and_equiv": 23646, "total_debt": 120069, "equity": 50672},
        {"year": 2023, "total_assets": 352580, "total_liabilities": 290437, "cash_and_equiv": 29965, "total_debt": 111088, "equity": 62143},
        {"year": 2024, "total_assets": 365020, "total_liabilities": 289800, "cash_and_equiv": 32100, "total_debt": 105400, "equity": 75220},
        {"year": 2025, "total_assets": 380400, "total_liabilities": 295600, "cash_and_equiv": 38500, "total_debt": 98200, "equity": 84800}
    ],
    "cash_flow": [
        {"year": 2021, "operating_cash_flow": 104038, "capex": -9716, "free_cash_flow": 94322, "net_change_in_cash": -5735},
        {"year": 2022, "operating_cash_flow": 122151, "capex": -10708, "free_cash_flow": 111443, "net_change_in_cash": -10952},
        {"year": 2023, "operating_cash_flow": 110543, "capex": -10959, "free_cash_flow": 99584, "net_change_in_cash": 5760},
        {"year": 2024, "operating_cash_flow": 116200, "capex": -11200, "free_cash_flow": 105000, "net_change_in_cash": 2135},
        {"year": 2025, "operating_cash_flow": 124500, "capex": -11800, "free_cash_flow": 112700, "net_change_in_cash": 6400}
    ]
}

# Financial statements for MSFT (Microsoft)
MSFT_FINANCIALS = {
    "income_statement": [
        {"year": 2021, "revenue": 168088, "gross_profit": 115856, "operating_income": 69924, "net_income": 61271, "eps": 8.05},
        {"year": 2022, "revenue": 198270, "gross_profit": 135620, "operating_income": 83383, "net_income": 72738, "eps": 9.65},
        {"year": 2023, "revenue": 211915, "gross_profit": 146052, "operating_income": 88523, "net_income": 72361, "eps": 9.68},
        {"year": 2024, "revenue": 245120, "gross_profit": 170990, "operating_income": 109360, "net_income": 88137, "eps": 11.80},
        {"year": 2025, "revenue": 278400, "gross_profit": 194800, "operating_income": 125100, "net_income": 100500, "eps": 13.50}
    ],
    "balance_sheet": [
        {"year": 2021, "total_assets": 333779, "total_liabilities": 191791, "cash_and_equiv": 14224, "total_debt": 67074, "equity": 141988},
        {"year": 2022, "total_assets": 364840, "total_liabilities": 198298, "cash_and_equiv": 13931, "total_debt": 61270, "equity": 166542},
        {"year": 2023, "total_assets": 411976, "total_liabilities": 205743, "cash_and_equiv": 34704, "total_debt": 59965, "equity": 206233},
        {"year": 2024, "total_assets": 470550, "total_liabilities": 219500, "cash_and_equiv": 48200, "total_debt": 55100, "equity": 251050},
        {"year": 2025, "total_assets": 525800, "total_liabilities": 235400, "cash_and_equiv": 58900, "total_debt": 51000, "equity": 290400}
    ],
    "cash_flow": [
        {"year": 2021, "operating_cash_flow": 76740, "capex": -20622, "free_cash_flow": 56118, "net_change_in_cash": 612},
        {"year": 2022, "operating_cash_flow": 89035, "capex": -23886, "free_cash_flow": 65149, "net_change_in_cash": -293},
        {"year": 2023, "operating_cash_flow": 87582, "capex": -28107, "free_cash_flow": 59475, "net_change_in_cash": 20773},
        {"year": 2024, "operating_cash_flow": 118500, "capex": -35800, "free_cash_flow": 82700, "net_change_in_cash": 13496},
        {"year": 2025, "operating_cash_flow": 132400, "capex": -42000, "free_cash_flow": 90400, "net_change_in_cash": 10700}
    ]
}

# Financial statements for TSLA (Tesla)
TSLA_FINANCIALS = {
    "income_statement": [
        {"year": 2021, "revenue": 53823, "gross_profit": 13606, "operating_income": 6523, "net_income": 5519, "eps": 1.63},
        {"year": 2022, "revenue": 81462, "gross_profit": 20853, "operating_income": 13656, "net_income": 12587, "eps": 3.62},
        {"year": 2023, "revenue": 96773, "gross_profit": 17660, "operating_income": 8891, "net_income": 14997, "eps": 4.30},
        {"year": 2024, "revenue": 98450, "gross_profit": 16980, "operating_income": 7890, "net_income": 13420, "eps": 3.85},
        {"year": 2025, "revenue": 114500, "gross_profit": 20900, "operating_income": 10200, "net_income": 16500, "eps": 4.75}
    ],
    "balance_sheet": [
        {"year": 2021, "total_assets": 62131, "total_liabilities": 30548, "cash_and_equiv": 17576, "total_debt": 8873, "equity": 31583},
        {"year": 2022, "total_assets": 82338, "total_liabilities": 36440, "cash_and_equiv": 22185, "total_debt": 5748, "equity": 45898},
        {"year": 2023, "total_assets": 104509, "total_liabilities": 43009, "cash_and_equiv": 29094, "total_debt": 9568, "equity": 61500},
        {"year": 2024, "total_assets": 116800, "total_liabilities": 46200, "cash_and_equiv": 33600, "total_debt": 8400, "equity": 70600},
        {"year": 2025, "total_assets": 134200, "total_liabilities": 51100, "cash_and_equiv": 38900, "total_debt": 7100, "equity": 83100}
    ],
    "cash_flow": [
        {"year": 2021, "operating_cash_flow": 11497, "capex": -6482, "free_cash_flow": 5015, "net_change_in_cash": 1827},
        {"year": 2022, "operating_cash_flow": 14724, "capex": -7158, "free_cash_flow": 7566, "net_change_in_cash": 4031},
        {"year": 2023, "operating_cash_flow": 13256, "capex": -8899, "free_cash_flow": 4357, "net_change_in_cash": 6701},
        {"year": 2024, "operating_cash_flow": 14100, "capex": -9400, "free_cash_flow": 4700, "net_change_in_cash": 4506},
        {"year": 2025, "operating_cash_flow": 17800, "capex": -10500, "free_cash_flow": 7300, "net_change_in_cash": 5300}
    ]
}

# Financial statements for NVDA (NVIDIA)
NVDA_FINANCIALS = {
    "income_statement": [
        {"year": 2021, "revenue": 16675, "gross_profit": 10396, "operating_income": 4532, "net_income": 4332, "eps": 0.17},
        {"year": 2022, "revenue": 26914, "gross_profit": 17475, "operating_income": 9019, "net_income": 9752, "eps": 0.39},
        {"year": 2023, "revenue": 26974, "gross_profit": 15356, "operating_income": 4224, "net_income": 4368, "eps": 0.18},
        {"year": 2024, "revenue": 60922, "gross_profit": 44301, "operating_income": 32972, "net_income": 29760, "eps": 1.19},
        {"year": 2025, "revenue": 96300, "gross_profit": 73100, "operating_income": 58400, "net_income": 53000, "eps": 2.12}
    ],
    "balance_sheet": [
        {"year": 2021, "total_assets": 28791, "total_liabilities": 11891, "cash_and_equiv": 7300, "total_debt": 7600, "equity": 16900},
        {"year": 2022, "total_assets": 44187, "total_liabilities": 17575, "cash_and_equiv": 10900, "total_debt": 11900, "equity": 26612},
        {"year": 2023, "total_assets": 41182, "total_liabilities": 19082, "cash_and_equiv": 7100, "total_debt": 12000, "equity": 22100},
        {"year": 2024, "total_assets": 65728, "total_liabilities": 22800, "cash_and_equiv": 25900, "total_debt": 11000, "equity": 42928},
        {"year": 2025, "total_assets": 98400, "total_liabilities": 26200, "cash_and_equiv": 48500, "total_debt": 8500, "equity": 72200}
    ],
    "cash_flow": [
        {"year": 2021, "operating_cash_flow": 5822, "capex": -1128, "free_cash_flow": 4694, "net_change_in_cash": 1827},
        {"year": 2022, "operating_cash_flow": 9108, "capex": -1018, "free_cash_flow": 8090, "net_change_in_cash": 3600},
        {"year": 2023, "operating_cash_flow": 5641, "capex": -1833, "free_cash_flow": 3808, "net_change_in_cash": -3800},
        {"year": 2024, "operating_cash_flow": 28090, "capex": -1250, "free_cash_flow": 26840, "net_change_in_cash": 18800},
        {"year": 2025, "operating_cash_flow": 60500, "capex": -1800, "free_cash_flow": 58700, "net_change_in_cash": 22600}
    ]
}

# Financial statements for GOOGL (Google)
GOOGL_FINANCIALS = {
    "income_statement": [
        {"year": 2021, "revenue": 257637, "gross_profit": 146698, "operating_income": 78714, "net_income": 76033, "eps": 5.61},
        {"year": 2022, "revenue": 282836, "gross_profit": 156633, "operating_income": 74842, "net_income": 59972, "eps": 4.56},
        {"year": 2023, "revenue": 307394, "gross_profit": 174244, "operating_income": 84293, "net_income": 73795, "eps": 5.80},
        {"year": 2024, "revenue": 328200, "gross_profit": 188500, "operating_income": 95600, "net_income": 82400, "eps": 6.55},
        {"year": 2025, "revenue": 362400, "gross_profit": 209500, "operating_income": 108400, "net_income": 92600, "eps": 7.45}
    ],
    "balance_sheet": [
        {"year": 2021, "total_assets": 359268, "total_liabilities": 107633, "cash_and_equiv": 20945, "total_debt": 28500, "equity": 251635},
        {"year": 2022, "total_assets": 365264, "total_liabilities": 109120, "cash_and_equiv": 21879, "total_debt": 27200, "equity": 256144},
        {"year": 2023, "total_assets": 402392, "total_liabilities": 111162, "cash_and_equiv": 24048, "total_debt": 28522, "equity": 291230},
        {"year": 2024, "total_assets": 435600, "total_liabilities": 118400, "cash_and_equiv": 31500, "total_debt": 25100, "equity": 317200},
        {"year": 2025, "total_assets": 472100, "total_liabilities": 124200, "cash_and_equiv": 36800, "total_debt": 22300, "equity": 347900}
    ],
    "cash_flow": [
        {"year": 2021, "operating_cash_flow": 91652, "capex": -24640, "free_cash_flow": 67012, "net_change_in_cash": 1827},
        {"year": 2022, "operating_cash_flow": 91495, "capex": -31485, "free_cash_flow": 60010, "net_change_in_cash": 934},
        {"year": 2023, "operating_cash_flow": 101786, "capex": -32252, "free_cash_flow": 69534, "net_change_in_cash": 2169},
        {"year": 2024, "operating_cash_flow": 108400, "capex": -38500, "free_cash_flow": 69900, "net_change_in_cash": 7452},
        {"year": 2025, "operating_cash_flow": 119500, "capex": -43000, "free_cash_flow": 76500, "net_change_in_cash": 5300}
    ]
}

STOCKS = {
    "AAPL": {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "sector": "Technology",
        "description": "Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories, and sells various related services. Its signature products include the iPhone, Mac, iPad, and Apple Watch.",
        "current_price": 185.25,
        "shares_outstanding": 15400,  # in millions
        "volatility": 0.22,
        "trend": 0.12,
        "financials": AAPL_FINANCIALS,
        "beta": 1.15,
        "wacc": 7.8,  # Discount rate (%)
        "terminal_growth": 2.5  # Terminal growth rate (%)
    },
    "MSFT": {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "sector": "Technology",
        "description": "Microsoft Corporation is an American multinational technology company. It is best known for its software products, including the Windows line of operating systems, the Microsoft 365 suite, and the Edge web browser.",
        "current_price": 420.55,
        "shares_outstanding": 7430,
        "volatility": 0.18,
        "trend": 0.15,
        "financials": MSFT_FINANCIALS,
        "beta": 0.90,
        "wacc": 7.2,
        "terminal_growth": 2.8
    },
    "TSLA": {
        "ticker": "TSLA",
        "name": "Tesla, Inc.",
        "sector": "Automotive / Clean Energy",
        "description": "Tesla, Inc. designs, develops, manufactures, sells, and leases fully electric vehicles, energy generation and storage systems, and offers services related to its products. It stands as a leader in electric vehicle adoption.",
        "current_price": 178.45,
        "shares_outstanding": 3180,
        "volatility": 0.48,
        "trend": 0.08,
        "financials": TSLA_FINANCIALS,
        "beta": 1.65,
        "wacc": 9.5,
        "terminal_growth": 3.0
    },
    "NVDA": {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "sector": "Semiconductors",
        "description": "NVIDIA Corporation designs graphics processing units (GPUs) for the gaming and professional markets, as well as system on a chip units (SoCs) for the mobile computing and automotive market. It is a pioneer in Artificial Intelligence hardware.",
        "current_price": 875.12,
        "shares_outstanding": 25000,
        "volatility": 0.42,
        "trend": 0.35,
        "financials": NVDA_FINANCIALS,
        "beta": 1.70,
        "wacc": 9.0,
        "terminal_growth": 3.0
    },
    "GOOGL": {
        "ticker": "GOOGL",
        "name": "Alphabet Inc.",
        "sector": "Technology / Internet",
        "description": "Alphabet Inc. is a multinational conglomerate holding company. It is the parent company of Google, YouTube, and several former Google subsidiaries, operating across search, advertising, cloud computing, and hardware.",
        "current_price": 165.80,
        "shares_outstanding": 12560,
        "volatility": 0.20,
        "trend": 0.14,
        "financials": GOOGL_FINANCIALS,
        "beta": 1.10,
        "wacc": 8.0,
        "terminal_growth": 2.5
    }
}

# Pre-generate historical prices to make the API faster and deterministic per run
random.seed(42)  # For reproducible random walk
for ticker, data in STOCKS.items():
    data["history"] = generate_stock_history(
        start_price=data["current_price"] * 0.8,  # Start a bit lower
        trend=data["trend"],
        volatility=data["volatility"],
        days=365
    )
    # Make sure the last history point matches the current price
    data["history"][-1]["close"] = data["current_price"]
