console.log("--- EXERCÍCIO 1 ---");

const servidores = [
  { nome: "Servidor Web", status: "Online", cpu: 45 },
  { nome: "Banco de Dados", status: "Online", cpu: 78 },
  { nome: "Servidor de Backup", status: "Offline", cpu: 0 },
  { nome: "API Pagamentos", status: "Online", cpu: 92 }
]

servidores.forEach((servidor) => {
  console.log(`Servidor: ${servidor.nome} - Status: ${servidor.status}`);

  if (servidor.cpu > 80) {
    console.log(`ALERTA: Alto consumo de CPU no ${servidor.nome}!`);
  }
})



console.log("--- EXERCÍCIO 2 ---");

const produtos = [
  { nome: "Mouse Gamer", preco: 150 },
  { nome: "Teclado Mecânico", preco: 300 },
  { nome: "Headset USB", preco: 200 },
  { nome: "Mousepad XL", preco: 80 }
]

const produtosReajustados = produtos.map((produto) => {
  return {
    nome: produto.nome,
    preco: Number((produto.preco * 1.10).toFixed(2))
  }
})

console.log("Lista Original:", produtos);
console.log("Lista Reajustada:", produtosReajustados)



console.log("--- EXERCÍCIO 3 ---");

const candidatos = [
  { nome: "Lucas", notaTecnica: 8.5, possuiPortfolio: true },
  { nome: "Mariana", notaTecnica: 6.0, possuiPortfolio: true },
  { nome: "Pedro", notaTecnica: 9.0, possuiPortfolio: false },
  { nome: "Juliana", notaTecnica: 7.5, possuiPortfolio: true },
  { nome: "Rafael", notaTecnica: 5.5, possuiPortfolio: false }
]

const aprovados = candidatos.filter((candidato) => {
  return candidato.notaTecnica >= 7.0 && candidato.possuiPortfolio === true
})

console.log("Candidatos Aprovados:", aprovados)



console.log("--- EXERCÍCIO 4 ---")

const clientes = [
  { id: 101, nome: "Empresa Alpha", plano: "Básico" },
  { id: 102, nome: "Tech Solutions", plano: "Enterprise" },
  { id: 103, nome: "Comércio Silva", plano: "Pro" },
  { id: 104, nome: "Inova Web", plano: "Enterprise" }
]

let idBuscado = 103;

const clienteEncontrado = clientes.find((cliente) => {
  return cliente.id === idBuscado;
})

if (clienteEncontrado) { 
  console.log(`Cliente localizado: ${clienteEncontrado.nome} - Plano: ${clienteEncontrado.plano}`);
} else {
  // Caso não encontre nenhum ID correspondente, o .find() retorna undefined e cai aqui
  console.log("Cliente não encontrado no sistema.")
}



console.log("--- EXERCÍCIO 5 ---");

const vendasDoDia = [
  { idVenda: 1, produto: "Cabo HDMI", valor: 35.00 },
  { idVenda: 2, produto: "SSD 480GB", valor: 240.00 },
  { idVenda: 3, produto: "Fonte 500W", valor: 310.00 },
  { idVenda: 4, produto: "Pendrive 64GB", valor: 45.00 }
]

const faturamentoTotal = vendasDoDia.reduce((acumulador, venda) => {
  return acumulador + venda.valor;
}, 0)

console.log(`Faturamento total do dia: R$ ${faturamentoTotal.toFixed(2)}`);



console.log("--- EXERCÍCIO 6 ---");

const funcionarios = ["ana.silva", "carlos.souza", "beatriz.lima"];

const listaComForEach = funcionarios.forEach((funcionario) => {
  return funcionario + "@empresa.com.br";
});
console.log("Resultado com forEach:", listaComForEach);

const listaComMap = funcionarios.map((funcionario) => {
  return funcionario + "@empresa.com.br";
})
console.log("Resultado com map:", listaComMap);
