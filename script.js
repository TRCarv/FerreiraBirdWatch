//    player dos passarinhos
const playButtons = document.querySelectorAll(".btn-play");
let currentAudio = null;
let currentBtn = null;

playButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const audioSrc = btn.getAttribute("data-audio");
        const icon = btn.querySelector("ion-icon");

        if (currentAudio && currentBtn === btn && !currentAudio.paused) {
            currentAudio.pause();
            icon.setAttribute("name", "play-circle");
            return;
        }

        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;

            if (currentBtn) {
                currentBtn
                    .querySelector("ion-icon")
                    .setAttribute("name", "play-circle");
            }
        }

        currentAudio = new Audio(audioSrc);
        currentBtn = btn;

        currentAudio.play();
        icon.setAttribute("name", "pause-circle");

        currentAudio.onended = () => {
            icon.setAttribute("name", "play-circle");
        };
    });
});

// modal para ampliar imagem ao clicar na galeria

// Função para abrir o modal
function openImageModal(imageSource) {
    // 1. Cria o elemento do fundo escuro (overlay)
    const overlay = document.createElement("div");
    overlay.classList.add("image-modal-overlay");

    // 2. Cria o elemento da imagem grande
    const largeImage = document.createElement("img");
    largeImage.src = imageSource; // Usa a mesma fonte da imagem clicada
    largeImage.classList.add("image-modal-content");

    // 3. Função para fechar o modal ao clicar no fundo
    overlay.addEventListener("click", (e) => {
        // Se o local clicado NÃO for a imagem em si (for o fundo), então fecha
        if (e.target !== largeImage) {
            document.body.removeChild(overlay);
        }
    });

    // 4. Monta o modal: coloca a imagem dentro do fundo
    overlay.appendChild(largeImage);

    // 5. Adiciona o modal completo ao corpo do site
    document.body.appendChild(overlay);
}
