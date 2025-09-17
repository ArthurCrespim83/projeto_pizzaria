// Elaborar um programa para uma pizzaria, o qual leia o valor total de uma conta e quantos clientes vão pagá-la. 
// Calcule e informe o valor a ser pago por cliente. 
// Exemplo:

// Valor da Conta: R$ 90,00
// Numero de Clientes: 3
// Valor por Cliente: R$ 30,00

let valorContaString = prompt("Digite o valor total da conta: ")
let numeroClienteString = prompt("Digite o numero de Clientes: ")
let valorConta = parseFloat(valorContaString);
let numeroCliente = parseFloat (numeroClienteString);

let valorPorCliente = valorConta / numeroCliente;
alert("O valor por cliente é: R$ " + valorPorCliente.toFixed(2))