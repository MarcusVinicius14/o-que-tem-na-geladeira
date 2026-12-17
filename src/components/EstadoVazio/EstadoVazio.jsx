import './EstadoVazio.css';

export default function EstadoVazio({ emoji = '🤔', titulo, children, acoes }) {
  return (
    <section className="estado-vazio">
      <span className="estado-vazio__emoji" aria-hidden="true">
        {emoji}
      </span>
      <h2 className="estado-vazio__titulo">{titulo}</h2>
      {children && <div className="estado-vazio__texto">{children}</div>}
      {acoes && <div className="estado-vazio__acoes">{acoes}</div>}
    </section>
  );
}
