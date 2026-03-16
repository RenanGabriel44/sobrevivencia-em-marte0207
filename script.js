let oxigenio = Number(prompt("Insira a quantidade de oxigênio restante (litros):"));
let pessoas = Number(prompt("Insira a quantidade de pessoas em Marte:"));
const consumoDiario = 15; // litros por pessoa

let cosnumoBase = pessoas * consumoDiario;
let diasRestantes = oxigenio / cosnumoBase;

alert(`Relatório de Marte: Restam ${diasRestantes.toFixed(0)} dias de oxigênio!`);

alert("oi");