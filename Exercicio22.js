const produtos1 = [
  { nome: "Mouse" }
];

const produtos2 = [
  { nome: "Teclado" }
];

const produtos = [
  ...produtos1,
  ...produtos2
];

console.log(produtos);