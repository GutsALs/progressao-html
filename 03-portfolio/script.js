// Cria uma variável do ID
const tema = document.querySelector("#btn-tema");

// Crio a função "clicar", que roda a cada clique
tema.addEventListener("click", clicar);

// Chamo a função 
function clicar() {
    // Ligo ou desligo o modo escuro
    document.body.classList.toggle("escuro");
    // O body tem classe "escuro"? (true ou false)
    const isEscuro = document.body.classList.contains("escuro");
    // Guardo a informação na memória do navegador (setItem)
    localStorage.setItem("tema", isEscuro ? "escuro" : "claro");
}

// comparo se está escuro (getItem)
if (localStorage.getItem("tema") === "escuro") {
    // Caso esteja escuro, mantenha escuro
    document.body.classList.add("escuro");
}