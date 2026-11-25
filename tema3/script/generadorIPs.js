function mostrarDireccionRed() {

    document.getElementById("ip").textContent = "192.168.1.0";

}

function generarIP() {
    let numero_Aleatorio;
    numero_Aleatorio = Math.random();
    numero_Aleatorio = numero_Aleatorio*253;
    numero_Aleatorio = Math.floor(numero_Aleatorio);
    numero_Aleatorio = numero_Aleatorio + 2;
    document.getElementById("ip").textContent = "192.168.1." + numero_Aleatorio;
}

function mostrarPuertaEnlace() {
    document.getElementById("ip").textContent = "192.168.1.1";
}

function mostrarBroadcast() {
    document.getElementById("ip").textContent = "192.168.1.255";
}

function mostrarMascara() {
    document.getElementById("ip").textContent = "255.255.255.0";
}