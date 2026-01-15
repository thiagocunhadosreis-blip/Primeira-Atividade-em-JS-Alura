//Variáveis
let nSecreto, chute, dificuldade;
let tentativas = 0;

//Comandos
alert(`Boas vindas ao Jogo do Número Secreto!`);
dificuldade = prompt(`Qual dificuldade você quer? (Digite um número que ele será o número maxímo possível, o mínimo é fixo, 1)`);
nSecreto = 1 + Math.floor(dificuldade * Math.random());
while (nSecreto != chute) {
    chute = prompt(`Escolha um número entre 1 e ${dificuldade}:`);
    tentativas++;
    chute == null ?
    alert(`Ops!! Você não digitou nada!`) :
    nSecreto > chute ?
    alert(`O número secreto é maior que ${chute}`) :
    nSecreto < chute ?
    alert(`O número secreto é menor que ${chute}`) :
    tentativas == 1 ?
    alert(`Parabéns!!! Você acertou de primeira!!`) :
    alert(`Parabéns! Você acertou em ${tentativas} tentativas.`);
};
