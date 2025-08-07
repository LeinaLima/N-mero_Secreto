alert("Boas Vindas ao jogo do número secreto");
let numeroSecreto = 7;
console.log(numeroSecreto)
let chute = prompt("Escolher número entre 1 e 10");

// se chute for igual ao número secreto
if ( chute == numeroSecreto) {
    alert (`Isso aí! Você descobriu o número secreto ${númeroSecreto}`);
} else {
    alert ("Você errou : (")
}