// arquivo usuario.js

export const usuario = {
  nome: "Gregory"
};

// arquivo app.js

import {
  usuario
} from "./usuario.js";

console.log(usuario);