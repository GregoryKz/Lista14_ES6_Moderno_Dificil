const configPadrao = {
  tema: "light",
  idioma: "pt-BR"
};

const configUsuario = {
  tema: "dark"
};

const configuracao = {
  ...configPadrao,
  ...configUsuario
};

console.log(configuracao);