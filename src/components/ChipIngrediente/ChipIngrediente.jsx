import './ChipIngrediente.css';

const DICAS = {
  tem: 'Você tem esse ingrediente',
  falta: 'Esse ingrediente está faltando',
};

export default function ChipIngrediente({ ingrediente, estado = 'neutro', detalhe, onClick, tamanho = 'normal' }) {
  const classes = `chip chip--${estado} chip--${tamanho}`;

  const conteudo = (
    <>
      <span className="chip__emoji" aria-hidden="true">
        {ingrediente.emoji}
      </span>
      <span className="chip__nome">{ingrediente.nome}</span>
      {detalhe && <span className="chip__detalhe">{detalhe}</span>}
      {estado === 'selecionado' && (
        <span className="chip__marca" aria-hidden="true">
          ✓
        </span>
      )}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        className={classes}
        onClick={() => onClick(ingrediente.id)}
        aria-pressed={estado === 'selecionado'}
      >
        {conteudo}
      </button>
    );
  }

  return (
    <span className={classes} title={DICAS[estado]}>
      {conteudo}
    </span>
  );
}
