import promptSync from 'prompt-sync';
const prompt = promptSync();

let totalReceitas: number = 0;
let totalDespesas: number = 0;
let programaRodando: boolean = true;

console.log("---Bem-vindo ao seu Gerenciador Financeiro---");

while (programaRodando) {
    
    console.log("\nEscolha uma opção:");
    console.log("1 - Adicionar Receita");
    console.log("2 - Adicionar Despesa");
    console.log("3 - Mostrar Resumo Financeiro");
    console.log("4 - Sair");
    
    let opcao: string = prompt("Digite o número da opção desejada: ");
    
    switch (opcao) {
        case '1':
            console.log("\n-- ADICIONAR RECEITA --");
            let valorReceita: number = parseFloat(prompt("Digite o valor da receita: R$ "));
            
            if (!isNaN(valorReceita) && valorReceita > 0) {
                totalReceitas += valorReceita;
                console.log("Receita adicionada com sucesso!");
            } else {
                console.log("Valor inválido! Digite apenas números positivos.");
            }
            break;
            
        case '2':
            console.log("\n-- ADICIONAR DESPESA --");
            let valorDespesa: number = parseFloat(prompt("Digite o valor da despesa: R$ "));
            
            if (!isNaN(valorDespesa) && valorDespesa > 0) {
                totalDespesas += valorDespesa;
                console.log("Despesa adicionada com sucesso!");
            } else {
                console.log("Valor inválido! Digite apenas números positivos.");
            }
            break;
            
        case '3':
            console.log("\n-- RESUMO FINANCEIRO --");
            let saldoAtual: number = totalReceitas - totalDespesas;
            
            console.log(`Total de Receitas: R$ ${totalReceitas.toFixed(2)}`);
            console.log(`Total de Despesas: R$ ${totalDespesas.toFixed(2)}`);
            console.log(`Saldo Atual: R$ ${saldoAtual.toFixed(2)}`);
            break;
            
        case '4':
            console.log("\nEncerrando o programa... Até logo!");
            programaRodando = false; 
            break;
            
        default:
            console.log("\nOpção inválida! Por favor, digite um número de 1 a 4.");
            break;
    }
}