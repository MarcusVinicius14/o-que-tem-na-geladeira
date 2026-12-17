import { useEffect, useState } from 'react';

export default function useRequisicao(buscar, dependencias = []) {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let ativo = true;

    setCarregando(true);
    setErro(null);

    buscar()
      .then((resposta) => {
        if (ativo) setDados(resposta);
      })
      .catch((falha) => {
        if (ativo) {
          setDados(null);
          setErro(falha);
        }
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [...dependencias, tentativa]);

  function tentarNovamente() {
    setTentativa((valor) => valor + 1);
  }

  return { dados, carregando, erro, tentarNovamente };
}
