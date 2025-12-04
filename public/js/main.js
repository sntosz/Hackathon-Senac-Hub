// State
let currentPage = 'home';
let voiceEnabled = true;

// Utility: Icons as SVG strings
const Icons = {
    Home: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    Settings: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.39a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,
    Volume2: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    VolumeX: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" x2="17" y1="9" y2="15"/><line x1="17" x2="23" y1="9" y2="15"/></svg>`,
    QrCode: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="14" y="3" rx="1"/><rect width="5" height="5" x="14" y="14" rx="1"/><rect width="5" height="5" x="3" y="14" rx="1"/><path d="M7 17h.01"/><path d="M17 7h.01"/><path d="M7 7h.01"/></svg>`,
    Backpack: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5"/><path d="M8 10h8"/><path d="M8 18h8"/></svg>`,
    ArrowLeft: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`
};

// TTS
function speak(text) {
    if (voiceEnabled && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "pt-BR";
        utterance.rate = 1.1;
        utterance.pitch = 0.7;
        window.speechSynthesis.speak(utterance);
    }
}

function toggleVoice() {
    voiceEnabled = !voiceEnabled;
    render();
    if (voiceEnabled) {
        setTimeout(() => speak("Áudio ativado"), 100);
    } else {
        window.speechSynthesis?.cancel();
    }
}

function navigateTo(page, announcement) {
    currentPage = page;
    speak(announcement);
    render();
}

// Components
function renderHeader() {
    return `
      <header>
        <div class="header-left">
          <div class="logo-box">
            ${Icons.Home}
          </div>
          <div>
            <h1 style="margin:0; font-size: 1.5rem;">TurismoAcessível</h1>
            <p style="margin:0; color: #64748b;">Explore o mundo</p>
          </div>
        </div>

        <div class="header-right">
          <!-- Admin link would go here, maybe hidden for simplicity in layperson demo -->
          <button onclick="toggleVoice()" class="icon-btn" aria-label="${voiceEnabled ? 'Desativar áudio' : 'Ativar áudio'}">
            ${voiceEnabled ? Icons.Volume2 : Icons.VolumeX}
          </button>
        </div>
      </header>
    `;
}

function renderHome() {
    setTimeout(() => {
         speak("Bem-vindo ao Turismo Acessível. Use os botões para navegar. Escanear QR Code para ouvir descrições de atrações. Ou Minha Mala para recomendações de viagem.");
    }, 500);

    return `
        ${renderHeader()}
        <div class="card">
            <p style="font-size: 1.2rem; line-height: 1.6;">
                Toque nos botões abaixo para navegar. O aplicativo vai falar as descrições para você.
            </p>
        </div>
        <nav class="nav-grid">
            <button class="accessible-btn primary" onclick="navigateTo('scanner', 'Abrindo scanner de QR Code. Aponte a câmera para um QR Code.')">
                <div class="btn-icon">${Icons.QrCode}</div>
                <div class="btn-content">
                    <h3>Escanear QR Code</h3>
                    <p>Aponte a câmera para um QR Code e ouça a descrição da atração</p>
                </div>
            </button>
            <button class="accessible-btn accent" onclick="navigateTo('packing', 'Abrindo recomendações de mala. Informe seu destino e datas.')">
                <div class="btn-icon">${Icons.Backpack}</div>
                <div class="btn-content">
                    <h3>Minha Mala</h3>
                    <p>Receba sugestões do que levar baseado no clima do seu destino</p>
                </div>
            </button>
        </nav>
        <footer>
            <p>Desenvolvido para o Hackathon de Turismo Acessível</p>
        </footer>
    `;
}

function renderScanner() {
    // Logic will be handled by scanner.js
    setTimeout(() => initScanner(), 100);
    return `
        <div style="padding: 1rem;">
            <button onclick="stopScanner(); navigateTo('home', 'Voltando para a página inicial')" class="icon-btn" style="margin-bottom: 1rem;">
                ${Icons.ArrowLeft} Voltar
            </button>
            <h2>Scanner de QR Code</h2>
            <div id="reader" style="width: 100%; min-height: 300px; background: #000;"></div>
            <div id="scanner-result" class="card hidden" style="margin-top: 1rem;">
                <h3>Resultado:</h3>
                <div id="result-content"></div>
            </div>
        </div>
    `;
}

function renderPacking() {
    // Logic will be handled by packing.js
    return `
        <div style="padding: 1rem;">
            <button onclick="navigateTo('home', 'Voltando para a página inicial')" class="icon-btn" style="margin-bottom: 1rem;">
                ${Icons.ArrowLeft} Voltar
            </button>
            <h2>Minha Mala</h2>

            <form id="packing-form" onsubmit="handlePackingSubmit(event)">
                <div class="input-group">
                    <label for="city">Cidade</label>
                    <input type="text" id="city" required placeholder="Ex: Paris">
                </div>
                <div class="input-group">
                    <label for="date">Data da Viagem</label>
                    <input type="date" id="date" required>
                </div>
                <button type="submit" class="primary-btn">Gerar Recomendações</button>
            </form>

            <div id="packing-loading" class="hidden">
                <div class="spinner"></div>
                <p style="text-align: center">Analisando o clima e gerando dicas...</p>
            </div>

            <div id="packing-results" class="hidden" style="margin-top: 2rem;">
                <!-- Results injected here -->
            </div>
        </div>
    `;
}

function render() {
    const app = document.getElementById('app');
    if (currentPage === 'home') {
        app.innerHTML = renderHome();
    } else if (currentPage === 'scanner') {
        app.innerHTML = renderScanner();
    } else if (currentPage === 'packing') {
        app.innerHTML = renderPacking();
    }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    render();
});
