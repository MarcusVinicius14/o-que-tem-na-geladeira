export function calcularCompatibilidade(receita, idsSelecionados, mapaIngredientes) {
  const selecionados = new Set(idsSelecionados);
  const necessarios = receita.ingredientes.filter((item) => !mapaIngredientes[item.id]?.basico);

  const tem = necessarios.filter((item) => selecionados.has(item.id)).map((item) => item.id);
  const faltando = necessarios.filter((item) => !selecionados.has(item.id)).map((item) => item.id);

  const percentual = necessarios.length === 0 ? 100 : Math.round((tem.length / necessarios.length) * 100);

  return { percentual, tem, faltando };
}

export function criarMapaPorId(lista) {
  return Object.fromEntries(lista.map((item) => [item.id, item]));
}
