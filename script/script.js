// ==========================================
// 1. Definição do Objeto de Dados (OOP)
// ==========================================
class Foto {
    constructor(url, legenda, lat, lon) {
        this.url = url;
        this.legenda = legenda;
        this.localizacao = { lat, lon };
        this.dataCriacao = new Date();
    }

    obterCoordenadas() {
        return `Lat: ${this.localizacao.lat.toFixed(4)}, Lon: ${this.localizacao.lon.toFixed(4)}`;
    }

    get resumo() {
        return `${this.legenda} - ${this.dataCriacao.toLocaleDateString('pt-BR')}`;
    }
}

// ==========================================
// 2. Classe Gerenciadora: Galeria (Nova Lógica)
// ==========================================
class Galeria {
    constructor(containerId) {
        this.fotos = [];
        this.container = document.getElementById(containerId);
    }

    adicionarFoto(novaFoto) {
        this.fotos.push(novaFoto);
        this.renderizar();
    }

    renderizar() {
        this.container.innerHTML = ""; // Limpa para atualizar o estado visual
        
        this.fotos.forEach(foto => {
            const card = document.createElement('div');
            card.className = 'foto-card';
            
            card.innerHTML = `
                <img src="${foto.url}" alt="${foto.legenda}">
                <p><strong>${foto.legenda}</strong></p>
                <small>📍 ${foto.obterCoordenadas()}</small>
            `;
            
            this.container.appendChild(card);
        });
    }
}

// ==========================================
// 3. Funções Utilitárias Nativas (Hardware)
// ==========================================
const obterLocalizacao = () => {
    return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
            (pos) => resolve(pos.coords),
            (err) => reject("Acesso à localização negado.")
        );
    });
};

async function iniciarCamera(videoElement) {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        videoElement.srcObject = stream;
        videoElement.play();
    } catch (err) {
        console.error("Erro ao acessar a câmera: ", err);
    }
}

// ==========================================
// 4. Inicializando e Orquestrando o Sistema
// ==========================================
const minhaGaleria = new Galeria('galeria-container');
const video = document.getElementById('webcam');
const canvas = document.getElementById('canvas');

// Inicializa a câmera automaticamente ao carregar a página
iniciarCamera(video);

// Evento do botão único de Captura Completa
document.getElementById('btn-capturar').addEventListener('click', async () => {
    const inputLegenda = document.getElementById('legenda');
    const legenda = inputLegenda.value;

    if (!legenda) {
        return alert("Por favor, digite uma legenda antes de tirar a foto!");
    }

    try {
        // Captura da Localização Assíncrona via Geolocation API
        const coords = await obterLocalizacao();

        // Captura Imagem do Video (Desenha no Canvas)
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0);
        const imageURL = canvas.toDataURL('image/png');

        // Cria Instância do Objeto Foto (OOP)
        const novaFoto = new Foto(imageURL, legenda, coords.latitude, coords.longitude);

        // Adiciona na Galeria e limpa o input
        minhaGaleria.adicionarFoto(novaFoto);
        inputLegenda.value = "";

    } catch (erro) {
        alert(`Erro na operação: ${erro}`);
    }
});