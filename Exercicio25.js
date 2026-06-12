const empresa = {
  setores: {
    ti: {
      gerente: {
        nome: "Carlos"
      }
    }
  }
};

console.log(
  empresa?.setores?.ti?.gerente?.nome
);