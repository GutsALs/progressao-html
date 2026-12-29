// Lista de jogos
let jogos = [
    {
        nome: "Grand Summoners",
        plataforma: "Celular",
        status: "jogando",
        nota: 9
    },
    {
        nome: "Red Dead Redemption 2",
        plataforma: "PC",
        status: "jogando",
        nota: 8
    },
    {
        nome: "Metal Gear Rising",
        plataforma: "PC",
        status: "zerado",
        nota: 9
    }
]

const guardado = localStorage.getItem("jogos");

if (guardado) {
    jogos = JSON.parse(guardado)
}

// Lista da página HTML
const lista = document.querySelector("#lista");

// Função para renderizar os jogos no Sistema
function mostrarJogos() {
    // limpar lista - Para não repetir os itens
    lista.innerHTML = "";
    //para cada jogo do array:
    jogos.forEach((jogo) => {
        // criar um <li>
        const elemento = document.createElement("li");
        // colocar o nome no li
        elemento.textContent = `Nome: ${jogo.nome} - Plataforma: ${jogo.plataforma} - Status: ${jogo.status} - Nota: ${jogo.nota}`
        //colocar o li na lista
        lista.appendChild(elemento)
    })
}

// Adicionar função abrir o PopUp
const adicionar = document.querySelector("#btn-adicionar")
const popup = document.querySelector("#modal")

adicionar.addEventListener("click", abrirModal)

function abrirModal() {
    popup.showModal()
}


// Pegar o formuário
const formulario = document.querySelector("#form-jogo")
// Pegar as informações
const campoNome = document.querySelector('#nome')
const campoPlataforma = document.querySelector('#plataforma')
const campoStatus = document.querySelector('#status')
const campoNota = document.querySelector('#nota')

formulario.addEventListener("submit", salvarJogo)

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

// Chamar a renderização para mostrar na página HTML
mostrarJogos()