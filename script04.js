let idade = 20
if (idade < 18) {
    console.log("Você é menor de idade.");
} else if (idade >= 18 && idade < 60) {
    console.log("Você é adulto.");
} else {
    console.log("Você é idoso.");
}
//////////////////////////////////////
let numero1 = parseInt(prompt("Digite o primeiro número:"));
let numero2 = parseInt(prompt("Digite o segundo número:"));
////////////
if (numero1 % numero2 === 0) 
    console.log(numero1 + " é múltiplo de " + numero2);
else
    console.log(numero1 + " não é múltiplo de " + numero2);

//////////////////