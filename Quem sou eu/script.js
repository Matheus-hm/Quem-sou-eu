// Menu para celular
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }
});

// Fechar menu ao clicar em um link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// Animação dos elementos ao rolar a página
const elementos = document.querySelectorAll(
    ".section-title, .about-card, .card, .goal-card, .timeline-item, .final-content"
);

elementos.forEach(elemento => {
    elemento.classList.add("reveal");
});

function revelarElementos() {
    elementos.forEach(elemento => {
        const posicao = elemento.getBoundingClientRect().top;
        const alturaTela = window.innerHeight;

        if (posicao < alturaTela - 100) {
            elemento.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revelarElementos);

// Executar ao carregar a página
revelarElementos();