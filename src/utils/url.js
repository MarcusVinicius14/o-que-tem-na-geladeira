export function lerIngredientesDaUrl(search) {
  const valor = new URLSearchParams(search).get('ingredientes');
  if (!valor) return [];
  return [...new Set(valor.split(',').map((id) => id.trim()).filter(Boolean))];
}

export function montarBuscaDeIngredientes(ids) {
  if (!ids.length) return '';
  return `?ingredientes=${ids.join(',')}`;
}

export function deveSimularErro(search) {
  return new URLSearchParams(search).get('erro') === '1';
}
