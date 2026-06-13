// 1. Selecionando um elemento único pelo ID
const mensagem = document.getElementById('mensagem-joyce');

// 2. Manipulando a propriedade de texto do elemento encontrado
mensagem.innerText = 'ESTOU AQUI';

// Bônus: Manipulando o CSS (style) direto pelo JavaScript
mensagem.style.color = '#eab308'; // Amarelo das luzes de natal


// 3. querySelector: Acha apenas o PRIMEIRO elemento que bater com o seletor
const laboratorio = document.querySelector('#laboratorio-hawkins');
laboratorio.style.backgroundColor = 'rgba(20, 0, 0, 0.5)'; // Escurece a sala

// 4. querySelectorAll: Acha TODOS os elementos e retorna uma lista
const membrosClube = document.querySelectorAll('.membro');

// Como é uma lista, precisamos usar um laço (forEach) para mexer em todos
membrosClube.forEach((membro) => {
    membro.innerText += ' (Presente)';
    membro.style.color = '#818cf8'; // Azul
});
// 01
const h1 = document.getElementById('titulo');
h1.innerText = `Portal Aberto!`;
// 02
const monstro = document.getElementsByClassName('monstro');
console.log (monstro.length)
// 03
const monstroDiv = document.querySelector('#laboratorio-hawkins .monstro');
alert(monstroDiv.innerText)
// 04
const li = document.querySelectorAll('li.membro');
li.forEach((i) => {
    console.log (`Bem-Vindo, ${i.innerText}`)
})
// 05
const comunicar = prompt("Com quem voce quer se comunicar? ")
const alvo = document.getElementById('alvo');

if (alvo) {
    alvo.innerText = `Estou aqui!`
}
else{
    alert("Contato nao encontrado no mundo invertido");
}