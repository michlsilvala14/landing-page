const mensagem = `
Boa noite professora. Eu ia te dar meus parabéns mais cedo, mas o povo aqui não me deixou em paz hoje. kkkk

Enfim, feliz aniversário ai. Meus parabéns pelos 26 anos (eu acho).

Não tem nada a mais a dizer sobre você além de ser uma mulher extremamente linda, inteligente, desafiadora, independente e ambiciosa (no bom sentido é claro).

Não deixe nada tirar seu foco da jornada de conseguir seu mestrado e seu intercâmbio. Torço por você e isso tudo vai se concretizar um dia.

Enfim, é isso. Beijo na testa! ❤️
`;

const palavras = mensagem.split(" ");
const texto = document.getElementById("texto");

let i = 0;

function escrever() {
    if (i < palavras.length) {
        texto.innerHTML += palavras[i] + " ";
        i++;
        setTimeout(escrever, 200); // velocidade
    }
}

escrever();