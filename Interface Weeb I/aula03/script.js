const sanji = 1000
const usoop = 5000
const resultado = sanji + usoop
console.log(resultado)

// 02
const minhaRecompensa = 50000
const chopper = 1000
if (minhaRecompensa > chopper){
    console.log(true)
}
else{
     console.log (false)
}

// FINAL
const forcaInimigo = prompt ("Forca do navio inimigo (1-10)")
const tripulantes = prompt ("Numero de tripulantes inimigos")
const forcaMinha = 8
const marCalmo = confirm("O mar esta calmo? ")

const podemosVencer = (forcaMinha > forcaInimigo && tripulantes < 50 || marCalmo === true);

if (podemosVencer) {
    console.log ("Podemos vencer!")
}
else{
    console.log ("As chances são baixas!")
}