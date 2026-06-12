class Sistema {

  constructor(
    usuarios = []
  ) {

    this.usuarios =
      usuarios;

  }

  adicionarUsuario(
    usuario
  ) {

    this.usuarios = [
      ...this.usuarios,
      usuario
    ];

  }

  listarNomes() {

    return this.usuarios.map(
      ({ nome }) => nome
    );

  }

}

const sistema =
  new Sistema();

sistema.adicionarUsuario({
  nome: "Gregory",
  cargo: "Desenvolvedor"
});

sistema.adicionarUsuario({
  nome: "Ana",
  cargo: "Designer"
});

console.log(
  sistema.listarNomes()
);