// ===============================
// 1. VARIÁVEIS E CONDICIONAIS BÁSICAS
// ===============================

// 1.1 - Crie uma variável com seu nome e mostre no console.
let nome = "Seu Nome";
console.log(nome);
// OBS: Exibe o valor armazenado na variável "nome".

// 1.2 - Mostre idade e altura com template string.
let idade = 25;
let altura = 1.75;
console.log(`Tenho ${idade} anos e ${altura} metros de altura.`);
// OBS: Usa crases (``) e ${} para inserir variáveis dentro do texto.

// 1.3 - Verifique se está estudando.
let estudando = true;
if (estudando) {
  console.log("Estou estudando.");
} else {
  console.log("Não estou estudando.");
}
// OBS: Estrutura condicional simples (if/else) verificando valor booleano.


// ===============================
// 2. OPERADORES
// ===============================

// 2.1 - Some dois números e mostre o resultado no console.
let num1 = 8;
let num2 = 5;
let soma = num1 + num2;
console.log("A soma é: " + soma);
// OBS: Exibe a soma dos dois números no console.

// 2.2 - Divida dois números e mostre o resto da divisão.
let resto = num1 % num2;
console.log("O resto da divisão é: " + resto);
// OBS: O operador % retorna o resto da divisão.

// 2.3 - Verifique se a idade é maior ou igual a 18.
let idadeMaior = 20;
let maiorIdade = idadeMaior >= 18;
console.log("É maior de idade? " + maiorIdade);
// OBS: Retorna true se for 18 ou mais, senão false.


// ===============================
// 3. CONDIÇÕES
// ===============================

// 3.1 - Peça ao usuário um número e diga se é par ou ímpar.
let numero = prompt("Digite um número:");
if (numero % 2 === 0) {
  alert("O número é par!");
} else {
  alert("O número é ímpar!");
}
// OBS: Usa o operador % para verificar se há resto na divisão por 2.

// 3.2 - Peça ao usuário a idade e diga se ele pode dirigir (>=18).
let idadeUsuario = prompt("Digite sua idade:");
if (idadeUsuario >= 18) {
  alert("Você pode dirigir!");
} else {
  alert("Você ainda não pode dirigir.");
}
// OBS: Verifica se a idade é maior ou igual a 18.

// 3.3 - Peça uma nota (0 a 10) e mostre se está “Reprovado”, “Recuperação” ou “Aprovado”.
let nota = prompt("Digite sua nota (0 a 10):");
if (nota < 5) {
  alert("Reprovado");
} else if (nota >= 5 && nota < 7) {
  alert("Recuperação");
} else {
  alert("Aprovado");
}
// OBS: Usa if, else if e else para classificar a nota.


// ===============================
// 4. LAÇOS DE REPETIÇÃO
// ===============================

// 4.1 - Mostre os números de 1 a 10 com for.
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
// OBS: O laço for repete enquanto i <= 10, incrementando +1 a cada vez.

// 4.2 - Peça um número e mostre a tabuada dele até 10.
let tabuada = prompt("Digite um número para ver a tabuada:");
for (let i = 1; i <= 10; i++) {
  console.log(tabuada + " x " + i + " = " + (tabuada * i));
}
// OBS: Exibe no console a multiplicação do número por 1 até 10.

// 4.3 - Use while para pedir senha até o usuário digitar “1234”.
let senha = "";
while (senha !== "1234") {
  senha = prompt("Digite a senha:");
}
alert("Senha correta!");
// OBS: O laço while continua pedindo senha até que o valor digitado seja “1234”.


// ===============================
// 5. FUNÇÕES
// ===============================

// 5.1 - Crie uma função que receba dois números e retorne a soma.
function somar(a, b) {
  return a + b;
}
console.log("Soma (função): " + somar(3, 4));
// OBS: A função recebe dois valores e retorna a soma deles.

// 5.2 - Crie uma função que receba um nome e retorne "Olá, nome!".
function saudacao(nome) {
  return "Olá, " + nome + "!";
}
console.log(saudacao("Nian"));
// OBS: Retorna uma mensagem de saudação personalizada.

// 5.3 - Crie uma função que calcule a média de 3 notas.
function media(n1, n2, n3) {
  return (n1 + n2 + n3) / 3;
}
console.log("Média: " + media(8, 7, 9));
// OBS: Calcula a média somando as notas e dividindo por 3.

// ===============================
// 6. ARRAYS
// ===============================

// 6.1 - Crie um array com 5 nomes e mostre o primeiro e o último.
let nomes = ["Ana", "Bruno", "Carla", "Diego", "Eduarda"];
console.log("Primeiro nome: " + nomes[0]);
console.log("Último nome: " + nomes[nomes.length - 1]);
// OBS: O primeiro elemento está no índice 0, e o último é acessado com length - 1.

// 6.2 - Adicione um nome novo ao array e mostre todos os elementos.
nomes.push("Fernanda");
console.log("Lista atualizada de nomes: " + nomes);
// OBS: O método .push() adiciona um novo item ao final do array.

// 6.3 - Faça um loop que mostre cada elemento do array.
for (let i = 0; i < nomes.length; i++) {
  console.log("Nome " + (i + 1) + ": " + nomes[i]);
}
// OBS: O laço for percorre o array do índice 0 até o último, mostrando cada elemento.
 
// ===============================
// 7. OBJETOS
// ===============================

// 7.1 - Crie um objeto carro com propriedades marca, modelo e ano. Mostre no console.
let carro = {
  marca: "Toyota",
  modelo: "Corolla",
  ano: 2020
};
console.log(carro);
// OBS: Um objeto é criado com chaves {} e contém propriedades no formato nome: valor.
// OBS: Cada propriedade é separada por vírgula e pode ser acessada com ponto (ex: carro.marca).

// 7.2 - Crie um objeto aluno com nome, idade e notas. Mostre o nome e a média.
let aluno = {
  nome: "Nian Barbosa",
  idade: 18,
  notas: [8, 7.5, 9]
};

let mediaAluno = (aluno.notas[0] + aluno.notas[1] + aluno.notas[2]) / 3;
console.log("Nome do aluno: " + aluno.nome);
console.log("Média: " + mediaAluno);
// OBS: Aqui o objeto tem um array dentro (notas).
// OBS: A média é feita somando os valores do array e dividindo por 3.

// 7.3 - Crie um array de objetos produtos com pelo menos 3 itens (nome e preço). Mostre todos.
let produtos = [
  { nome: "Camiseta", preco: 49.90 },
  { nome: "Calça", preco: 89.90 },
  { nome: "Tênis", preco: 199.90 }
];

for (let i = 0; i < produtos.length; i++) {
  console.log("Produto: " + produtos[i].nome + " - Preço: R$ " + produtos[i].preco);
}
// OBS: Esse exemplo mostra um array (lista) que guarda vários objetos.
// OBS: O laço for percorre o array e exibe nome e preço de cada produto.

// ===============================
// 8. EVENTOS DOM
// ===============================

// 8.1 - Crie um botão que, ao clicar, troque a cor de fundo da página.
/*
HTML:
<button id="btnCor">Trocar Cor</button>

JavaScript:
*/
document.getElementById("btnCor").addEventListener("click", function() {
  document.body.style.backgroundColor = 
    document.body.style.backgroundColor === "lightblue" ? "white" : "lightblue";
});
// OBS: O evento 'click' muda a cor do fundo alternando entre branco e azul claro.


// 8.2 - Crie um input e um botão. Quando clicar, mostre no console o texto digitado.
/*
HTML:
<input id="textoInput" placeholder="Digite algo">
<button id="btnMostrar">Mostrar no Console</button>

JavaScript:
*/
document.getElementById("btnMostrar").addEventListener("click", function() {
  let texto = document.getElementById("textoInput").value;
  console.log("Texto digitado: " + texto);
});
// OBS: Captura o valor digitado no input e exibe no console quando o botão é clicado.


// 8.3 - Crie um botão que conte quantos cliques já foram feitos.
/*
HTML:
<button id="btnContador">Clique aqui</button>
<p id="resultadoCliques">Cliques: 0</p>

JavaScript:
*/
let contador = 0;
document.getElementById("btnContador").addEventListener("click", function() {
  contador++;
  document.getElementById("resultadoCliques").innerText = "Cliques: " + contador;
});
// OBS: Cada vez que o botão é clicado, a variável contador soma +1 e o texto é atualizado.


// ===============================
// 9. MANIPULAÇÃO DE STRINGS
// ===============================

// 9.1 - Peça um nome e mostre quantas letras ele tem.
let nomeString = prompt("Digite seu nome:");
alert("Seu nome tem " + nomeString.length + " letras.");
// OBS: O método .length conta quantos caracteres tem a string.

// 9.2 - Peça uma frase e mostre em letras maiúsculas.
let frase = prompt("Digite uma frase:");
alert("Em maiúsculas: " + frase.toUpperCase());
// OBS: O método .toUpperCase() transforma todo o texto em letras maiúsculas.

// 9.3 - Peça um texto e mostre apenas os 5 primeiros caracteres.
let texto = prompt("Digite um texto:");
alert("Primeiros 5 caracteres: " + texto.substring(0, 5));
// OBS: O método .substring(início, fim) pega uma parte da string, começando em 0 e indo até 5.


// ===============================
// 10. PROMISES E FETCH API
// ===============================

// 10.1 - Crie uma Promise que resolve depois de 3 segundos com a mensagem "Concluído!".
let promessa = new Promise(function(resolve) {
  setTimeout(function() {
    resolve("Concluído!");
  }, 3000);
});

promessa.then(function(mensagem) {
  console.log(mensagem);
});
// OBS: A Promise espera 3 segundos (3000 ms) e depois executa o resolve, mostrando “Concluído!” no console.


// 10.2 - Use fetch para buscar dados de https://jsonplaceholder.typicode.com/todos/1 e mostre no console.
fetch("https://jsonplaceholder.typicode.com/todos/1")
  .then(response => response.json())
  .then(dados => console.log(dados))
  .catch(erro => console.error("Erro:", erro));
// OBS: O fetch faz uma requisição HTTP e retorna os dados em formato JSON.


// 10.3 - Use fetch para buscar uma lista de posts (/posts) e mostre apenas os títulos no console.
fetch("https://jsonplaceholder.typicode.com/posts")
  .then(response => response.json())
  .then(posts => {
    posts.forEach(post => console.log("Título: " + post.title));
  })
  .catch(erro => console.error("Erro:", erro));
// OBS: Percorre o array de posts retornado pela API e mostra só o campo “title” de cada item.
