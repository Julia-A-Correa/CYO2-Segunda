const pessoa = {
    idade: 18,
    nome : "João"
}

if (pessoa.idade >= 18) {
    console.log(`${pessoa.nome} pode dirigir`)
} else {
    console.log(`${pessoa.nome} não pode dirigir`)
}

const jogos = [
    {
        nome: "Dama",
        tipo: "Tabuleiro"
    },
    {
        nome: "Minecraft",
        tipo: "Mundo aberto"
    },
    {
        nome: "Resident Evil",
        tipo: "Terror"
    },
    {
        nome: "Slime Rancher 2",
        tipo: "Fazendinha"
    }
]

let degrais = 10
let passos = 0
while (passos < degrais) {
    console.log("Subindo, estou no passo ${passos}")
    passos++
}

for(let i = 0; i < 10; i++){
    console.log('Passo ${i}')
}

const caixa = document.getElementById("caixa")
console.log(caixa)

caixa.style.backgroundColor = "blue"
caixa.style.color = "white"

const h1 = document.createElement("h1")
caixa.appendChild(h1)
h1.innerHTML = "Luna"

for(let i = 0; i < jogos.length; i++){
    const nome = document.createElement("h1")
    caixa.appendChild(nome)
    nome.innerHTML =  jogos[i].nome

    const tipo = document.createElement("h3")
    caixa.appendChild(tipo)
    tipo.innerHTML = jogos[i].tipo
}

const botao = document.getElementById("botao")

function receberUsuario(){
    alert("Boas Vindas!!!")
}

botao.addEventListener("click", receberUsuario)

function calcularDiasVividos(){
    const input = document.getElementById("date").value
    const nascimento = new Date(input)
    const data = new Date()

    const diftempo = data - nascimento
    const dias = Math.floor(diftempo / (1000 * 60 * 60 * 24))

    const diasParagrafo = document.createElement("p")
    diasParagrafo.innerHTML = `Você viveu ${dias} dias!!!`
    caixa.appendChild(diasParagrafo)
}

const botaoCalcular = document.getElementById("calcular")

botaoCalcular.addEventListener("click", calcularDiasVividos)

