import PromptSync from "prompt-sync";

let valorDaCompra: 400;
let qtItens : 11;
let percentualDesconto: number = 0;

const prompt = PromptSync();

const tipoCliente = prompt("Qual tipo de cliente você é?: VIP, Premium ou Comum? ")

if (tipoCliente === "VIP" && valorDaCompra > 500 ) {

}
