const usuario = {
  nome: "Gregory",
  endereco: {
    cidade: "São Paulo",
    estado: "SP"
  }
};

const {
  nome,
  endereco: {
    cidade,
    estado
  }
} = usuario;

console.log(nome);
console.log(cidade);
console.log(estado);