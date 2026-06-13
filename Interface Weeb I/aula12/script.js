// 1. Selecionamos os elementos do HTML
const btnPortal = document.getElementById('btn-portal');
const loader = document.getElementById('loader');
const areaResultado = document.getElementById('resultado-api');

// 2. Criamos o evento 'click'. A função DEVE ter 'async' para usarmos 'await'
btnPortal.addEventListener('click', async () => {

    // PASSO A: Ocultar o conteúdo antigo e mostrar a animação de carregamento
    areaResultado.innerHTML = "";
    loader.classList.remove('hidden');

    // Usamos try/catch para capturar falhas de internet ou de API
    try {
        // Sorteia um ID de 1 a 826 (limite da API do Rick and Morty)
        const idAleatorio = Math.floor(Math.random() * 826) + 1;

        // PASSO B: Disparar o 'fetch' e ESPERAR (await) a resposta chegar
        const resposta = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio}`);

        // PASSO C: Converter a resposta da internet para JSON (Objeto JS)
        const dados = await resposta.json();

        // PASSO D: Ocultar o carregamento
        loader.classList.add('hidden');

        // PASSO E: Manipulação do DOM (O que aprendemos na Aula 09)
        areaResultado.innerHTML = `
            <div class="char-card">
                <img src="${dados.image}" alt="${dados.name}">
                <div class="char-info">
                    <h3 class="font-bold text-xl text-lime-400">${dados.name}</h3>
                    <p class="text-sm text-slate-300">Status: ${dados.status}</p>
                    <p class="text-sm text-slate-300">Espécie: ${dados.species}</p>
                </div>
            </div>
        `;

    } catch (erro) {
        // Se algo falhar (ex: sem net), cai aqui!
        loader.classList.add('hidden');
        areaResultado.innerHTML = '<p class="text-red-500">Erro no portal. Tente novamente!</p>';
        console.error(erro);
    }
});
/* 01 */
const btnRick = document.getElementById('btn-rick');
btnRick.addEventListener('click', async () => {

    const resposta = await fetch('https://rickandmortyapi.com/api/character/1');
    const dados = await resposta.json();
    console.log(dados);
});
/* 02 */
const btnErro = document.getElementById('btn-erro');
btnErro.addEventListener('click', async () => {
    try {
        const resposta = await fetch('https://fake-url-errada.com');
        const dados = await resposta.json();
        console.log(dados);
    } catch (erro) {
        alert('O servidor explodiu!');
    }
});

/* 03 */
const btnPlanetas = document.getElementById('btn-planetas');
const listaPlanetas = document.getElementById('lista-planetas');

btnPlanetas.addEventListener('click', async () => {
    listaPlanetas.innerHTML = "";
    try {
        const resposta = await fetch('https://rickandmortyapi.com/api/location');
        const dados = await resposta.json();

        dados.results.forEach((planeta) => {
            const li = document.createElement('li');
            li.innerText = planeta.name;
            listaPlanetas.appendChild(li);
        });
    } catch (erro) {
        console.error(erro);
    }
});