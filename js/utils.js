export const obterElemento = (id) => document.getElementById(id);

export const valorNegativoOuZero = (valor) => valor <= 0;

export const formataMoeda = (valor) =>
  valor.toFixed(2).replace(".", ",");

export const atualizarInterface = (gastosPorCategoria) => {
  gastosPorCategoria.categorias.forEach(({ nome, valor }) => {
    const elemento = obterElemento(nome);
    elemento.textContent = `${nome.charAt(0).toUpperCase() + nome.slice(1)}: R$ ${formataMoeda(valor)}`;
  });

  const total = gastosPorCategoria.obterTotal();
  obterElemento("total").textContent = `Total: R$ ${formataMoeda(total)}`;
};