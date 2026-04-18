import ApexCharts from 'apexcharts';

const API_KEY = import.meta.env.VITE_EXCHANGERATE_API_KEY;
const BASE_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/DOP`;

const currencies = [
    { code: 'USD', name: 'Dólar Estadounidense', flag: 'us' },
    { code: 'EUR', name: 'Euro', flag: 'eu' },
    { code: 'GBP', name: 'Libra Esterlina', flag: 'gb' },
    { code: 'CAD', name: 'Dólar Canadiense', flag: 'ca' },
    { code: 'CHF', name: 'Franco Suizo', flag: 'ch' },
    { code: 'JPY', name: 'Yen Japonés', flag: 'jp' },
    { code: 'CNY', name: 'Yuan Chino', flag: 'cn' },
    { code: 'BRL', name: 'Real Brasileño', flag: 'br' },
    { code: 'MXN', name: 'Peso Mexicano', flag: 'mx' },
    { code: 'COP', name: 'Peso Colombiano', flag: 'co' },
    { code: 'ARS', name: 'Peso Argentino', flag: 'ar' },
    { code: 'CLP', name: 'Peso Chileno', flag: 'cl' }
];

let exchangeRates = {};

async function fetchRates() {
    try {
        const response = await fetch(BASE_URL);
        const data = await response.json();
        if (data.result === "success") {
            exchangeRates = data.conversion_rates;
            renderCards();
        }
    } catch (error) {
        console.error("Error fetching rates:", error);
    }
}

function renderCards() {
    const container = document.getElementById('cardsContainer');
    const amount = document.getElementById('baseInput').value || 1;

    container.innerHTML = '';

    currencies.forEach(curr => {
        const rate = exchangeRates[curr.code];
        const convertedValue = (amount * rate).toFixed(4);
        
        const cardHtml = `
            <div class="col-md-4 col-sm-6">
                <div class="cyber-card p-3">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <div class="d-flex align-items-center">
                            <img src="https://flagcdn.com/w40/${curr.flag}.png" class="rounded-circle me-2" width="30" height="30">
                            <span class="orbitron">${curr.code}</span>
                        </div>
                        <span class="text-secondary small">${curr.name}</span>
                    </div>
                    <div class="currency-value mb-3 text-end">${convertedValue}</div>
                    <div id="chart-${curr.code}" style="min-height: 100px;"></div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', cardHtml);
        initChart(curr.code);
    });
}

function initChart(code) {
    // Generamos datos simulados de tendencia (últimos 6 meses)
    // En una App real, se usaría el endpoint /history de la API
    const dataPoints = Array.from({ length: 6 }, () => (Math.random() * (1.1 - 0.9) + 0.9).toFixed(4));

    const options = {
        chart: {
            type: 'line',
            height: 80,
            sparklines: { enabled: true },
            animations: { enabled: true, easing: 'easeinout', speed: 800 }
        },
        series: [{ data: dataPoints }],
        stroke: { curve: 'smooth', width: 2, colors: ['#00f3ff'] },
        tooltip: { enabled: false },
        colors: ['#00f3ff']
    };

    const chart = new ApexCharts(document.querySelector(`#chart-${code}`), options);
    chart.render();
}

// Eventos
document.getElementById('baseInput').addEventListener('input', renderCards);
document.getElementById('profileBtn').addEventListener('click', () => {
    const myModal = new bootstrap.Modal(document.getElementById('profileModal'));
    myModal.show();
});

// Inicio
fetchRates();