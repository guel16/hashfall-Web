// 01
const pontoCasa = 150
if (pontoCasa > 100){
    console.log ("Grifinória na liderança!")
}
else{
    console.log ("Não concluido!")
}

// 02
const inimigo = "Draco Malfoy"

if (inimigo === "Voldemort") {
    console.log ("Corra!")
}
else{
    console.log ("Duelo")
}
// 03
const ganhouQuadrilbol = true

if (ganhouQuadrilbol === true) {
    console.log ("Festa no salão comunal!")
}
else{
    console.log ("Sem festa")
}

// 04
const feitico = prompt ("O que o feitiço 'Wingardium Leviosa' faz?");
if (feitico === "levitar objetos") {
    alert("Correto! +10 pontos para sua casa!")
}
else{
    alert("Errado!")
}

// 05
const pocao = confirm("A poção está borbulhando? ")

if (pocao === false) {
    alert("Algo errado")
}
else if (confirm("Tem um fio de cabelo do seu alvo? ")=== true){

    alert ("Transformacao feita com sucesso!")
}
else{
    alert("Faltando ingredientes")
}
// 06
const nomePessoa = prompt("Qual é seu nome em Hogwarts? ")
if (nomePessoa === "Snape") {
    alert("Ele está na sala de poções")
}
else if (nomePessoa === "Dumbledore") {
    alert("Ele está na sala do diretor")
}
else if (nomePessoa === "Filch"){
    alert("Ele está patrulhando o terceiro andar")
}
else{
    alert("Não vejo essa pessoa no mapa... Malfeito feito!")
}
// 07
const numero = prompt ("Qual o numero da plataforma? ");
const bruxo = confirm("Você é um bruxo?");
if (numero === "9 3/4"  && bruxo === true) {
    alert("Você atravessou a parede! Bem-vindo ao Expresso de Hogwarts!")
}
else{
    alert("Você bateu na parede! Acesso negado aos trouxas.")
}