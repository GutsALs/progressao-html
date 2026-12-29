// =========================================
// 1. DADOS
// =========================================

const CHAVE_STORAGE = "jogos";
let jogos = [];

const jogosSalvos = localStorage.getItem(CHAVE_STORAGE);

if (jogosSalvos) {
    jogos = JSON.parse(jogosSalvos);
}


// =========================================
// 2. ELEMENTOS DA TELA
// =========================================

// Lista onde os jogos aparecem
const listaNaTela = document.querySelector("#lista");

// Botão e janela (modal) de novo jogo
const botaoAdicionar = document.querySelector("#btn-adicionar");
const modal = document.querySelector("#modal");

// Formulário e seus campos
const formulario = document.querySelector("#form-jogo");

const campoNome = document.querySelector("#nome");
const campoPlataforma = document.querySelector("#plataforma");
const campoStatus = document.querySelector("#status");
const campoNota = document.querySelector("#nota");

// Barra de busca
const campoBusca = document.querySelector("#busca");


// =========================================
// 3. FUNÇÕES
// =========================================

// Desenha os jogos na lista da página
function mostrarJogos(jogosParaMostrar = jogos) {
    // Limpa antes de desenhar para não repetir itens
    listaNaTela.innerHTML = "";

    jogosParaMostrar.forEach((jogo) => {
        const item = document.createElement("li");

        const textoDoItem = [
            `Nome: ${jogo.nome}`,
            `Plataforma: ${jogo.plataforma}`,
            `Status: ${jogo.status}`,
            `Nota: ${jogo.nota}`
        ].join(" - ");

        item.textContent = textoDoItem;
        listaNaTela.appendChild(item);
    });
}


// Abre a janela para cadastrar um novo jogo
function abrirModal() {
    modal.showModal();
}


// Salva a lista atual no localStorage do navegador
function salvarNoNavegador() {
    const jogosEmTexto = JSON.stringify(jogos);
    localStorage.setItem(CHAVE_STORAGE, jogosEmTexto);
}


// Cria um novo jogo com os dados do formulário
function salvarJogo(evento) {
    const nomeLimpo = campoNome.value.trim();

    // Evita salvar se o nome tiver só espaços em branco
    if (nomeLimpo === "") {
        evento.preventDefault();
        campoNome.focus();
        return;
    }

    const novoJogo = {
        nome: nomeLimpo,
        plataforma: campoPlataforma.value,
        status: campoStatus.value,
        nota: campoNota.value
    };

    jogos.push(novoJogo);
    salvarNoNavegador();

    // Limpa os campos para o próximo cadastro
    formulario.reset();

    // Limpa a busca para o jogo recém-salvo aparecer na tela
    campoBusca.value = "";
    mostrarJogos();
}


// Filtra os jogos pelo nome digitado na busca
function buscarJogo() {
    const buscaDigitada = campoBusca.value.trim().toLowerCase();

    const encontrados = jogos.filter((jogo) => {
        const nomeDoJogo = jogo.nome.toLowerCase();
        return nomeDoJogo.includes(buscaDigitada);
    });

    mostrarJogos(encontrados);
}


// =========================================
// 4. EVENTOS
// =========================================

botaoAdicionar.addEventListener("click", abrirModal);
formulario.addEventListener("submit", salvarJogo);
campoBusca.addEventListener("input", buscarJogo);


// =========================================
// 5. INÍCIO
// =========================================

mostrarJogos();
