// --- 1. MODIFICANDO ELEMENTOS EXISTENTES ---
const titulo = document.getElementById('titulo');

// Alterando o texto do título
titulo.innerText = 'Você está na Matrix.';
// Alterando o estilo em tempo real
titulo.style.color = '#fff'; 


// --- 2. CRIANDO ELEMENTOS DO ZERO ---
const areaAgentes = document.getElementById('agentes');

// Lista de dados (Imagine que vieram de um banco de dados)
const dadosAgentes = [
    { nome: 'Agente Smith', foto: 'https://i.imgur.com/5J3o76B.png' },
    { nome: 'Agente Jones', foto: 'https://i.imgur.com/8QWv7uR.png' }
];

// Para cada agente na lista, vamos fabricar o HTML!
dadosAgentes.forEach(agente => {
    // 1. CREATE: Cria a div vazia na memória
    const novoCard = document.createElement('div');
    
    // 2. CLASS: Aplica a classe que estilizamos no CSS
    novoCard.className = 'card';
    // 3. INNER HTML: Preenche o miolo do card com tags e dados
    novoCard.innerHTML = `
        <img src="${agente.foto}" alt="${agente.nome}">
        <p>${agente.nome}</p>
    `;
    
    // 4. APPEND: Acopla o elemento finalizado na tela real!
    areaAgentes.appendChild(novoCard);
});

// EXERCICIOS
// 01
const h1 = document.getElementById('titulo');
h1.innerText = `Olá, Neo`
// 02
const body = document.querySelector('body');
body.style.backgroundColor = '#0a0a0a';
// 03
const p = document.createElement('p');
p.innerText = `Eu ja estive aqui antes...`
body.appendChild(p)
// 04
h1.innerHTML = `
O telefone está tocando... <b>Atenda</b>
`;
// 05
const mensagemGlitch = prompt("Qual mensagem para o glitch? ")
const p04 = document.createElement('p');
p.innerText = mensagemGlitch;
p.className = 'glitch'
const divAgentes = document.getElementById('agentes')
divAgentes.appendChild(p04)