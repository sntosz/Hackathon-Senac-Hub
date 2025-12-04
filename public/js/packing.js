async function handlePackingSubmit(event) {
    event.preventDefault();

    const city = document.getElementById('city').value;
    const date = document.getElementById('date').value;

    const loading = document.getElementById('packing-loading');
    const results = document.getElementById('packing-results');
    const form = document.getElementById('packing-form');

    // Hide form, show loading
    form.classList.add('hidden');
    loading.classList.remove('hidden');
    results.classList.add('hidden');

    speak("Analisando o clima e gerando dicas...");

    try {
        // 1. Get Weather
        const weatherRes = await fetch(`api/weather.php?city=${encodeURIComponent(city)}&date=${date}`);
        if (!weatherRes.ok) throw new Error("Erro ao buscar clima");
        const weatherData = await weatherRes.json();

        // 2. Get Recommendations
        const packingRes = await fetch(`api/packing.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                city: weatherData.city,
                country: weatherData.country,
                date: weatherData.date,
                weather: weatherData.weather
            })
        });

        if (!packingRes.ok) throw new Error("Erro ao gerar recomendações");
        const packingData = await packingRes.json();

        // Render Results
        loading.classList.add('hidden');
        results.classList.remove('hidden');

        let html = `
            <div class="card" style="background: #f0f9ff; border-color: #bae6fd;">
                <h3>Resumo do Clima</h3>
                <p>${packingData.summary}</p>
            </div>
        `;

        html += `<h3>Itens Recomendados</h3><div class="recommendations-list">`;

        packingData.items.forEach(item => {
            html += `
                <div class="rec-item ${item.priority}">
                    <strong>${item.name}</strong>
                    <p style="margin: 0.25rem 0 0; font-size: 0.9rem; color: #64748b;">${item.reason}</p>
                    <span style="display:inline-block; margin-top:0.5rem; font-size:0.75rem; text-transform:uppercase; padding: 2px 6px; background:#e2e8f0; border-radius:4px;">${item.priority}</span>
                </div>
            `;
        });

        html += `</div>`;

        if (packingData.tips && packingData.tips.length > 0) {
            html += `<h3 style="margin-top:2rem">Dicas Culturais</h3><ul>`;
            packingData.tips.forEach(tip => {
                html += `<li>${tip}</li>`;
            });
            html += `</ul>`;
        }

        html += `<button onclick="resetPacking()" class="primary-btn" style="margin-top:2rem">Nova Pesquisa</button>`;

        results.innerHTML = html;

        speak(`Recomendações geradas. ${packingData.summary}. Temos ${packingData.items.length} itens sugeridos.`);

    } catch (error) {
        loading.classList.add('hidden');
        form.classList.remove('hidden');
        alert("Erro: " + error.message);
        speak("Ocorreu um erro ao processar seu pedido.");
    }
}

function resetPacking() {
    document.getElementById('packing-results').classList.add('hidden');
    document.getElementById('packing-form').classList.remove('hidden');
    document.getElementById('packing-form').reset();
    navigateTo('packing', 'Nova pesquisa de mala.');
}
