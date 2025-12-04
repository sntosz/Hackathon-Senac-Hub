let html5QrCode;

function initScanner() {
    if (html5QrCode) {
        // Already running or initialized
        return;
    }

    const config = { fps: 10, qrbox: { width: 250, height: 250 } };

    html5QrCode = new Html5Qrcode("reader");

    html5QrCode.start(
        { facingMode: "environment" },
        config,
        onScanSuccess,
        onScanFailure
    ).catch(err => {
        console.error("Erro ao iniciar scanner", err);
        document.getElementById('reader').innerHTML = `<p style="color:white; padding:1rem;">Erro ao iniciar câmera. Verifique permissões. ${err}</p>`;
    });
}

function stopScanner() {
    if (html5QrCode) {
        html5QrCode.stop().then(() => {
            html5QrCode.clear();
            html5QrCode = null;
        }).catch(err => {
            console.error("Failed to stop scanner", err);
        });
    }
}

function onScanSuccess(decodedText, decodedResult) {
    // Stop scanning
    if (html5QrCode) {
        html5QrCode.stop().then(() => {
            html5QrCode.clear();
            html5QrCode = null;

            // Process result
            fetchAttraction(decodedText);
        });
    }
}

function onScanFailure(error) {
    // console.warn(`Code scan error = ${error}`);
}

async function fetchAttraction(qrCode) {
    const resultContainer = document.getElementById('scanner-result');
    const resultContent = document.getElementById('result-content');

    resultContainer.classList.remove('hidden');
    resultContent.innerHTML = '<div class="spinner"></div><p>Buscando informações...</p>';

    speak("Código detectado. Buscando informações.");

    try {
        const response = await fetch(`api/attractions.php?qrCode=${encodeURIComponent(qrCode)}`);

        if (!response.ok) {
            throw new Error("Atração não encontrada");
        }

        const data = await response.json();

        resultContent.innerHTML = `
            <h3>${data.name}</h3>
            <p><strong>Categoria:</strong> ${data.category}</p>
            <p>${data.description}</p>
            ${data.curiosities ? `<p><strong>Curiosidade:</strong> ${data.curiosities}</p>` : ''}
        `;

        speak(`${data.name}. ${data.description}. ${data.curiosities ? 'Curiosidade: ' + data.curiosities : ''}`);

    } catch (error) {
        resultContent.innerHTML = `<p style="color:red">Erro: ${error.message}</p>`;
        speak("Não foi possível encontrar informações sobre este código.");
    }
}
