
// 1 - Positivo ou negativo
let num1 = -5;
if (num1 >= 0) {
  console.log("Positivo");
} else {
  console.log("Negativo");
}

// 2 - Maior de idade
let idade = 17;
if (idade >= 18) {
  console.log("Maior de idade");
} else {
  console.log("Menor de idade");
}

// 3 - Par ou ímpar
let num2 = 7;
if (num2 % 2 === 0) {
  console.log("Par");
} else {
  console.log("Ímpar");
}

// 4 - Situação do aluno
let nota = 5;
if (nota >= 6) {
  console.log("Aprovado");
} else {
  console.log("Reprovado");
}

// 5 - Pode votar?
let idadeVoto = 16;
if (idadeVoto >= 16) {
  console.log("Pode votar");
} else {
  console.log("Não pode votar");
}

// 6 - Senha correta
let senha = "1234";
if (senha === "1234") {
  console.log("Acesso permitido");
} else {
  console.log("Acesso negado");
}

// 7 - Temperatura
let temperatura = 30;
if (temperatura >= 25) {
  console.log("Está quente");
} else {
  console.log("Está frio");
}

// 8 - Altura para brinquedo
let altura = 1.50;
if (altura >= 1.40) {
  console.log("Pode entrar");
} else {
  console.log("Não pode entrar");
}

// 9 - Positivo, negativo ou zero
let num3 = 0;
if (num3 > 0) {
  console.log("Positivo");
} else if (num3 < 0) {
  console.log("Negativo");
} else {
  console.log("Zero");
}

// 10 - Classificação de nota
let nota2 = 8;
if (nota2 >= 9) {
  console.log("Excelente");
} else if (nota2 >= 7) {
  console.log("Bom");
} else if (nota2 === 6) {
  console.log("Regular");
} else {
  console.log("Reprovado");
}

// 11 - Pode dirigir?
let idadeDirigir = 18;
let temCNH = true;
if (idadeDirigir >= 18 && temCNH) {
  console.log("Pode dirigir");
} else {
  console.log("Não pode dirigir");
}

// 12 - Desconto
let compra = 120;
if (compra > 100) {
  console.log("Ganhou desconto");
} else {
  console.log("Sem desconto");
}

// 13 - Login
let usuario = "admin";
let senhaLogin = "123";
if (usuario === "admin" && senhaLogin === "123") {
  console.log("Login realizado");
} else {
  console.log("Erro de login");
}

// 14 - Classificação de filme
let idadeFilme = 15;
if (idadeFilme >= 16) {
  console.log("Pode assistir");
} else {
  console.log("Não pode assistir");
}

// 15 - Semáforo
let cor = "verde";

if (cor === "verde") {
  console.log("Pode passar");
} else if (cor === "amarelo") {
  console.log("Atenção");
} else if (cor === "vermelho") {
  console.log("Pare");
} else {
  console.log("Cor inválida");
}