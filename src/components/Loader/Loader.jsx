import './Loader.css';

export default function Loader({ mensagem = 'Carregando...' }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <div className="loader__panela" aria-hidden="true">
        <span className="loader__bolha" />
        <span className="loader__bolha" />
        <span className="loader__bolha" />
      </div>
      <p className="loader__mensagem">{mensagem}</p>
    </div>
  );
}
