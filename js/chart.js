// Generador visual de gráfico de barras nativo en el DOM
function renderChart() {
    const container = document.getElementById('chart-bars');
    const data = [
        { label: 'Consultas', value: 70 },
        { label: 'Cirugías', value: 35 },
        { label: 'Vacunas', value: 90 },
        { label: 'Estética', value: 50 }
    ];

    container.innerHTML = data.map(item => `
        <div class="bar" style="height: ${item.value}%;">
            <span class="bar-label">${item.label}</span>
        </div>
    `).join('');
}