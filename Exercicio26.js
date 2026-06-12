const usuario = {};

const cidade =
  usuario.cidade ??
  usuario.estado ??
  "Não informado";

console.log(cidade);