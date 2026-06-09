const classe = document.getElementById("classe")
const imagem = document.getElementById("img")

function trocarImagem() {
    switch (classe.value.toLowerCase()) { 
        case 'jojo':
            imagem.src = './personagens/jojo.png';
            break;
        case 'luffy':
            imagem.src = './personagens/luffy.png';
            break;
        case 'wind':
            imagem.src = './personagens/wind.png';
            break;
        
    }
}
 
classe.addEventListener("input", trocarImagem);