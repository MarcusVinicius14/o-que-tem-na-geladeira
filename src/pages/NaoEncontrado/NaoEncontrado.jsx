import { useLocation, useNavigate } from 'react-router-dom';
import EstadoVazio from '../../components/EstadoVazio/EstadoVazio';
import './NaoEncontrado.css';

export default function NaoEncontrado() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="container pagina nao-encontrado">
      <p className="nao-encontrado__codigo" aria-hidden="true">
        4<span>🍳</span>4
      </p>
      <EstadoVazio
        emoji="🧊"
        titulo="Essa página não está na geladeira"
        acoes={
          <>
            <button type="button" className="botao botao--secundario" onClick={() => navigate(-1)}>
              ← Voltar
            </button>
            <button type="button" className="botao botao--primario" onClick={() => navigate('/')}>
              Ir para o início
            </button>
          </>
        }
      >
        Procuramos por <code>{location.pathname}</code>, mas não encontramos nada. Confira o endereço ou volte para o
        início.
      </EstadoVazio>
    </div>
  );
}
