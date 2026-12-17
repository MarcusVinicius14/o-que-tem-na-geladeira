import { useLocation, useNavigate } from 'react-router-dom';
import Alerta from '../../components/Alerta/Alerta';
import Loader from '../../components/Loader/Loader';
import ReceitaCard from '../../components/ReceitaCard/ReceitaCard';
import useRequisicao from '../../hooks/useRequisicao';
import { buscarReceitas } from '../../services/api';
import { deveSimularErro } from '../../utils/url';
import './Inicio.css';

const PASSOS = [
  { emoji: '🧊', titulo: 'Abra a geladeira', texto: 'Marque os ingredientes que você tem em casa agora.' },
  { emoji: '🔎', titulo: 'Veja o que dá pra fazer', texto: 'As receitas aparecem ordenadas pelo que você já tem.' },
  { emoji: '👩‍🍳', titulo: 'Cozinhe passo a passo', texto: 'Siga uma etapa de cada vez, sem se perder.' },
];

export default function Inicio() {
  const navigate = useNavigate();
  const location = useLocation();
  const falhar = deveSimularErro(location.search);

  const { dados: receitas, carregando, erro, tentarNovamente } = useRequisicao(
    () => buscarReceitas({ falhar }),
    [falhar],
  );

  const destaques = receitas?.filter((receita) => receita.destaque) ?? [];

  return (
    <div className="inicio">
      <section className="inicio__hero">
        <div className="container inicio__hero-conteudo">
          <div>
            <p className="inicio__selo">Chega de desperdício 🌱</p>
            <h1 className="inicio__titulo">
              Não sabe o que cozinhar? <span>Comece pelo que você já tem.</span>
            </h1>
            <p className="inicio__texto">
              Marque os ingredientes da sua geladeira e descubra receitas que dá pra fazer agora, ou quase.
            </p>
            <div className="inicio__acoes">
              <button type="button" className="botao botao--primario" onClick={() => navigate('/ingredientes')}>
                Abrir a geladeira →
              </button>
              <button type="button" className="botao botao--secundario" onClick={() => navigate('/favoritas')}>
                ❤️ Minhas favoritas
              </button>
            </div>
          </div>
          <div className="inicio__ilustracao" aria-hidden="true">
            <span>🥚</span>
            <span>🧀</span>
            <span>🍅</span>
            <span>🥦</span>
            <span>🍗</span>
            <span>🥕</span>
          </div>
        </div>
      </section>

      <section className="container inicio__secao">
        <h2>Como funciona</h2>
        <ol className="inicio__passos">
          {PASSOS.map((passo, indice) => (
            <li key={passo.titulo} className="inicio__passo">
              <span className="inicio__passo-numero">{indice + 1}</span>
              <span className="inicio__passo-emoji" aria-hidden="true">
                {passo.emoji}
              </span>
              <h3>{passo.titulo}</h3>
              <p>{passo.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container inicio__secao">
        <h2>Receitas em destaque</h2>

        {carregando && <Loader mensagem="Buscando receitas..." />}

        {erro && (
          <Alerta
            tipo="erro"
            titulo="Erro ao carregar as receitas"
            acao={
              <button type="button" className="botao botao--secundario botao--pequeno" onClick={tentarNovamente}>
                Tentar novamente
              </button>
            }
          >
            {erro.message}
          </Alerta>
        )}

        {!carregando && !erro && (
          <div className="grade-cards">
            {destaques.map((receita) => (
              <ReceitaCard key={receita.id} receita={receita} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
