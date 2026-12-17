import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Alerta from '../../components/Alerta/Alerta';
import ChipIngrediente from '../../components/ChipIngrediente/ChipIngrediente';
import EstadoVazio from '../../components/EstadoVazio/EstadoVazio';
import Loader from '../../components/Loader/Loader';
import ReceitaCard from '../../components/ReceitaCard/ReceitaCard';
import Tooltip from '../../components/Tooltip/Tooltip';
import useRequisicao from '../../hooks/useRequisicao';
import { buscarIngredientes, buscarReceitas } from '../../services/api';
import { calcularCompatibilidade, criarMapaPorId } from '../../utils/compatibilidade';
import { pluralizar } from '../../utils/texto';
import { deveSimularErro, lerIngredientesDaUrl, montarBuscaDeIngredientes } from '../../utils/url';
import './Resultados.css';

const ORDENACOES = {
  compatibilidade: (a, b) =>
    b.compatibilidade.percentual - a.compatibilidade.percentual || a.receita.tempoMinutos - b.receita.tempoMinutos,
  rapidas: (a, b) => a.receita.tempoMinutos - b.receita.tempoMinutos,
};

export default function Resultados() {
  const navigate = useNavigate();
  const location = useLocation();

  const idsSelecionados = lerIngredientesDaUrl(location.search);
  const falhar = deveSimularErro(location.search);
  const busca = montarBuscaDeIngredientes(idsSelecionados);

  const [somenteCompletas, setSomenteCompletas] = useState(false);
  const [ordem, setOrdem] = useState('compatibilidade');
  const [resumoVisivel, setResumoVisivel] = useState(true);

  const { dados, carregando, erro, tentarNovamente } = useRequisicao(
    () =>
      Promise.all([buscarReceitas({ falhar }), buscarIngredientes({ falhar })]).then(([receitas, ingredientes]) => ({
        receitas,
        ingredientes,
      })),
    [falhar],
  );

  if (idsSelecionados.length === 0) {
    return (
      <div className="container pagina">
        <EstadoVazio
          emoji="🧊"
          titulo="Sua geladeira está vazia"
          acoes={
            <button type="button" className="botao botao--primario" onClick={() => navigate('/ingredientes')}>
              Escolher ingredientes
            </button>
          }
        >
          Escolha pelo menos um ingrediente para ver as receitas que dá pra fazer.
        </EstadoVazio>
      </div>
    );
  }

  const mapaIngredientes = dados ? criarMapaPorId(dados.ingredientes) : {};
  const selecionadosConhecidos = idsSelecionados.filter((id) => mapaIngredientes[id]);

  const resultados = (dados?.receitas ?? [])
    .map((receita) => ({
      receita,
      compatibilidade: calcularCompatibilidade(receita, idsSelecionados, mapaIngredientes),
    }))
    .filter(({ compatibilidade }) => compatibilidade.tem.length > 0)
    .sort(ORDENACOES[ordem]);

  const quantidadeCompletas = resultados.filter(({ compatibilidade }) => compatibilidade.percentual === 100).length;
  const visiveis = somenteCompletas
    ? resultados.filter(({ compatibilidade }) => compatibilidade.percentual === 100)
    : resultados;

  function editarIngredientes() {
    navigate(`/ingredientes${busca}`);
  }

  return (
    <div className="container pagina resultados">
      <div className="resultados__topo">
        <div>
          <h1 className="pagina__titulo">Receitas para você</h1>
          <p className="pagina__subtitulo">Ordenadas pelo quanto você já tem de cada uma.</p>
        </div>
        <button type="button" className="botao botao--secundario" onClick={editarIngredientes}>
          ✏️ Editar ingredientes
        </button>
      </div>

      {carregando && <Loader mensagem="Combinando seus ingredientes..." />}

      {erro && (
        <Alerta
          tipo="erro"
          titulo="Não foi possível buscar as receitas"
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
        <>
          <div className="resultados__selecionados" aria-label="Ingredientes escolhidos">
            <span className="resultados__rotulo">Você tem:</span>
            {selecionadosConhecidos.map((id) => (
              <ChipIngrediente key={id} ingrediente={mapaIngredientes[id]} estado="tem" tamanho="pequeno" />
            ))}
          </div>

          {resultados.length === 0 ? (
            <EstadoVazio
              emoji="🍽️"
              titulo="Nenhuma receita encontrada"
              acoes={
                <button type="button" className="botao botao--primario" onClick={editarIngredientes}>
                  Adicionar ingredientes
                </button>
              }
            >
              Nenhuma receita do nosso catálogo usa esses ingredientes. Que tal marcar mais alguns?
            </EstadoVazio>
          ) : (
            <>
              {resumoVisivel && (
                <Alerta tipo="sucesso" onFechar={() => setResumoVisivel(false)}>
                  Encontramos <strong>{pluralizar(resultados.length, 'receita', 'receitas')}</strong>.{' '}
                  {quantidadeCompletas > 0
                    ? `${pluralizar(quantidadeCompletas, 'dá', 'dão')} pra fazer agora, sem ir ao mercado!`
                    : 'Nenhuma dá pra fazer só com o que você tem, mas algumas estão quase lá.'}
                </Alerta>
              )}

              <div className="resultados__filtros">
                <Tooltip texto="Mostra só receitas em que você tem todos os ingredientes">
                  <label className="resultados__alternar">
                    <input
                      type="checkbox"
                      checked={somenteCompletas}
                      onChange={(evento) => setSomenteCompletas(evento.target.checked)}
                    />
                    <span>Só o que dá pra fazer agora</span>
                  </label>
                </Tooltip>

                <label className="resultados__ordem">
                  <span>Ordenar por</span>
                  <select value={ordem} onChange={(evento) => setOrdem(evento.target.value)}>
                    <option value="compatibilidade">Mais compatíveis</option>
                    <option value="rapidas">Mais rápidas</option>
                  </select>
                </label>
              </div>

              {visiveis.length === 0 ? (
                <EstadoVazio
                  emoji="🛒"
                  titulo="Ainda falta alguma coisa em todas"
                  acoes={
                    <button type="button" className="botao botao--secundario" onClick={() => setSomenteCompletas(false)}>
                      Mostrar as que estão quase lá
                    </button>
                  }
                >
                  Nenhuma receita fica completa só com o que você marcou.
                </EstadoVazio>
              ) : (
                <div className="grade-cards">
                  {visiveis.map(({ receita, compatibilidade }) => (
                    <ReceitaCard
                      key={receita.id}
                      receita={receita}
                      para={`/receita/${receita.id}${busca}`}
                      compatibilidade={compatibilidade}
                      mapaIngredientes={mapaIngredientes}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
