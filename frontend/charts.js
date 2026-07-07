// Charting module for AuraFinance
// Uses Chart.js globally

const AuraCharts = {
    portfolioChart: null,
    historyChart: null,

    // Helper to generate nice gradient colors for Chart.js
    getGlowGradient(ctx, colorHex, opacityStart = 0.4, opacityEnd = 0.0) {
        const chartArea = ctx.canvas.getBoundingClientRect();
        const gradient = ctx.createLinearGradient(0, 0, 0, chartArea.height || 350);
        
        // Convert hex to rgb
        const hex = colorHex.replace('#', '');
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        
        gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${opacityStart})`);
        gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, ${opacityEnd})`);
        return gradient;
    },

    // Renders the portfolio allocation doughnut chart
    renderPortfolioChart(canvasId, labels, data) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        // Destroy existing chart to prevent hover overlap bugs
        if (this.portfolioChart) {
            this.portfolioChart.destroy();
        }

        // Custom premium palette: Indigo, Cyan, Violet, Emerald, Rose
        const bgColors = [
            'rgba(99, 102, 241, 0.8)',  // Indigo
            'rgba(0, 242, 254, 0.8)',   // Cyan
            'rgba(168, 85, 247, 0.8)',  // Purple
            'rgba(16, 185, 129, 0.8)',  // Emerald
            'rgba(244, 63, 94, 0.8)'    // Rose
        ];

        const hoverColors = [
            '#6366f1', '#00f2fe', '#a855f7', '#10b981', '#f43f5e'
        ];

        this.portfolioChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: bgColors,
                    hoverBackgroundColor: hoverColors,
                    borderColor: 'rgba(11, 15, 25, 0.9)',
                    borderWidth: 3,
                    hoverOffset: 12
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '72%',
                plugins: {
                    legend: {
                        display: false // We will render a custom HTML legend instead
                    },
                    tooltip: {
                        backgroundColor: 'rgba(11, 15, 25, 0.95)',
                        titleFont: { family: 'Outfit', size: 14, weight: 'bold' },
                        bodyFont: { family: 'Inter', size: 13 },
                        borderColor: 'rgba(255, 255, 255, 0.08)',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                let label = context.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed !== null) {
                                    label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed);
                                }
                                return label;
                            }
                        }
                    }
                }
            }
        });
    },

    // Renders the historical stock line chart
    renderHistoricalChart(canvasId, historyData, ticker, colorHex = '#00f2fe') {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        if (this.historyChart) {
            this.historyChart.destroy();
        }

        const labels = historyData.map(d => d.date);
        const prices = historyData.map(d => d.close);
        
        // Dynamic area fill gradient
        const areaGradient = this.getGlowGradient(ctx, colorHex, 0.18, 0.0);

        this.historyChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: `${ticker} Price`,
                    data: prices,
                    borderColor: colorHex,
                    borderWidth: 2.5,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                    pointHoverBackgroundColor: colorHex,
                    pointHoverBorderColor: '#ffffff',
                    pointHoverBorderWidth: 2,
                    fill: true,
                    backgroundColor: areaGradient,
                    tension: 0.15
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(11, 15, 25, 0.95)',
                        titleColor: '#ffffff',
                        titleFont: { family: 'Outfit', size: 13, weight: 'bold' },
                        bodyFont: { family: 'Inter', size: 12 },
                        borderColor: 'rgba(255, 255, 255, 0.08)',
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                return ` Price: $${context.parsed.y.toFixed(2)}`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.02)',
                            tickColor: 'transparent'
                        },
                        ticks: {
                            color: '#6b7280',
                            font: { family: 'Inter', size: 10 },
                            maxTicksLimit: 8
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.04)',
                            tickColor: 'transparent'
                        },
                        ticks: {
                            color: '#6b7280',
                            font: { family: 'Inter', size: 10 },
                            callback: function(value) {
                                return '$' + value;
                            }
                        }
                    }
                }
            }
        });
    }
};

window.AuraCharts = AuraCharts;
