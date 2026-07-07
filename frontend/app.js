// AuraFinance Client Core Logic

// Fallback high-fidelity seed data if Flask backend is offline
const MOCK_DATA = {
    "AAPL": {
        "ticker": "AAPL", "name": "Apple Inc.", "sector": "Technology",
        "description": "Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories, and sells various related services. Its signature products include the iPhone, Mac, iPad, and Apple Watch.",
        "current_price": 185.25, "shares_outstanding": 15400, "beta": 1.15, "wacc": 7.8, "terminal_growth": 2.5,
        "financials": {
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
    },
    "MSFT": {
        "ticker": "MSFT", "name": "Microsoft Corporation", "sector": "Technology",
        "description": "Microsoft Corporation is an American multinational technology company. It is best known for its software products, including the Windows line of operating systems, the Microsoft 365 suite, and the Edge web browser.",
        "current_price": 420.55, "shares_outstanding": 7430, "beta": 0.90, "wacc": 7.2, "terminal_growth": 2.8,
        "financials": {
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
    },
    "TSLA": {
        "ticker": "TSLA", "name": "Tesla, Inc.", "sector": "Automotive / Clean Energy",
        "description": "Tesla, Inc. designs, develops, manufactures, sells, and leases fully electric vehicles, energy generation and storage systems, and offers services related to its products. It stands as a leader in electric vehicle adoption.",
        "current_price": 178.45, "shares_outstanding": 3180, "beta": 1.65, "wacc": 9.5, "terminal_growth": 3.0,
        "financials": {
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
                {"year": 2021, "operating_cash_flow": 104038, "capex": -9716, "free_cash_flow": 94322, "net_change_in_cash": -5735},
                {"year": 2022, "operating_cash_flow": 122151, "capex": -10708, "free_cash_flow": 111443, "net_change_in_cash": -10952},
                {"year": 2023, "operating_cash_flow": 110543, "capex": -10959, "free_cash_flow": 99584, "net_change_in_cash": 5760},
                {"year": 2024, "operating_cash_flow": 14100, "capex": -9400, "free_cash_flow": 4700, "net_change_in_cash": 4506},
                {"year": 2025, "operating_cash_flow": 17800, "capex": -10500, "free_cash_flow": 7300, "net_change_in_cash": 5300}
            ]
        }
    },
    "NVDA": {
        "ticker": "NVDA", "name": "NVIDIA Corporation", "sector": "Semiconductors",
        "description": "NVIDIA Corporation designs graphics processing units (GPUs) for the gaming and professional markets, as well as system on a chip units (SoCs) for the mobile computing and automotive market. It is a pioneer in Artificial Intelligence hardware.",
        "current_price": 875.12, "shares_outstanding": 25000, "beta": 1.70, "wacc": 9.0, "terminal_growth": 3.0,
        "financials": {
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
    },
    "GOOGL": {
        "ticker": "GOOGL", "name": "Alphabet Inc.", "sector": "Technology / Internet",
        "description": "Alphabet Inc. is a multinational conglomerate holding company. It is the parent company of Google, YouTube, and several former Google subsidiaries, operating across search, advertising, cloud computing, and hardware.",
        "current_price": 165.80, "shares_outstanding": 12560, "beta": 1.10, "wacc": 8.0, "terminal_growth": 2.5,
        "financials": {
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
    }
};

// Generate mock history in frontend for fallback mode
function generateLocalHistory(currentPrice, trend, volatility) {
    let prices = [];
    let price = currentPrice * 0.8;
    let date = new Date();
    date.setDate(date.getDate() - 365);
    for (let i = 0; i < 365; i++) {
        let dailyReturn = (trend / 252) + (volatility / Math.sqrt(252)) * ((Math.random() + Math.random() + Math.random() - 1.5) * 1.414);
        price = Math.max(1.0, price * (1 + dailyReturn));
        prices.push({
            date: date.toISOString().split('T')[0],
            close: parseFloat(price.toFixed(2))
        });
        date.setDate(date.getDate() + 1);
    }
    prices[prices.length - 1].close = currentPrice;
    return prices;
}

// Populate local mock stock historical timelines
Object.keys(MOCK_DATA).forEach(ticker => {
    const stock = MOCK_DATA[ticker];
    stock.history = generateLocalHistory(stock.current_price, 0.12, 0.22);
});

// App State Management
class AuraFinanceApp {
    constructor() {
        this.stocks = {};
        this.currentTicker = "AAPL";
        this.isOffline = true;
        this.apiUrl = window.location.origin; // e.g. http://127.0.0.1:5000
        this.portfolio = {
            "AAPL": 300,
            "MSFT": 150,
            "NVDA": 100,
            "GOOGL": 200,
            "TSLA": 120
        };
        this.activeView = "overview";
        this.activeStatementTab = "income_statement";
    }

    async init() {
        this.setupNavigation();
        this.setupEventListeners();
        await this.checkConnectionAndLoadData();
        this.initTickerTape();
        this.switchView("overview");
    }

    setupNavigation() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const targetView = e.currentTarget.getAttribute('data-view');
                this.switchView(targetView);
            });
        });
    }

    setupEventListeners() {
        // Ticker selection dropdowns
        document.getElementById('explorer-ticker-select').addEventListener('change', (e) => {
            this.currentTicker = e.target.value;
            this.syncDropdowns();
            this.renderExplorerView();
        });
        document.getElementById('statements-ticker-select').addEventListener('change', (e) => {
            this.currentTicker = e.target.value;
            this.syncDropdowns();
            this.renderStatementsView();
        });
        document.getElementById('dcf-ticker-select').addEventListener('change', (e) => {
            this.currentTicker = e.target.value;
            this.syncDropdowns();
            this.loadDCFParams();
            this.calculateDCF();
        });

        // Timeframe selector buttons inside Market Explorer
        document.querySelectorAll('.timeframe-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.timeframe-btn').forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
                this.renderExplorerView();
            });
        });

        // Statement tabs (Income Statement / Balance Sheet / Cash Flow)
        document.querySelectorAll('.tab-btn').forEach(tab => {
            tab.addEventListener('click', (e) => {
                document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
                e.currentTarget.classList.add('active');
                this.activeStatementTab = e.currentTarget.getAttribute('data-statement');
                this.renderStatementsView();
            });
        });

        // DCF Sliders
        const sliders = [
            { id: 'slider-rev-growth', valId: 'val-rev-growth', key: 'revenue_growth', pct: true },
            { id: 'slider-opt-margin', valId: 'val-opt-margin', key: 'operating_margin', pct: true },
            { id: 'slider-wacc', valId: 'val-wacc', key: 'discount_rate', pct: true },
            { id: 'slider-terminal-growth', valId: 'val-terminal-growth', key: 'terminal_growth', pct: true },
            { id: 'slider-tax-rate', valId: 'val-tax-rate', key: 'tax_rate', pct: true }
        ];

        sliders.forEach(slider => {
            const el = document.getElementById(slider.id);
            el.addEventListener('input', (e) => {
                const val = parseFloat(e.target.value);
                document.getElementById(slider.valId).textContent = val.toFixed(slider.pct ? 1 : 0) + '%';
                this.calculateDCF();
            });
        });

        // AI Chat Send button
        document.getElementById('chat-send-btn').addEventListener('click', () => this.handleChatInput());
        document.getElementById('chat-user-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleChatInput();
            }
        });
    }

    syncDropdowns() {
        document.getElementById('explorer-ticker-select').value = this.currentTicker;
        document.getElementById('statements-ticker-select').value = this.currentTicker;
        document.getElementById('dcf-ticker-select').value = this.currentTicker;
    }

    async checkConnectionAndLoadData() {
        const indicator = document.getElementById('connection-indicator');
        const statusText = document.getElementById('connection-status-text');
        
        try {
            // Check if Flask backend is available
            const response = await fetch(`${this.apiUrl}/api/stocks`);
            if (response.ok) {
                const data = await response.json();
                
                // Store list of tickers
                this.isOffline = false;
                indicator.style.backgroundColor = 'var(--success)';
                indicator.style.boxShadow = '0 0 10px var(--success)';
                statusText.textContent = 'API Connected';
                
                // Load details for each ticker from server
                for (let stockSummary of data) {
                    const detailRes = await fetch(`${this.apiUrl}/api/stocks/${stockSummary.ticker}`);
                    const detailData = await detailRes.json();
                    
                    const financialsRes = await fetch(`${this.apiUrl}/api/stocks/${stockSummary.ticker}/financials`);
                    const financialsData = await financialsRes.json();
                    
                    detailData.financials = financialsData;
                    this.stocks[stockSummary.ticker] = detailData;
                }
            } else {
                throw new Error("API failed");
            }
        } catch (e) {
            console.warn("Backend API offline. Switching to high-fidelity Offline fallback mode.", e);
            this.isOffline = true;
            indicator.style.backgroundColor = 'var(--warning)';
            indicator.style.boxShadow = '0 0 10px var(--warning)';
            statusText.textContent = 'Demo Mode (Offline)';
            this.stocks = MOCK_DATA;
        }

        // Initialize selectors
        this.populateSelectors();
        this.loadDCFParams();
    }

    populateSelectors() {
        const selects = ['explorer-ticker-select', 'statements-ticker-select', 'dcf-ticker-select'];
        selects.forEach(selectId => {
            const selectEl = document.getElementById(selectId);
            selectEl.innerHTML = '';
            Object.keys(this.stocks).forEach(ticker => {
                const option = document.createElement('option');
                option.value = ticker;
                option.textContent = `${ticker} - ${this.stocks[ticker].name}`;
                selectEl.appendChild(option);
            });
        });
        this.syncDropdowns();
    }

    initTickerTape() {
        const tape = document.getElementById('header-ticker-tape');
        tape.innerHTML = '';
        
        // Double tickers list to enable seamless CSS loop
        const doubleTickers = [...Object.keys(this.stocks), ...Object.keys(this.stocks)];
        
        doubleTickers.forEach(ticker => {
            const stock = this.stocks[ticker];
            const history = stock.history;
            
            // Calculate today's delta from last history points
            let lastPrice = stock.current_price;
            let prevPrice = history[history.length - 2]?.close || (lastPrice * 0.98);
            let diff = lastPrice - prevPrice;
            let pct = (diff / prevPrice) * 100;
            
            const isUp = diff >= 0;
            const sign = isUp ? '+' : '';
            const trendClass = isUp ? 'up' : 'down';
            const arrow = isUp ? '▲' : '▼';
            
            const item = document.createElement('span');
            item.className = 'ticker-item';
            item.innerHTML = `
                <span class="ticker-symbol">${ticker}</span>
                <span class="ticker-price">$${lastPrice.toFixed(2)}</span>
                <span class="ticker-change ${trendClass}">${arrow} ${sign}${pct.toFixed(2)}%</span>
            `;
            tape.appendChild(item);
        });
    }

    switchView(viewId) {
        this.activeView = viewId;
        
        // Update navigation UI links
        document.querySelectorAll('.nav-item').forEach(item => {
            if (item.getAttribute('data-view') === viewId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Toggle active viewport container
        document.querySelectorAll('.view-container').forEach(view => {
            if (view.id === `view-${viewId}`) {
                view.classList.add('active');
            } else {
                view.classList.remove('active');
            }
        });

        // Trigger individual view render logic
        if (viewId === "overview") this.renderOverviewView();
        else if (viewId === "explorer") this.renderExplorerView();
        else if (viewId === "statements") this.renderStatementsView();
        else if (viewId === "dcf") {
            this.loadDCFParams();
            this.calculateDCF();
        }
    }

    /* VIEW COMPONENT RENDERING */

    renderOverviewView() {
        let totalHoldingsValue = 0.0;
        let dayPL = 0.0;
        
        const labels = [];
        const allocationValues = [];
        const assetList = document.getElementById('portfolio-asset-list');
        assetList.innerHTML = '';
        
        const watchlistTbody = document.getElementById('overview-watchlist-tbody');
        watchlistTbody.innerHTML = '';
        
        // Colors corresponding to doughnut sectors
        const bgColors = ['#6366f1', '#00f2fe', '#a855f7', '#10b981', '#f43f5e'];

        let index = 0;
        Object.keys(this.portfolio).forEach(ticker => {
            const shares = this.portfolio[ticker];
            const stock = this.stocks[ticker];
            if (!stock) return;

            const val = shares * stock.current_price;
            totalHoldingsValue += val;
            
            // Calculate daily change
            const yesterdayPrice = stock.history[stock.history.length - 2]?.close || (stock.current_price * 0.98);
            const deltaPrice = stock.current_price - yesterdayPrice;
            dayPL += shares * deltaPrice;

            labels.push(ticker);
            allocationValues.push(val);
            
            // Add custom asset pill in HTML breakdown list
            const percentage = 0.0; // calculated below
            const rowColor = bgColors[index % bgColors.length];
            
            const listRow = document.createElement('div');
            listRow.className = 'metric-row';
            listRow.style.borderLeft = `3px solid ${rowColor}`;
            listRow.style.paddingLeft = '12px';
            listRow.innerHTML = `
                <div style="display: flex; flex-direction: column;">
                    <span style="font-weight: 700; color: #ffffff;">${ticker}</span>
                    <span style="font-size: 11px; color: var(--text-muted);">${shares} Shares</span>
                </div>
                <div style="text-align: right; display: flex; flex-direction: column;">
                    <span style="font-weight: 600; color: #ffffff;" id="alloc-val-${ticker}">$${val.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    <span style="font-size: 11px; color: var(--text-secondary);" id="alloc-pct-${ticker}">0%</span>
                </div>
            `;
            assetList.appendChild(listRow);
            index++;
        });

        // Update total portfolio value cards
        document.querySelector('.grid-4 .card:nth-child(1) .card-value').textContent = 
            `$${totalHoldingsValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        
        // Calculate Day P/L %
        const prevTotalValue = totalHoldingsValue - dayPL;
        const plPct = (dayPL / prevTotalValue) * 100;
        
        const plValueEl = document.getElementById('day-pl-value');
        const plTrendEl = document.getElementById('day-pl-trend');
        
        plValueEl.textContent = `${dayPL >= 0 ? '+' : ''}$${dayPL.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        plTrendEl.textContent = `${dayPL >= 0 ? '+' : ''}${plPct.toFixed(2)}%`;
        
        if (dayPL >= 0) {
            plTrendEl.className = "trend up";
            plValueEl.style.color = "var(--success)";
        } else {
            plTrendEl.className = "trend down";
            plValueEl.style.color = "var(--danger)";
        }

        // Render Portfolio doughnut
        if (window.AuraCharts) {
            window.AuraCharts.renderPortfolioChart('portfolioAllocationChart', labels, allocationValues);
        }

        // Update allocation percentage metrics text in list
        labels.forEach(ticker => {
            const sharesVal = this.portfolio[ticker] * this.stocks[ticker].current_price;
            const pct = (sharesVal / totalHoldingsValue) * 100;
            const pctEl = document.getElementById(`alloc-pct-${ticker}`);
            if (pctEl) pctEl.textContent = `${pct.toFixed(1)}%`;
        });

        // Watchlist rendering
        Object.keys(this.stocks).forEach(ticker => {
            const stock = this.stocks[ticker];
            const history = stock.history;
            const yesterdayPrice = history[history.length - 2]?.close || (stock.current_price * 0.98);
            const delta = stock.current_price - yesterdayPrice;
            const pct = (delta / yesterdayPrice) * 100;
            
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-weight: 700; color: var(--accent);">${ticker}</td>
                <td>${stock.name}</td>
                <td style="font-family: var(--font-heading); font-weight: 600;">$${stock.current_price.toFixed(2)}</td>
                <td>
                    <span class="trend ${delta >= 0 ? 'up' : 'down'}">
                        ${delta >= 0 ? '▲ +' : '▼ '}${pct.toFixed(2)}%
                    </span>
                </td>
                <td>$${(stock.shares_outstanding * stock.current_price / 1000).toFixed(2)}B</td>
                <td>${stock.beta.toFixed(2)}</td>
                <td>
                    <button class="timeframe-btn" style="background: rgba(255,255,255,0.05); color: #fff;" onclick="app.inspectStock('${ticker}')">Analyze</button>
                </td>
            `;
            watchlistTbody.appendChild(tr);
        });
    }

    inspectStock(ticker) {
        this.currentTicker = ticker;
        this.syncDropdowns();
        this.switchView('explorer');
    }

    renderExplorerView() {
        const stock = this.stocks[this.currentTicker];
        if (!stock) return;

        // Render company card info
        document.getElementById('company-profile-name').textContent = stock.name;
        document.getElementById('company-profile-sector').textContent = stock.sector;
        document.getElementById('company-profile-desc').textContent = stock.description;
        document.getElementById('company-metric-shares').textContent = (stock.shares_outstanding / 1000).toFixed(2) + 'B';
        document.getElementById('company-metric-beta').textContent = stock.beta.toFixed(2);
        document.getElementById('company-metric-price').textContent = `$${stock.current_price.toFixed(2)}`;

        // Process active timeframe duration
        const timeframeBtn = document.querySelector('.timeframe-btn.active');
        const days = parseInt(timeframeBtn?.getAttribute('data-days') || '180');
        
        const historySlice = stock.history.slice(-days);
        
        // Calculate chart header percentage delta
        const firstPrice = historySlice[0]?.close || stock.current_price;
        const lastPrice = historySlice[historySlice.length - 1]?.close || stock.current_price;
        const delta = lastPrice - firstPrice;
        const pct = (delta / firstPrice) * 100;
        
        const trendEl = document.getElementById('explorer-price-change-trend');
        trendEl.textContent = `${delta >= 0 ? '▲ +' : '▼ '}${pct.toFixed(2)}% (${days} Days)`;
        trendEl.className = `trend ${delta >= 0 ? 'up' : 'down'}`;

        document.getElementById('explorer-chart-title').textContent = `${stock.ticker} Price Trend`;

        // Render line chart
        const strokeColor = delta >= 0 ? '#10b981' : '#f43f5e';
        if (window.AuraCharts) {
            window.AuraCharts.renderHistoricalChart('stockHistoricalChart', historySlice, stock.ticker, strokeColor);
        }
    }

    renderStatementsView() {
        const stock = this.stocks[this.currentTicker];
        if (!stock) return;

        const statementData = stock.financials[this.activeStatementTab];
        if (!statementData || statementData.length === 0) return;

        const thead = document.getElementById('financials-table-thead');
        const tbody = document.getElementById('financials-table-tbody');
        
        thead.innerHTML = '';
        tbody.innerHTML = '';

        // Generate dynamic table columns header (Years)
        const years = statementData.map(item => item.year);
        
        const headerTr = document.createElement('tr');
        headerTr.innerHTML = '<th>Line Item (USD Millions)</th>';
        years.forEach(year => {
            headerTr.innerHTML += `<th style="text-align: right;">FY ${year}</th>`;
        });
        thead.appendChild(headerTr);

        // Define statement breakdown mapping
        let rowsMapping = [];
        if (this.activeStatementTab === 'income_statement') {
            rowsMapping = [
                { label: 'Total Revenue', key: 'revenue' },
                { label: 'Gross Profit', key: 'gross_profit' },
                { label: 'Operating Income (EBIT)', key: 'operating_income' },
                { label: 'Net Income', key: 'net_income' },
                { label: 'Earnings Per Share (EPS)', key: 'eps', formatAsDecimal: true }
            ];
        } else if (this.activeStatementTab === 'balance_sheet') {
            rowsMapping = [
                { label: 'Total Assets', key: 'total_assets' },
                { label: 'Total Liabilities', key: 'total_liabilities' },
                { label: 'Cash & Cash Equivalents', key: 'cash_and_equiv' },
                { label: 'Total Debt', key: 'total_debt' },
                { label: 'Total Shareholders\' Equity', key: 'equity' }
            ];
        } else if (this.activeStatementTab === 'cash_flow') {
            rowsMapping = [
                { label: 'Cash Flow from Operations', key: 'operating_cash_flow' },
                { label: 'Capital Expenditures (CapEx)', key: 'capex' },
                { label: 'Free Cash Flow', key: 'free_cash_flow' },
                { label: 'Net Change in Cash', key: 'net_change_in_cash' }
            ];
        }

        // Render row item cells
        rowsMapping.forEach(rowDef => {
            const tr = document.createElement('tr');
            
            // Bold header main metrics
            const isMainRow = ['Total Revenue', 'Net Income', 'Total Assets', 'Total Shareholders\' Equity', 'Free Cash Flow'].includes(rowDef.label);
            const style = isMainRow ? 'style="font-weight: 700; color: #ffffff;"' : '';
            
            let rowHtml = `<td ${style}>${rowDef.label}</td>`;
            
            statementData.forEach(yearData => {
                const val = yearData[rowDef.key];
                const displayVal = rowDef.formatAsDecimal 
                    ? `$${val.toFixed(2)}`
                    : (val < 0 ? `($${Math.abs(val).toLocaleString()})` : `$${val.toLocaleString()}`);
                
                const valColor = val < 0 && !rowDef.formatAsDecimal ? 'color: var(--danger);' : '';
                
                rowHtml += `<td style="text-align: right; font-family: var(--font-heading); ${valColor} ${isMainRow ? 'font-weight: 700;' : ''}">${displayVal}</td>`;
            });
            
            tr.innerHTML = rowHtml;
            tbody.appendChild(tr);
        });
    }

    loadDCFParams() {
        const stock = this.stocks[this.currentTicker];
        if (!stock) return;

        // Default slider settings based on stock
        document.getElementById('slider-rev-growth').value = 8.0;
        document.getElementById('val-rev-growth').textContent = '8.0%';
        
        // Approximate standard operating margins
        let defaultMargin = 25.0;
        if (stock.ticker === "AAPL") defaultMargin = 31.0;
        else if (stock.ticker === "MSFT") defaultMargin = 43.0;
        else if (stock.ticker === "NVDA") defaultMargin = 55.0;
        else if (stock.ticker === "GOOGL") defaultMargin = 28.0;
        else if (stock.ticker === "TSLA") defaultMargin = 9.0;
        
        document.getElementById('slider-opt-margin').value = defaultMargin;
        document.getElementById('val-opt-margin').textContent = defaultMargin.toFixed(1) + '%';
        
        document.getElementById('slider-wacc').value = stock.wacc;
        document.getElementById('val-wacc').textContent = stock.wacc.toFixed(1) + '%';
        
        document.getElementById('slider-terminal-growth').value = stock.terminal_growth;
        document.getElementById('val-terminal-growth').textContent = stock.terminal_growth.toFixed(1) + '%';
        
        document.getElementById('slider-tax-rate').value = 21.0;
        document.getElementById('val-tax-rate').textContent = '21.0%';
    }

    calculateDCF() {
        const stock = this.stocks[this.currentTicker];
        if (!stock) return;

        // Extract inputs from sliders
        const revGrowth = parseFloat(document.getElementById('slider-rev-growth').value) / 100.0;
        const optMargin = parseFloat(document.getElementById('slider-opt-margin').value) / 100.0;
        const wacc = parseFloat(document.getElementById('slider-wacc').value) / 100.0;
        const terminalGrowth = parseFloat(document.getElementById('slider-terminal-growth').value) / 100.0;
        const taxRate = parseFloat(document.getElementById('slider-tax-rate').value) / 100.0;

        // Base financials
        const financials = stock.financials;
        const baseRevenue = financials.income_statement[financials.income_statement.length - 1].revenue;
        const baseCash = financials.balance_sheet[financials.balance_sheet.length - 1].cash_and_equiv;
        const baseDebt = financials.balance_sheet[financials.balance_sheet.length - 1].total_debt;
        const shares = stock.shares_outstanding;
        
        // Calculate 5-year projections
        const projections = [];
        let currentRev = baseRevenue;
        let totalPvFcf = 0.0;

        for (let year = 1; year <= 5; year++) {
            const projRev = currentRev * (1 + revGrowth);
            const projEbit = projRev * optMargin;
            const projTaxes = projEbit * taxRate;
            
            // Reinvestment rate approximated at 15% of Operating profit
            const reinvestment = projEbit * 0.15;
            const projFcf = projEbit * (1 - taxRate) - reinvestment;
            
            const pvFactor = 1 / Math.pow((1 + wacc), year);
            const pvFcf = projFcf * pvFactor;
            
            totalPvFcf += pvFcf;

            projections.push({
                year: 2025 + year,
                revenue: projRev,
                ebit: projEbit,
                taxes: projTaxes,
                fcf: projFcf,
                pvFcf: pvFcf
            });
            currentRev = projRev;
        }

        // Terminal value calculation
        const fcf5 = projections[projections.length - 1].fcf;
        
        // Handle negative denominator
        let adjustedWacc = wacc;
        if (adjustedWacc <= terminalGrowth) {
            adjustedWacc = terminalGrowth + 0.01;
        }
        
        const terminalValue = (fcf5 * (1 + terminalGrowth)) / (adjustedWacc - terminalGrowth);
        const pvTerminalValue = terminalValue / Math.pow((1 + adjustedWacc), 5);
        
        const enterpriseValue = totalPvFcf + pvTerminalValue;
        const netDebt = baseDebt - baseCash;
        const equityValue = enterpriseValue - netDebt;
        const fairValuePerShare = equityValue / shares;
        
        const marketPrice = stock.current_price;
        const upside = ((fairValuePerShare - marketPrice) / marketPrice) * 100;

        // Render Outputs in HTML
        document.getElementById('dcf-market-price').textContent = `$${marketPrice.toFixed(2)}`;
        document.getElementById('dcf-ev').textContent = `$${(enterpriseValue / 1000).toFixed(2)}B`;
        document.getElementById('dcf-net-debt').textContent = `$${(netDebt / 1000).toFixed(2)}B`;
        document.getElementById('dcf-equity-val').textContent = `$${(equityValue / 1000).toFixed(2)}B`;
        
        const fairValEl = document.getElementById('dcf-fair-value');
        fairValEl.textContent = `$${fairValuePerShare.toFixed(2)}`;

        const upsidePill = document.getElementById('dcf-upside-pill');
        upsidePill.textContent = `${upside >= 0 ? '+' : ''}${upside.toFixed(1)}% ${upside >= 0 ? 'Upside' : 'Downside'}`;
        
        if (upside >= 0) {
            upsidePill.className = "upside-pill undervalued";
            fairValEl.style.color = "var(--success)";
        } else {
            upsidePill.className = "upside-pill overvalued";
            fairValEl.style.color = "var(--danger)";
        }

        // Adjust SVG Radial Gauge Meter
        // Clamping upside from -50% to +50%
        const minRange = -50;
        const maxRange = 50;
        const clampedUpside = Math.max(minRange, Math.min(maxRange, upside));
        const fillPercentage = (clampedUpside - minRange) / (maxRange - minRange); // 0 to 1
        
        // Gauge stroke dashoffset calculation (path length is ~251.2)
        const pathLength = 251.2;
        const offset = pathLength * (1 - fillPercentage);
        document.getElementById('dcf-gauge-fill').style.strokeDashoffset = offset;

        // Render Projections Table
        const tbody = document.getElementById('dcf-projection-tbody');
        tbody.innerHTML = '';
        
        projections.forEach(row => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-weight: 600;">FY ${row.year}</td>
                <td style="font-family: var(--font-heading); text-align: right;">$${row.revenue.toLocaleString(undefined, {maximumFractionDigits:0})}M</td>
                <td style="font-family: var(--font-heading); text-align: right;">$${row.ebit.toLocaleString(undefined, {maximumFractionDigits:0})}M</td>
                <td style="font-family: var(--font-heading); text-align: right;">$${row.taxes.toLocaleString(undefined, {maximumFractionDigits:0})}M</td>
                <td style="font-family: var(--font-heading); text-align: right; color: var(--accent); font-weight:600;">$${row.fcf.toLocaleString(undefined, {maximumFractionDigits:0})}M</td>
                <td style="font-family: var(--font-heading); text-align: right; color: #ffffff; font-weight:700;">$${row.pvFcf.toLocaleString(undefined, {maximumFractionDigits:0})}M</td>
            `;
            tbody.appendChild(tr);
        });
    }

    /* AI FINANCIAL ADVISOR SIMULATOR */

    handleChatInput() {
        const inputEl = document.getElementById('chat-user-input');
        const query = inputEl.value.trim();
        if (!query) return;

        // Render User Bubble
        this.appendChatBubble(query, 'user');
        inputEl.value = '';

        // AutoScroll
        const chatBox = document.getElementById('chat-box-area');
        chatBox.scrollTop = chatBox.scrollHeight;

        // Generate narrative response
        setTimeout(() => {
            const reply = this.getAIAdvisorResponse(query);
            this.appendChatBubble(reply, 'bot');
            chatBox.scrollTop = chatBox.scrollHeight;
        }, 800);
    }

    appendChatBubble(text, sender) {
        const chatBox = document.getElementById('chat-box-area');
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${sender}`;
        bubble.innerHTML = text;
        chatBox.appendChild(bubble);
    }

    getAIAdvisorResponse(query) {
        const q = query.toLowerCase();
        
        // Find matching ticker in user query
        let matchedTicker = null;
        Object.keys(this.stocks).forEach(ticker => {
            if (q.includes(ticker.toLowerCase()) || q.includes(this.stocks[ticker].name.toLowerCase().split(' ')[0])) {
                matchedTicker = ticker;
            }
        });

        if (matchedTicker) {
            const stock = this.stocks[matchedTicker];
            const currentPrice = stock.current_price;
            const financials = stock.financials;
            const revGrowth = 8.0; // standard model growth default
            
            // Calculate a temporary fair value for comparison
            let defaultMargin = 25.0;
            if (stock.ticker === "AAPL") defaultMargin = 31.0;
            else if (stock.ticker === "MSFT") defaultMargin = 43.0;
            else if (stock.ticker === "NVDA") defaultMargin = 55.0;
            else if (stock.ticker === "GOOGL") defaultMargin = 28.0;
            else if (stock.ticker === "TSLA") defaultMargin = 9.0;
            
            const waccDec = stock.wacc / 100;
            const termDec = stock.terminal_growth / 100;
            const marginDec = defaultMargin / 100;
            
            const baseRevenue = financials.income_statement[financials.income_statement.length - 1].revenue;
            const baseCash = financials.balance_sheet[financials.balance_sheet.length - 1].cash_and_equiv;
            const baseDebt = financials.balance_sheet[financials.balance_sheet.length - 1].total_debt;
            
            // 5 year quick projection
            let totalPv = 0;
            let currentRev = baseRevenue;
            for(let i=1; i<=5; i++) {
                currentRev *= 1.08;
                let ebit = currentRev * marginDec;
                let fcf = ebit * (1 - 0.21) - (ebit * 0.15); // tax & reinvestment
                totalPv += fcf / Math.pow((1 + waccDec), i);
            }
            const fcf5 = (baseRevenue * Math.pow(1.08, 5)) * marginDec * 0.79 * 0.85;
            const tv = (fcf5 * (1 + termDec)) / (waccDec - termDec);
            const pvTv = tv / Math.pow(1 + waccDec, 5);
            const ev = totalPv + pvTv;
            const equity = ev - (baseDebt - baseCash);
            const fairValue = equity / stock.shares_outstanding;
            const upside = ((fairValue - currentPrice) / currentPrice) * 100;

            const isUndervalued = upside >= 0;

            if (q.includes('valuation') || q.includes('dcf') || q.includes('dcf model') || q.includes('fair') || q.includes('price')) {
                return `
                    <strong>AI Valuation Analysis for ${stock.name} (${stock.ticker}):</strong>
                    <br><br>
                    • <strong>Current Market Quote:</strong> $${currentPrice.toFixed(2)}
                    <br>
                    • <strong>Estimated Intrinsic Value:</strong> $${fairValue.toFixed(2)}
                    <br>
                    • <strong>Upside Potential:</strong> <span style="color: ${isUndervalued ? 'var(--success)' : 'var(--danger)'}; font-weight: 700;">${upside.toFixed(1)}%</span>
                    <br><br>
                    <strong>Key Valuation Drivers:</strong>
                    <br>
                    • WACC (Discount Rate) is set to <strong>${stock.wacc.toFixed(1)}%</strong> based on a beta of <strong>${stock.beta.toFixed(2)}</strong>.
                    <br>
                    • Revenue Growth of <strong>8.0%</strong> and operating margins of <strong>${defaultMargin.toFixed(1)}%</strong> projects a year 5 FCF of <strong>$${Math.round(fcf5).toLocaleString()}M</strong>.
                    <br><br>
                    <em>Verdict:</em> The asset appears <strong>${isUndervalued ? 'undervalued and offers a solid margin of safety' : 'overvalued relative to conservative cash projections'}</strong>. Adjust the sliders in the <strong>DCF Valuation</strong> panel to see how margin expansion or faster revenue growth impacts the fair value.
                `;
            }

            if (q.includes('profitability') || q.includes('ratio') || q.includes('growth')) {
                const margins = (financials.income_statement[4].gross_profit / financials.income_statement[4].revenue * 100).toFixed(1);
                const netIncomeMargin = (financials.income_statement[4].net_income / financials.income_statement[4].revenue * 100).toFixed(1);
                const debtToEquity = (financials.balance_sheet[4].total_debt / financials.balance_sheet[4].equity * 100).toFixed(1);

                return `
                    <strong>Financial Health Dashboard: ${stock.ticker} (FY 2025):</strong>
                    <br><br>
                    • <strong>Gross Profit Margin:</strong> ${margins}%
                    <br>
                    • <strong>Net Profit Margin:</strong> ${netIncomeMargin}%
                    <br>
                    • <strong>Debt-to-Equity Ratio:</strong> ${debtToEquity}%
                    <br>
                    • <strong>Operating Leverage:</strong> High. FY 2025 Revenue was <strong>$${financials.income_statement[4].revenue.toLocaleString()}M</strong> resulting in <strong>$${financials.income_statement[4].operating_income.toLocaleString()}M</strong> EBIT.
                    <br><br>
                    <strong>Insights:</strong>
                    <br>
                    ${stock.ticker === 'NVDA' ? 'NVIDIA shows best-in-class operating leverage driven by high demand for Hopper/Blackwell architectures, leading to net profit margins exceeding 50%.' : ''}
                    ${stock.ticker === 'AAPL' ? 'Apple displays consistent cash generation. Its Debt-to-Equity is relatively stable, backed by massive cash reserves of over $38.5B.' : ''}
                    ${stock.ticker === 'MSFT' ? 'Microsoft cloud expansion yields an operating margin of 45%. Reinvestment in OpenAI initiatives highlights robust growth outlook.' : ''}
                    ${stock.ticker === 'TSLA' ? 'Tesla margins have compressed slightly due to price discounts and capital spending, but liquidity remains strong with $38.9B cash.' : ''}
                    ${stock.ticker === 'GOOGL' ? 'Google displays high liquidity with a low Debt-to-Equity, and is heavily funded by advertising search and YouTube.' : ''}
                `;
            }

            return `
                <strong>Insight Report for ${stock.name} (${stock.ticker}):</strong>
                <br><br>
                ${stock.description}
                <br><br>
                To perform an interactive analysis, click <strong>Analyze</strong> inside the Watchlist or navigate to:
                <br>
                • <strong>Market Explorer:</strong> Examine price trends.
                <br>
                • <strong>Financials:</strong> View 5 years of historical records.
                <br>
                • <strong>DCF Valuation:</strong> Test your personal valuation thesis.
            `;
        }

        if (q.includes('compare') || q.includes('versus') || q.includes('vs')) {
            return `
                <strong>AI Strategic Comparison:</strong>
                <br><br>
                • <strong>NVDA vs MSFT:</strong> NVIDIA showcases explosive revenue growth (+58% in FY 2025) and premium pricing power, but has a higher beta (1.70) and higher capital cost. Microsoft offers a wider product moat (Office, Windows, Cloud), highly predictable cash flows, lower WACC (7.2%), and lower market risk (beta 0.90).
                <br><br>
                • <strong>AAPL vs GOOGL:</strong> Apple relies on hardware ecosystems (iPhone, iPad) and services lock-in, yielding high stable cash flows. Google is search/ad dominant with cloud expanding, holding a similar beta (1.10) and low capital leverage.
            `;
        }

        return `
            I'm happy to help you with financial formulas, asset metrics, or DCF projections.
            <br><br>
            Please mention a company ticker (e.g., <strong>AAPL</strong>, <strong>MSFT</strong>, <strong>NVDA</strong>, <strong>TSLA</strong>, or <strong>GOOGL</strong>) in your query for targeted analysis.
        `;
    }
}

// Global initialization
document.addEventListener('DOMContentLoaded', () => {
    window.app = new AuraFinanceApp();
    window.app.init();
});
