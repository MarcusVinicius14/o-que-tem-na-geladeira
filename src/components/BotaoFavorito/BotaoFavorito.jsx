import { useFavoritas } from '../../context/FavoritasContext';
import Tooltip from '../Tooltip/Tooltip';
import './BotaoFavorito.css';

export default function BotaoFavorito({ receitaId, variante = 'icone', onAlterar }) {
  const { ehFavorita, alternarFavorita } = useFavoritas();
  const favorita = ehFavorita(receitaId);
  const dica = favorita ? 'Remover das favoritas' : 'Salvar nas favoritas';

  function aoClicar() {
    alternarFavorita(receitaId);
    onAlterar?.(!favorita);
  }

  return (
    <Tooltip texto={variante === 'icone' ? dica : null} alinhamento="fim">
      <button
        type="button"
        className={`botao-favorito botao-favorito--${variante} ${favorita ? 'botao-favorito--ativo' : ''}`}
        onClick={aoClicar}
        aria-pressed={favorita}
        aria-label={dica}
      >
        <span className="botao-favorito__coracao" aria-hidden="true">
          {favorita ? '❤️' : '🤍'}
        </span>
        {variante === 'completo' && <span>{favorita ? 'Salva nas favoritas' : 'Salvar receita'}</span>}
      </button>
    </Tooltip>
  );
}
