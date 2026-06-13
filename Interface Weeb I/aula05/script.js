// 01
const planetas = [
    { nome: "Tatooine" },
    { nome: "Hoth" },
    { nome: "Endor" }
];
// 02
const darthVader = [
    { lado: "Sombrio", arma: "Sabre de luz" }
]
// 03
console.log (planetas[2]);

// 04
const navesRebeldes = [

]
navesRebeldes.push("Tantive IV")
console.log (navesRebeldes)
// 05
const bb8 = [{
    modelo: "R-34",
    cor: "Cinza",
    dono: "Miguel"
}];
console.log(`O droide ${bb8[0].modelo} de cor ${bb8[0].cor} pertence a ${bb8[0].dono}`);

// 06
const esquadraoRogue = [
    {
        piloto: "Petruco",
        nave: "Nasa 8-E65"
    }
]

const novoPiloto ={
nome: prompt ("Nome:  "),
nave: prompt("Nave: ")
}; 
esquadraoRogue.push(novoPiloto)
alert ( `O Esquadrão Rogue agora tem ${esquadraoRogue.length} pilotos. Bem-vindo, ${novoPiloto.nome}!`)