const configuracaoPadrao = {
  tema: "light",
  idioma: "pt-BR"
};

const configuracaoUsuario = {
  tema: "dark"
};

const configuracao = {
  ...configuracaoPadrao,
  ...configuracaoUsuario
};

const idioma =
  configuracao?.idioma ??
  "en-US";

console.log(configuracao);
console.log(idioma);