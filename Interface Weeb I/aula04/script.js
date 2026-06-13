// 01
function fraseDeEfeito(){
    console.log ("Com grandes poderes, vem grandes responsabilidades")
}
fraseDeEfeito()

// 02
function cumprimentar(nome) {
    console.log (`Olá ${nome}`)
}
// 03
function nomeUniverso(){
    return `1610`
}
alert(nomeUniverso())

// MEDIO
function calcularAlturaDoPulo(forcaPulo , gravidade){
    return forcaPulo / gravidade
}
alert(calcularAlturaDoPulo(10 , 50))

// 05
function gerarNomeAranha(nome, sobrenome){
  let primeiraLetraNome = nome[0];
  let primeiraLetraSobrenome = sobrenome[0];
  return `Homem-${primeiraLetraNome}${primeiraLetraSobrenome}`;
}
alert(gerarNomeAranha('Peter', 'Parker'));
// FINAL
cumprimentar('miguel')
function ativarGoHomeMachine() {
    const universo = prompt("Qual o universo de destino?")
    const emergencia = confirm("É uma emergência?")
    if (emergencia === true) {
        return (`EMERGÊNCIA! Abrindo portal para ${universo}`)
    }
    else {
        return (`Alarme falso! ${universo}`)
    }
}
alert (ativarGoHomeMachine())