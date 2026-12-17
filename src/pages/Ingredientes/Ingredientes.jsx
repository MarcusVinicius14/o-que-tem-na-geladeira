import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Alerta from '../../components/Alerta/Alerta';
import BarraBusca from '../../components/BarraBusca/BarraBusca';
import ChipIngrediente from '../../components/ChipIngrediente/ChipIngrediente';
import EstadoVazio from '../../components/EstadoVazio/EstadoVazio';
import Loader from '../../components/Loader/Loader';
import ModalConfirmacao from '../../components/ModalConfirmacao/ModalConfirmacao';
import Tooltip from '../../components/Tooltip/Tooltip';
import useRequisicao from '../../hooks/useRequisicao';
import { buscarIngredientes } from '../../services/api';
import { normalizarTexto, pluralizar } from '../../utils/texto';
import { deveSimularErro, lerIngredientesDaUrl, montarBuscaDeIngredientes } from '../../utils/url';
import './Ingredientes.css';

function agruparPorCategoria(lista) {
  return lista.reduce((grupos, ingrediente) => {
    (grupos[ingrediente.categoria] ??= []).push(ingrediente);
    return grupos;
  }, {});
}

export default function Ingredientes() {
  const navigate = useNavigate();
  const location = useLocation();
  const falhar = deveSimularErro(location.search);

  const [selecionados, setSelecionados] = useState(() => lerIngredientesDaUrl(location.search));
  const [busca, setBusca] = useState('');
  const [modalAberto, setModalAberto] = useState(false);
  const [mensagem, setMensagem] = useState(null);

  const {
    dados: ingredientes,
    carregando,
    erro,
    tentarNovamente,
  } = useRequisicao(() => buscarIngredientes({ falhar }), [falhar]);

  const lista = ingredientes ?? [];
  const basicos = lista.filter((ingrediente) => ingrediente.basico);
  const selecionaveis = lista.filter((ingrediente) => !ingrediente.basico);
  const termo = normalizarTexto(busca);
  const filtrados = selecionaveis.filter((ingrediente) => normalizarTexto(ingrediente.nome).includes(termo));
  const grupos = agruparPorCategoria(filtrados);

  const selecionadosValidos = selecionados.filter((id) => selecionaveis.some((item) => item.id === id));
  const quantidade = selecionadosValidos.length;

  function alternarIngrediente(id) {
    setMensagem(null);
    setSelecionados((atuais) => (atuais.includes(id) ? atuais.filter((item) => item !== id) : [...atuais, id]));
  }

  function limparSelecao() {
    setSelecionados([]);
    setModalAberto(false);
    setMensagem('Seleção limpa. Pode escolher tudo de novo!');
  }

  function verReceitas() {
    navigate(`/resultados${montarBuscaDeIngredientes(selecionadosValidos)}`);
  }

  return (
    <div className="container pagina ingredientes">
      <h1 className="pagina__titulo">O que tem na sua geladeira?</h1>
      <p className="pagina__subtitulo">
        Toque nos ingredientes que você tem agora. Quanto mais você marcar, mais receitas aparecem.
      </p>

      {carregando && <Loader mensagem="Abrindo a geladeira..." />}

      {erro && (
        <Alerta
          tipo="erro"
          titulo="Não foi possível carregar os ingredientes"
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
          {mensagem && (
            <Alerta tipo="sucesso" onFechar={() => setMensagem(null)} autoFecharMs={3000}>
              {mensagem}
            </Alerta>
          )}

          <Alerta tipo="info">
            <span>Esses já contam como itens da sua despensa: </span>
            <span className="ingredientes__basicos">
              {basicos.map((ingrediente) => (
                <ChipIngrediente key={ingrediente.id} ingrediente={ingrediente} tamanho="pequeno" />
              ))}
            </span>
          </Alerta>

          <div className="ingredientes__busca">
            <BarraBusca
              valor={busca}
              onChange={setBusca}
              placeholder="Buscar ingrediente (ex.: queijo)"
              rotulo="Buscar ingrediente"
            />
          </div>

          {filtrados.length === 0 ? (
            <EstadoVazio
              emoji="🥲"
              titulo="Nenhum ingrediente encontrado"
              acoes={
                <button type="button" className="botao botao--secundario" onClick={() => setBusca('')}>
                  Limpar busca
                </button>
              }
            >
              Não temos "{busca}" no catálogo. Tente outro nome, como "frango" ou "tomate".
            </EstadoVazio>
          ) : (
            Object.entries(grupos).map(([categoria, itens]) => (
              <section key={categoria} className="ingredientes__grupo">
                <h2 className="ingredientes__categoria">{categoria}</h2>
                <div className="ingredientes__chips">
                  {itens.map((ingrediente) => (
                    <ChipIngrediente
                      key={ingrediente.id}
                      ingrediente={ingrediente}
                      estado={selecionados.includes(ingrediente.id) ? 'selecionado' : 'neutro'}
                      onClick={alternarIngrediente}
                    />
                  ))}
                </div>
              </section>
            ))
          )}

          <div className="ingredientes__barra">
            <p className="ingredientes__contador" aria-live="polite">
              {quantidade === 0 ? (
                'Nenhum ingrediente marcado'
              ) : (
                <>
                  <strong>{pluralizar(quantidade, 'ingrediente', 'ingredientes')}</strong>{' '}
                  {quantidade === 1 ? 'marcado' : 'marcados'}
                </>
              )}
            </p>
            <div className="ingredientes__barra-acoes">
              <button
                type="button"
                className="botao botao--texto"
                onClick={() => setModalAberto(true)}
                disabled={quantidade === 0}
              >
                Limpar
              </button>
              <Tooltip texto={quantidade === 0 ? 'Marque pelo menos 1 ingrediente' : null}>
                <button type="button" className="botao botao--primario" onClick={verReceitas} disabled={quantidade === 0}>
                  Ver receitas →
                </button>
              </Tooltip>
            </div>
          </div>
        </>
      )}

      <ModalConfirmacao
        aberto={modalAberto}
        titulo="Limpar a seleção?"
        textoConfirmar="Sim, limpar"
        perigo
        onConfirmar={limparSelecao}
        onCancelar={() => setModalAberto(false)}
      >
        Você vai desmarcar {pluralizar(quantidade, 'ingrediente', 'ingredientes')}.
      </ModalConfirmacao>
    </div>
  );
}
