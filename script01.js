var nome = "Bruno";       
let idade = 24;          
const cidade = "Recife";  

console.log("Nome:", nome);
console.log("Idade:", idade);
console.log("Cidade:", cidade);

nome = "Carlos";  
idade = 30;        

try {
  cidade = "Recife"; 
} catch (erro) {
  console.log("Erro ao tentar alterar a constante 'cidade':", erro.message);
}

console.log("Novo Nome:", nome);
console.log("Nova Idade:", idade);
console.log("Cidade permanece:", cidade);
