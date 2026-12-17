import './Tooltip.css';

export default function Tooltip({ texto, posicao = 'cima', alinhamento = 'centro', children }) {
  if (!texto) return children;

  return (
    <span className={`tooltip tooltip--${posicao} tooltip--${alinhamento}`} data-tooltip={texto}>
      {children}
    </span>
  );
}
