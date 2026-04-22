const numeroEntrada = document.getElementById ("numero");
const intentosDiv = document.getElementById ("intentos");
const mensajeDiv = document.getElementById ("mensaje");

let numeroMagico = Math.floor(Math.random() * 10+1);
let numeroIntentos = 3;

function adivinar(){
 let intento = parseInt(numeroEntrada.value);
 
 numeroIntentos = numeroIntentos - 1;
 if (intento === numeroMagico){
    mensajeDiv.textContent = "GANASTE!!!";
    return;
 }

 if (numeroIntentos === 0){
    mensajeDiv.textContent = "GAME OVER!!! El numero era: " +numeroMagico;
    return;
 }

 if (intento < numeroMagico){
    mensajeDiv.textContent = "El numero magico es mayor";
 }else {
    mensajeDiv.textContent = "El numero magico es menor";
 }

 intentosDiv.textContent = "Te quedan ..."+numeroIntentos+ "intentos!"
 numeroEntrada.value="";
 
}


