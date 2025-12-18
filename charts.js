// This script runs after the page is loaded
document.addEventListener('DOMContentLoaded', () => {

    /* ======== GLOBAL CHART.JS STYLING ======== */
    Chart.defaults.color = '#e0e0e0';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';

    /* ======== GLOBAL STRONG ANIMATIONS ======== */
    Chart.defaults.animation = {
        duration: 1800,
        easing: 'easeOutCubic'
    };

    Chart.defaults.animations = {
        x: {
            type: 'number',
            easing: 'easeOutCubic',
            duration: 1800,
            from: 0
        },
        y: {
            type: 'number',
            easing: 'easeOutCubic',
            duration: 1800,
            from: 0
        },
        radius: {
            type: 'number',
            easing: 'easeOutCubic',
            duration: 1800,
            from: 0
        }
    };

    /* ======== THEME COLORS ======== */
    const primaryColor = '#8b5cf6';
    const primaryColorTransparent = 'rgba(139, 92, 246, 0.5)';

    /* ======== 1. SALES STATISTICS (BAR CHART) ======== */
    const salesBarChartCtx = document.getElementById('salesBarChart');
    if (salesBarChartCtx) {
        new Chart(salesBarChartCtx, {
            type: 'bar',
            data: {
                labels: ['May', 'June', 'July', 'August', 'September', 'October'],
                datasets: [{
                    label: 'Monthly Sales (₹)',
                    data: [65000, 71000, 81000, 92000, 87000, 95000],
                    backgroundColor: primaryColorTransparent,
                    borderColor: primaryColor,
                    borderWidth: 2,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#0a0a0a',
                        titleColor: primaryColor,
                        bodyColor: '#e0e0e0',
                        borderColor: primaryColor,
                        borderWidth: 1
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: value => '₹' + value / 1000 + 'k'
                        }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

    /* ======== 2. SALES BY CATEGORY (DOUGHNUT CHART) ======== */
    const categoryDonutChartCtx = document.getElementById('categoryDonutChart');
    if (categoryDonutChartCtx) {
        new Chart(categoryDonutChartCtx, {
            type: 'doughnut',
            data: {
                labels: [
                    'UI & UX',
                    'Web Development',
                    'Digital Marketing',
                    'App Development',
                    'AI Services'
                ],
                datasets: [{
                    data: [35, 15, 20, 10, 20],
                    backgroundColor: [
                        primaryColor,
                        '#ffffff',
                        '#9e9e9e',
                        '#b38b2f',
                        primaryColorTransparent
                    ],
                    borderColor: '#1a1a1a',
                    borderWidth: 4
                }]
            },
            options: {
                responsive: true,
                cutout: '65%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            boxWidth: 12,
                            padding: 20
                        }
                    },
                    tooltip: {
                        backgroundColor: '#0a0a0a',
                        titleColor: primaryColor,
                        bodyColor: '#e0e0e0',
                        borderColor: primaryColor,
                        borderWidth: 1
                    }
                }
            }
        });
    }

    /* ======== 3. REVENUE BY REGION (HORIZONTAL BAR) ======== */
    const regionBarChartCtx = document.getElementById('regionBarChart');
    if (regionBarChartCtx) {
        new Chart(regionBarChartCtx, {
            type: 'bar',
            data: {
                labels: ['Chennai', 'Bangalore', 'Mumbai', 'Delhi', 'Hyderabad'],
                datasets: [{
                    label: 'Revenue (₹ Lakhs)',
                    data: [11, 8.5, 10, 9.5, 7],
                    backgroundColor: [
                        primaryColor,
                        '#ffffff',
                        '#9e9e9e',
                        '#b38b2f',
                        primaryColorTransparent
                    ],
                    borderRadius: 6
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#0a0a0a',
                        titleColor: primaryColor,
                        bodyColor: '#e0e0e0',
                        borderColor: primaryColor,
                        borderWidth: 1
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        ticks: {
                            callback: value => value + 'L'
                        }
                    },
                    y: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

});
