const alturaDaTela = window.innerHeight
const larguraDaTela = window.innerWidth

const alvo = document.getElementById("alvo")
const placar = document.getElementById("pontos")

let pontos = 0

function posicionarimagem(){
    const posicaoX = Math.random() * (larguraDaTela - 100)
    const posicaoY = Math.random() * (alturaDaTela - 100)

    alvo.style.top = `${posicaoY}px`
    alvo.style.left = `${posicaoX}px`
}

alvo.addEventListener("click", () => {
    pontos++
    placar.innerText = pontos
    alvo.style.display = "none"
})

setInterval(() => {
    alvo.style.display = "block"
    posicionarimagem()
}, 1000)