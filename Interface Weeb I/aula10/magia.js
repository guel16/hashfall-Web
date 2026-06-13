// Encontrando os elementos na página
const salaPrecisa = document.getElementById('sala-precisa');
const btnLumos = document.getElementById('btn-lumos');

const pomoDeOuro = document.getElementById('pomo-de-ouro');

const diarioInput = document.getElementById('diario-input');
const diarioResposta = document.getElementById('diario-resposta');

// 1. Escutando o CLIQUE do mouse
btnLumos.addEventListener('click', () => {
    // toggle: se tem a classe ele tira, se não tem ele coloca!
    salaPrecisa.classList.toggle('lumos-active');

    // Muda o texto do botão de acordo com a luz
    if (salaPrecisa.classList.contains('lumos-active')) {
        btnLumos.innerText = 'NOX!';
    } else {
        btnLumos.innerText = 'LUMOS!';
    }
});

// 2. Escutando a ENTRADA do mouse
pomoDeOuro.addEventListener('mouseenter', () => {
    // Math.random() gera um número entre 0 e 1
    const novaPosicaoX = Math.random() * 80; // %
    const novaPosicaoY = Math.random() * 80; // %

    // Altera a posição CSS do elemento
    pomoDeOuro.style.left = `${novaPosicaoX}%`;
    pomoDeOuro.style.top = `${novaPosicaoY}%`;
});

// 3. Escutando a DIGITAÇÃO no campo de texto
// Note que a função recebe o 'event' (o relatório do que aconteceu)
diarioInput.addEventListener('input', (event) => {

    // event.target é o elemento que sofreu a ação (o input)
    // .value pega o que está escrito dentro dele
    const textoDigitado = event.target.value;

    if (textoDigitado === "") {
        diarioResposta.innerText = '...';
    } else {
        // O diário responde de forma fantasmagórica!
        diarioResposta.innerText = `O diário absorveu: "${textoDigitado}"`;
    }
});
// 01
const btnPena = document.getElementById('btn-pena');
const p = document.getElementById('mensagem')
btnPena.addEventListener('click', () => {
    p.innerText = `A pena está flutuando! `
})
// 02
const espelho = document.querySelector('#espelho')
espelho.addEventListener('mouseenter', () => {
    alert("Você vê o seu maior desejo!")
})

// 03
const imgPotter = document.getElementById('personagem');

imgPotter.addEventListener('mouseenter', () => {
    imgPotter.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC9Pj5w412_AB2IJ_yylvDJKrL9zgvEqjiNnno3Yl-qjKnFmt-WqJuQpV3DX_HYflAwjIx4xSKE9wVfRyAr_K4R2ypCvzMWr76J6loVmqktg&s=10"
})
imgPotter.addEventListener('mouseleave', () => {
    imgPotter.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ--yVua14w63mDWVdjSiGqiUZQDvscPF8VI5X7ySYgppi5kRGl4luBoHQ8Otetv0FS5iAarrVoY0Ox58RakIwzQ53flTXmHaJ2TgNQ2Q&s"
})

// 04