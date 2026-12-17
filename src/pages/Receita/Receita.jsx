import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Alerta from '../../components/Alerta/Alerta';
import BotaoFavorito from '../../components/BotaoFavorito/BotaoFavorito';
import ChipIngrediente from '../../components/ChipIngrediente/ChipIngrediente';
import EstadoVazio from '../../components/EstadoVazio/EstadoVazio';
import Loader from '../../components/Loader/Loader';
import Tooltip from '../../components/Tooltip/Tooltip';
import useRequisicao from '../../hooks/useRequisicao';
import { buscarIngredientes, buscarReceitaPorId } from '../../services/api';
import { calcularCompatibilidade, criarMapaPorId } from '../../utils/compatibilidade';
import { deveSimularErro, lerIngredientesDaUrl } from '../../utils/url';
import './Receita.css';

export default function Receita() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const idsSelecionados = lerIngredientesDaUrl(location.search);
  const veioDosResultados = idsSelecionados.length > 0;
  const falhar = deveSimularErro(location.search);

  const [passoAtual, setPassoAtual] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const { dados, carregando, erro, tentarNovamente } = useRequisicao(
    () =>
      Promise.all([buscarReceitaPorId(id, { falhar }), buscarIngredientes({ falhar })]).then(
        ([receita, ingredientes]) => ({ receita, ingredientes }),
      ),
    [id, falhar],
  );

  const receita = dados?.receita;
  const totalPassos = receita?.passos.length ?? 0;
  const emModoPassoAPasso = passoAtual !== null;

  useEffect(() => {
    if (!emModoPassoAPasso) return undefined;

    function aoApertarTecla(evento) {
      if (evento.key === 'ArrowRight') setPassoAtual((atual) => Math.min(atual + 1, totalPassos - 1));
      if (evento.key === 'ArrowLeft') setPassoAtual((atual) => Math.max(atual - 1, 0));
    }

    window.addEventListener('keydown', aoApertarTecla);
    return () => window.removeEventListener('keydown', aoApertarTecla);
  }, [emModoPassoAPasso, totalPassos]);

  function voltar() {
    if (location.key === 'default') navigate('/');
    else navigate(-1);
  }

  function aoAlterarFavorita(agoraEhFavorita) {
    setFeedback(
      agoraEhFavorita
        ? { tipo: 'sucesso', texto: 'Receita salva nas suas favoritas!' }
        : { tipo: 'info', texto: 'Receita removida das favoritas.' },
    );
  }

  function concluirReceita() {
    setPassoAtual(null);
    setFeedback({ tipo: 'sucesso', texto: 'Receita concluída! Bom apetite 😋' });
  }

  if (carregando) {
    return (
      <div className="container pagina">
        <Loader mensagem="Separando os ingredientes..." />
      </div>
    );
  }

  if (erro?.status === 404) {
    return (
      <div className="container pagina">
        <EstadoVazio
          emoji="🍳"
          titulo="Receita não encontrada"
          acoes={
            <>
              <button type="button" className="botao botao--secundario" onClick={voltar}>
                ← Voltar
              </button>
              <button type="button" className="botao botao--primario" onClick={() => navigate('/ingredientes')}>
                Buscar outras receitas
              </button>
            </>
          }
        >
          Não existe nenhuma receita com o endereço "{id}". Ela pode ter sido removida ou o link está errado.
        </EstadoVazio>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="container pagina">
        <Alerta
          tipo="erro"
          titulo="Não foi possível carregar a receita"
          acao={
            <button type="button" className="botao botao--secundario botao--pequeno" onClick={tentarNovamente}>
              Tentar novamente
            </button>
          }
        >
          {erro.message}
        </Alerta>
      </div>
    );
  }

  const mapaIngredientes = criarMapaPorId(dados.ingredientes);
  const compatibilidade = calcularCompatibilidade(receita, idsSelecionados, mapaIngredientes);

  function estadoDoIngrediente(idIngrediente) {
    if (!veioDosResultados) return 'neutro';
    if (mapaIngredientes[idIngrediente]?.basico) return 'tem';
    return idsSelecionados.includes(idIngrediente) ? 'tem' : 'falta';
  }

  return (
    <div className="container pagina receita">
      <button type="button" className="botao botao--texto receita__voltar" onClick={voltar}>
        ← Voltar
      </button>

      <header className="receita__cabecalho" style={{ backgroundColor: receita.cor }}>
        <span className="receita__emoji" aria-hidden="true">
          {receita.emoji}
        </span>
        <div className="receita__cabecalho-texto">
          <h1 className="pagina__titulo">{receita.titulo}</h1>
          <p>{receita.descricao}</p>
          <ul className="receita__meta">
            <li>
              <Tooltip texto="Tempo total de preparo">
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
                <span>🍽️ {receita.porcoes} {receita.porcoes === 1 ? 'porção' : 'porções'}</span>
              </Tooltip>
            </li>
          </ul>
          <BotaoFavorito receitaId={receita.id} variante="completo" onAlterar={aoAlterarFavorita} />
        </div>
      </header>

      {feedback && (
        <Alerta tipo={feedback.tipo} onFechar={() => setFeedback(null)} autoFecharMs={3000}>
          {feedback.texto}
        </Alerta>
      )}

      <div className="receita__grade">
        <section className="receita__painel">
          <h2>Ingredientes</h2>
          {veioDosResultados && (
            <p className="receita__resumo">
              {compatibilidade.faltando.length === 0
                ? '✅ Você tem tudo o que precisa!'
                : `🛒 Faltam ${compatibilidade.faltando.length} de ${compatibilidade.tem.length + compatibilidade.faltando.length} ingredientes.`}
            </p>
          )}
          <ul className="receita__ingredientes">
            {receita.ingredientes.map((item) => (
              <li key={item.id}>
                <ChipIngrediente
                  ingrediente={mapaIngredientes[item.id] ?? { id: item.id, nome: item.id, emoji: '•' }}
                  estado={estadoDoIngrediente(item.id)}
                  detalhe={item.quantidade}
                />
              </li>
            ))}
          </ul>
        </section>

        <section className="receita__painel">
          {!emModoPassoAPasso ? (
            <>
              <h2>Modo de preparo</h2>
              <ol className="receita__passos">
                {receita.passos.map((passo) => (
                  <li key={passo}>{passo}</li>
                ))}
              </ol>
              <button type="button" className="botao botao--primario" onClick={() => setPassoAtual(0)}>
                ▶ Cozinhar passo a passo
              </button>
            </>
          ) : (
            <div className="passo-a-passo" aria-live="polite">
              <div className="passo-a-passo__topo">
                <strong>
                  Passo {passoAtual + 1} de {totalPassos}
                </strong>
                <Tooltip texto="Voltar para a lista completa">
                  <button type="button" className="botao botao--texto botao--pequeno" onClick={() => setPassoAtual(null)}>
                    Sair ✕
                  </button>
                </Tooltip>
              </div>

              <div
                className="passo-a-passo__progresso"
                role="progressbar"
                aria-valuemin={1}
                aria-valuemax={totalPassos}
                aria-valuenow={passoAtual + 1}
              >
                <span style={{ width: `${((passoAtual + 1) / totalPassos) * 100}%` }} />
              </div>

              <p key={passoAtual} className="passo-a-passo__texto">
                {receita.passos[passoAtual]}
              </p>

              <div className="passo-a-passo__acoes">
                <button
                  type="button"
                  className="botao botao--secundario"
                  onClick={() => setPassoAtual((atual) => atual - 1)}
                  disabled={passoAtual === 0}
                >
                  ← Anterior
                </button>
                {passoAtual < totalPassos - 1 ? (
                  <button
                    type="button"
                    className="botao botao--primario"
                    onClick={() => setPassoAtual((atual) => atual + 1)}
                  >
                    Próximo →
                  </button>
                ) : (
                  <button type="button" className="botao botao--primario" onClick={concluirReceita}>
                    Concluir 🎉
                  </button>
                )}
              </div>
              <p className="passo-a-passo__dica">Dica: use as setas ← → do teclado.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
