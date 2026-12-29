// ===== 1. DADOS =====

// Lista de jogos
let jogos = []

// Pega o jogo Salvos
const guardado = localStorage.getItem("jogos");

// Caso tenha jogo salvo ele carrega
if (guardado) {
    jogos = JSON.parse(guardado)
}

// ===== 2. ELEMENTOS DA TELA =====

// Lista da página HTML
const lista = document.querySelector("#lista");

// Adicionar função abrir o PopUp
const adicionar = document.querySelector("#btn-adicionar")
const popup = document.querySelector("#modal")

// Pegar o formuário
const formulario = document.querySelector("#form-jogo")

// Pegar as informações
const campoNome = document.querySelector('#nome')
const campoPlataforma = document.querySelector('#plataforma')
const campoStatus = document.querySelector('#status')
const campoNota = document.querySelector('#nota')

const campoBusca = document.querySelector("#busca")
// ===== 3. FUNÇÕES =====
// mostrarJogos, abrirModal, salvarJogo

// Função para renderizar os jogos no Sistema
function mostrarJogos(listaDeJogos = jogos) {
    // limpar lista - Para não repetir os itens
    lista.innerHTML = "";
    //para cada jogo do array:
    listaDeJogos.forEach((jogo) => {
        // criar um <li>
        const elemento = document.createElement("li");
        // colocar o nome no li
        elemento.textContent = `Nome: ${jogo.nome} - Plataforma: ${jogo.plataforma} - Status: ${jogo.status} - Nota: ${jogo.nota}`
        //colocar o li na lista
        lista.appendChild(elemento)
    })
}


// Abrir PopUp
function abrirModal() {
    popup.showModal()
}

// Salvar Jogo
function salvarJogo() {
    const novoJogo = {
        nome: campoNome.value,
        plataforma: campoPlataforma.value,
        status: campoStatus.value,
        nota: campoNota.value
    }
    jogos.push(novoJogo)
    const texto = JSON.stringify(jogos); // copia as fichas na folha
    localStorage.setItem("jogos", texto)
    mostrarJogos()
}

// Buscar Jogo
function buscarJogo() {
    const texto = campoBusca.value.toLowerCase();
    const encontrados = jogos.filter((jogo) => jogo.nome.toLowerCase().includes(texto))
    mostrarJogos(encontrados)
}

// ===== 4. EVENTOS =====
// todos os addEventListener

adicionar.addEventListener("click", abrirModal)

formulario.addEventListener("submit", salvarJogo)


campoBusca.addEventListener("input", buscarJogo)
// ===== 5. INÍCIO =====

// Chamar a renderização para mostrar na página HTML
mostrarJogos()