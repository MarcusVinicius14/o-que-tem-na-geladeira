import receitas from '../data/receitas.json';
import ingredientes from '../data/ingredientes.json';

const ATRASO_MS = 700;

export class ErroDeRequisicao extends Error {
  constructor(mensagem, status) {
    super(mensagem);
    this.name = 'ErroDeRequisicao';
    this.status = status;
  }
}

function simularRequisicao(obterDados, { falhar = false } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (falhar) {
        reject(new ErroDeRequisicao('O servidor não respondeu. Verifique sua conexão e tente novamente.', 500));
        return;
      }
      try {
        resolve(structuredClone(obterDados()));
      } catch (erro) {
        reject(erro);
      }
    }, ATRASO_MS);
  });
}

export function buscarIngredientes(opcoes) {
  return simularRequisicao(() => ingredientes, opcoes);
}

export function buscarReceitas(opcoes) {
  return simularRequisicao(() => receitas, opcoes);
}

export function buscarReceitaPorId(id, opcoes) {
  return simularRequisicao(() => {
    const receita = receitas.find((item) => item.id === id);
    if (!receita) {
      throw new ErroDeRequisicao(`Não encontramos a receita "${id}".`, 404);
    }
    return receita;
  }, opcoes);
}
