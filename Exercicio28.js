const pessoa = {
  nome: "Gregory"
};

const trabalho = {
  cargo: "Desenvolvedor"
};

const perfil = {
  ...pessoa,
  ...trabalho
};

console.log(perfil);