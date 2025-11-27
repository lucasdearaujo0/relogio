let relogio = document.getElementById("relogio")
let cronometro = document.getElementById("cronometro")
let iniciar = document.getElementById("iniciar")
let parar = document.getElementById("parar")
let zerar = document.getElementById("zerar")

console.log(cronometro, relogio, iniciar, parar, zerar)

function atualizarRelogio() {

    let horario = new Date();

    let hora = horario.getHours().toString().padStart(2, "0")
    let minuto = horario.getMinutes().toString().padStart(2, "0")
    let segundo = horario.getSeconds().toString().padStart(2, "0")

    let texto = hora + ":" + minuto + ":" + segundo
    relogio.innerText = texto
}

atualizarRelogio()
setInterval(atualizarRelogio, 1)



let tempoCronometro = [0, 0, 0]
function atualizarCronometro() {
    tempoCronometro[2]++;
    if (tempoCronometro[2] == 60) {
        tempoCronometro[2] = 0
        tempoCronometro[1]++

    }
    if (tempoCronometro[1] == 60) {
        tempoCronometro[1] = 0
        tempoCronometro[0]++

    }
    cronometro.innerText = tempoCronometro[0].toString().padStart(2, "0")
        + ":" + tempoCronometro[1].toString().padStart(2, "0") + ":" + tempoCronometro[2].toString().padStart(2, "0")
}

let id
let ativo = false
parar.style.display = "none"
zerar.style.display = "none"
iniciar.addEventListener("click", () => {
    if (ativo == false) {
        id = setInterval(atualizarCronometro, 1000);
        ativo = true
        parar.style.display = "inline"
        zerar.style.display = "inline"
        iniciar.style.display = "none"
    }
})
parar.addEventListener("click", () => {
    clearInterval(id)
    ativo = false
    parar.style.display = "none"
    iniciar.style.display = "inline"
})
zerar.addEventListener("click", () => {
    tempoCronometro = [0, 0, 0]
     cronometro.innerText = "00:00:00"
     if(ativo==false){
        zerar.style.display = "none"
     }

})

let temporiador = document.getElementById("temporizador")
let tempo = document.getElementById("tempo")
let botao = document.getElementById("botao")

let tempoTemporizador 
function atualizarTemporizador(){
     tempoTemporizador[2]--

     if(tempoTemporizador[2] == -1){
        tempoTemporizador[2] = 59
        tempoTemporizador[1] --
     }
      if(tempoTemporizador[1] == -1){
        tempoTemporizador[1] = 59
        tempoTemporizador[0] --
      }
     
      temporizador.innerText = tempoTemporizador[0].toString().padStart(2, "0") + ":" 
      tempoTemporizador[1].toString().padStart(2, "0") + ":"
      tempoTemporizador[2].toString().padStart(2, "0")

}
let ativoTemporizador = false
botao.addEventListener("click", ()=>{
    if(ativoTemporizador == false){
    tempoTemporizador = [0, tempo.value, 0]
    setInterval(atualizarTemporizador, 1000)
    ativoTemporizador = true
    }
})