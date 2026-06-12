const executar = (
  valor,
  funcao
) => funcao(valor);

const dobro = n => n * 2;

console.log(
  executar(
    10,
    dobro
  )
);