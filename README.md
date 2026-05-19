# 🚀 Explorer Log — Galeria Inteligente Pro

O **Explorer Log** é um protótipo de rede social e diário de bordo digital voltado para exploradores e viajantes. O sistema permite ao utilizador registar fotos das suas expedições em tempo real através da câmara do dispositivo, capturar automaticamente as coordenadas geográficas (latitude e longitude) e organizar as memórias num mural dinâmico, responsivo e persistente.

Este projeto foi desenvolvido aplicando as melhores práticas de **Engenharia de Software**, com foco em Programação Orientada a Objetos (POO), encapsulamento estrito, manipulação avançada do DOM com delegação de eventos e integração com APIs nativas de hardware.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estrutura semântica e componentes de média nativos (`<video>`, `<canvas>`).
- **CSS3:** Estilização moderna com variáveis CSS (`:root`) e disposição fluida em grelha responsiva.
- **JavaScript (ES6+):** Lógica avançada assíncrona, encapsulamento com campos privados e persistência local.

---

## ✨ Funcionalidades e Critérios Técnico Atendidos

### 1. Programação Orientada a Objetos (POO) & Encapsulamento
- **Classe `Foto`:** Modela os dados de cada registo utilizando campos privados (`#url`, `#legenda`, `#lat`, `#lon`, `#dataCriacao`) para evitar modificações externas acidentais. O acesso à leitura é feito de forma segura através de *getters*.
- **Getter `resumo`:** Retorna uma string formatada contendo a legenda e a data local de criação da memória.
- **Método `obterCoordenadas()`:** Retorna a latitude e longitude formatadas com precisão de 4 casas decimais.

### 2. Arquitetura e Separação de Responsabilidades
- **Classe `Galeria`:** Atua como o cérebro da interface. Cuida exclusivamente de gerir o array de objetos (estado da aplicação), salvar/carregar dados do disco e renderizar os elementos no DOM de forma isolada.
- **Sincronização (`localStorage`):** Garante a persistência dos dados. As instâncias da classe `Foto` são serializadas para JSON ao guardar e reconstruídas como instâncias legítimas da classe ao carregar a página.

### 3. Integração com APIs Nativas de Hardware (Assincronismo)
- **MediaDevices API (Câmara):** Acede ao fluxo de vídeo do hardware em tempo real utilizando `async/await` com tratamento amigável de permissões. Os *snapshots* são desenhados num elemento `<canvas>` e convertidos para *Data URL (base64)*.
- **Geolocation API:** Captura as coordenadas geográficas exatas do utilizador encapsulada numa `Promise` nativa, tratando cenários onde o acesso é negado ou indisponível.

### 4. Interface Humana (UI/UX) & Manipulação do DOM
- **Delegação de Eventos:** O botão "Excluir Card" é gerido de forma eficiente através de um único *Listener* acoplado ao container pai (`#galeria-container`), identificando o elemento alvo através do atributo semântico `data-index`.
- **Grelha Fluida:** Design responsivo e moderno projetado para se adaptar perfeitamente a dispositivos móveis e desktops, aplicando efeitos visuais táteis como transformações em *hover* (`translateY`) e sombras projetadas suaves.

---

## 📂 Estrutura de Ficheiros

```text
├── index.html          # Estrutura semântica do app e inputs de controlo
├── style/
│   └── style.css       # Design visual, variáveis e regras de responsividade
└── script/
    └── script.js       # Classes (Foto, Galeria), APIs de Hardware e Orquestração
