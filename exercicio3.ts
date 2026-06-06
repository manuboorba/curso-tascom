import PromptSync from "prompt-sync";

const prompt = PromptSync();

const anoString = prompt("Digite um ano: ")

let ano = Number(anoString)

if ((ano % 4 == 0 && ano % 100 != 0) || ano % 400 == 0){
    console.log("Ano bissexto")
}

else {
    console.log("Ano não é bissexto")
}