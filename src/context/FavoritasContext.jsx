import { createContext, useContext, useEffect, useState } from 'react';

const CHAVE_ARMAZENAMENTO = 'geladeira:favoritas';

const FavoritasContext = createContext(null);

function lerFavoritasSalvas() {
  try {
    const salvo = localStorage.getItem(CHAVE_ARMAZENAMENTO);
    const lista = salvo ? JSON.parse(salvo) : [];
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

export function FavoritasProvider({ children }) {
  const [favoritas, setFavoritas] = useState(lerFavoritasSalvas);

  useEffect(() => {
    localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(favoritas));
  }, [favoritas]);

  function ehFavorita(id) {
    return favoritas.includes(id);
  }

  function alternarFavorita(id) {
    setFavoritas((atuais) => (atuais.includes(id) ? atuais.filter((item) => item !== id) : [...atuais, id]));
  }

  function limparFavoritas() {
    setFavoritas([]);
  }

  const valor = { favoritas, ehFavorita, alternarFavorita, limparFavoritas };

  return <FavoritasContext.Provider value={valor}>{children}</FavoritasContext.Provider>;
}

export function useFavoritas() {
  const contexto = useContext(FavoritasContext);
  if (!contexto) {
    throw new Error('useFavoritas precisa estar dentro de <FavoritasProvider>.');
  }
  return contexto;
}
