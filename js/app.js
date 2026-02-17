import { Categoria, ListaGastosPorCategoria } from "./classes.js";
import { valorNegativoOuZero, atualizarInterface } from "./utils.js";

const gastosPorCategoria = new ListaGastosPorCategoria(
  new Categoria("alimentacao"),
  new Categoria("transporte"),
  new Categoria("lazer"),
  new Categoria("outros")
);

const formulario = document.querySelector("#form-gastos");
const botaoLimpar = document.querySelector("#btn-limpar");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const valorInformado = parseFloat(formulario.elements.valor.value);
  const categoriaInformada = formulario.elements.categoria.value;

  if (valorNegativoOuZero(valorInformado)) {
    alert("Informe um valor maior que zero.");
    return;
  }

  const categoria = gastosPorCategoria.obterCategoriaPorNome(categoriaInformada);

  if (!categoria) {
    alert("Selecione uma categoria válida.");
    return;
  }

  categoria.adicionarValor(valorInformado);
  atualizarInterface(gastosPorCategoria);
  formulario.reset();
});

botaoLimpar.addEventListener("click", () => {
  gastosPorCategoria.limparTudo();
  atualizarInterface(gastosPorCategoria);
});