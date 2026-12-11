const nome = "esther";
const idade = "19";
const matricula = false;
const endereco = null;

console.log(nome);
console.log(idade);
console.log(matricula);
console.log(endereco);


console.log(typeof nome); 
console.log(typeof idade);
console.log(typeof matricula);
console.log(typeof endereco);

let estoquei = 30
let apos = 30 - 8
let estoquef = 22 + 12

console.log("estoque inicial", estoquei);
console.log("após venda", apos);
console.log("estoque final", estoquef);

let total = 54
let desconto = 54 - 4
let divisao = 50/ 2

console.log("total antes do desconto", total);
console.log("total com desconto", desconto);
console.log("total para cada pessoa", divisao);


const idadee = 20 

console.log(idadee >= 18);
console.log(idadee === 18);
console.log(idadee !== 20);


const nota = 8

if ( nota >= 7) {
    console.log("aluno aprovado")
}else {
    console.log("aluno em recuperação")
}


let valor = 100

const frete = 15
const frete2 = 0+0
const total1 = 99+15
const total2 = 100

if (valor >= 100) {
    console.log("frete:", frete2, "total:", total2)
}else {
    console.log("frete:", frete, "total:", total1)
}

const iidade = 15
const matriculaa = true

console.log(typeof iidade)
console.log(typeof matriculaa)

if (iidade >= 16 && matriculaa) {
    console.log("inscrição permitida")
}else {
    console.log("inscrição recusada")
}


const ingresso = 60

console.log(ingresso)

if (ingresso <= 12 || ingresso >= 60) {
    console.log("ingresso com desconto")
}else {
    console.log("ingresso com preço normal")
}


const notaa = 4.9

console.log(notaa)

if (notaa >= 5 && notaa <= 9 ) {
    console.log("nota dentro da faixa")
}else {
    console.log("nota fora da faixa")
}

const hora = 7

console.log(hora)

if (hora >= 8 && hora <= 17) {
    console.log("biblioteca aberta")
}else {
    console.log("biblioteca fechada")
}
