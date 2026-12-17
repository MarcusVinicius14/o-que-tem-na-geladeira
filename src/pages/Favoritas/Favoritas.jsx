import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Alerta from '../../components/Alerta/Alerta';
import BarraBusca from '../../components/BarraBusca/BarraBusca';
import EstadoVazio from '../../components/EstadoVazio/EstadoVazio';
import Loader from '../../components/Loader/Loader';
import ModalConfirmacao from '../../components/ModalConfirmacao/ModalConfirmacao';
import ReceitaCard from '../../components/ReceitaCard/ReceitaCard';
import { useFavoritas } from '../../context/FavoritasContext';
import useRequisicao from '../../hooks/useRequisicao';
import { buscarReceitas } from '../../services/api';
import { normalizarTexto, pluralizar } from '../../utils/texto';
import { deveSimularErro } from '../../utils/url';
import './Favoritas.css';

export default function Favoritas() {
  const navigate = useNavigate();
  const location = useLocation();
  const falhar = deveSimularErro(location.search);

  const { favoritas, limparFavoritas } = useFavoritas();
  const [busca, setBusca] = useState('');
  const [modalAberto, setModalAberto] = useState(false);
  const [mensagem, setMensagem] = useState(null);

  const { dados: receitas, carregando, erro, tentarNovamente } = useRequisicao(
    () => buscarReceitas({ falhar }),
    [falhar],
  );

  const receitasFavoritas = (receitas ?? []).filter((receita) => favoritas.includes(receita.id));
  const termo = normalizarTexto(busca);
  const filtradas = receitasFavoritas.filter((receita) => normalizarTexto(receita.titulo).includes(termo));

  function confirmarLimpeza() {
    const quantidade = receitasFavoritas.length;
    limparFavoritas();
    setModalAberto(false);
    setBusca('');
    setMensagem(`${pluralizar(quantidade, 'receita removida', 'receitas removidas')} das favoritas.`);
  }

  function renderizarConteudo() {
    if (carregando) return <Loader mensagem="Buscando suas favoritas..." />;

    if (erro) {
      return (
        <Alerta
          tipo="erro"
          titulo="Não foi possível carregar suas favoritas"
          acao={
            <button type="button" className="botao botao--secundario botao--pequeno" onClick={tentarNovamente}>
              Tentar novamente
            </button>
          }
        >
          {erro.message}
        </Alerta>
      );
    }

    if (receitasFavoritas.length === 0) {
      return (
        <EstadoVazio
          emoji="🤍"
          titulo="Nenhuma receita salva ainda"
          acoes={
            <button type="button" className="botao botao--primario" onClick={() => navigate('/ingredientes')}>
              Encontrar receitas
            </button>
          }
        >
          Toque no coração de uma receita para guardá-la aqui. Elas ficam salvas mesmo se você fechar o navegador.
        </EstadoVazio>
      );
    }

    return (
      <>
        <div className="favoritas__ferramentas">
          <BarraBusca
            valor={busca}
            onChange={setBusca}
            placeholder="Buscar nas favoritas"
            rotulo="Buscar nas favoritas"
          />
          <button type="button" className="botao botao--secundario" onClick={() => setModalAberto(true)}>
            🗑️ Limpar favoritas
          </button>
        </div>

        {filtradas.length === 0 ? (
          <EstadoVazio
            emoji="🔎"
            titulo="Nenhuma favorita encontrada"
            acoes={
              <button type="button" className="botao botao--secundario" onClick={() => setBusca('')}>
                Limpar busca
              </button>
            }
          >
            Nenhuma das suas receitas salvas tem "{busca}" no nome.
          </EstadoVazio>
        ) : (
          <div className="grade-cards">
            {filtradas.map((receita) => (
              <ReceitaCard key={receita.id} receita={receita} />
            ))}
          </div>
        )}
      </>
    );
  }

  return (
    <div className="container pagina favoritas">
      <h1 className="pagina__titulo">Minhas favoritas</h1>
      <p className="pagina__subtitulo">
        {receitasFavoritas.length > 0
          ? `Você tem ${pluralizar(receitasFavoritas.length, 'receita salva', 'receitas salvas')}.`
          : 'As receitas que você salvar aparecem aqui.'}
      </p>

      {mensagem && (
        <Alerta tipo="sucesso" onFechar={() => setMensagem(null)} autoFecharMs={3000}>
          {mensagem}
        </Alerta>
      )}

      {renderizarConteudo()}

      <ModalConfirmacao
        aberto={modalAberto}
        titulo="Remover todas as favoritas?"
        textoConfirmar="Sim, remover tudo"
        perigo
        onConfirmar={confirmarLimpeza}
        onCancelar={() => setModalAberto(false)}
      >
        {pluralizar(receitasFavoritas.length, 'receita será removida', 'receitas serão removidas')}. Essa ação não
        pode ser desfeita.
      </ModalConfirmacao>
    </div>
  );
}
