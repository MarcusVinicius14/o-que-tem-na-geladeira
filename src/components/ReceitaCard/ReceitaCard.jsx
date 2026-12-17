import { Link } from 'react-router-dom';
import BotaoFavorito from '../BotaoFavorito/BotaoFavorito';
import Tooltip from '../Tooltip/Tooltip';
import './ReceitaCard.css';

function corDaCompatibilidade(percentual) {
  if (percentual === 100) return 'completa';
  if (percentual >= 50) return 'parcial';
  return 'baixa';
}

export default function ReceitaCard({ receita, para, compatibilidade, mapaIngredientes = {} }) {
  const destino = para ?? `/receita/${receita.id}`;
  const nomesFaltando = compatibilidade?.faltando.map((id) => mapaIngredientes[id]?.nome ?? id) ?? [];

  return (
    <article className="receita-card">
      <Link to={destino} className="receita-card__link">
        <div className="receita-card__capa" style={{ backgroundColor: receita.cor }}>
          <span className="receita-card__emoji" aria-hidden="true">
            {receita.emoji}
          </span>
        </div>

        <div className="receita-card__corpo">
          <h3 className="receita-card__titulo">{receita.titulo}</h3>
          <p className="receita-card__descricao">{receita.descricao}</p>

          <ul className="receita-card__meta" aria-label="Informações da receita">
            <li>
              <Tooltip texto="Tempo de preparo">
                <span>⏱️ {receita.tempoMinutos} min</span>
              </Tooltip>
            </li>
            <li>
              <Tooltip texto="Nível de dificuldade">
                <span>👩‍🍳 {receita.dificuldade}</span>
              </Tooltip>
            </li>
            <li>
              <Tooltip texto="Quantas pessoas serve">
                <span>🍽️ {receita.porcoes}</span>
              </Tooltip>
            </li>
          </ul>

          {compatibilidade && (
            <div className={`compatibilidade compatibilidade--${corDaCompatibilidade(compatibilidade.percentual)}`}>
              <div className="compatibilidade__topo">
                <span>Você tem</span>
                <strong>{compatibilidade.percentual}%</strong>
              </div>
              <div
                className="compatibilidade__barra"
                role="meter"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={compatibilidade.percentual}
                aria-label="Ingredientes que você já tem"
              >
                <span style={{ width: `${compatibilidade.percentual}%` }} />
              </div>
              <p className="compatibilidade__faltando">
                {nomesFaltando.length === 0 ? 'Dá pra fazer agora! 🎉' : `Falta: ${nomesFaltando.join(', ')}`}
              </p>
            </div>
          )}
        </div>
      </Link>

      <div className="receita-card__favorito">
        <BotaoFavorito receitaId={receita.id} />
      </div>
    </article>
  );
}
