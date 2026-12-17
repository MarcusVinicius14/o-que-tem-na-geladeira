import { useEffect, useRef } from 'react';
import './Alerta.css';

const ICONES = {
  sucesso: '✅',
  erro: '⚠️',
  aviso: '💡',
  info: 'ℹ️',
};

export default function Alerta({ tipo = 'info', titulo, children, onFechar, autoFecharMs, acao }) {
  const onFecharRef = useRef(onFechar);

  useEffect(() => {
    onFecharRef.current = onFechar;
  });

  useEffect(() => {
    if (!autoFecharMs) return undefined;
    const temporizador = setTimeout(() => onFecharRef.current?.(), autoFecharMs);
    return () => clearTimeout(temporizador);
  }, [autoFecharMs]);

  return (
    <div className={`alerta alerta--${tipo}`} role={tipo === 'erro' ? 'alert' : 'status'}>
      <span className="alerta__icone" aria-hidden="true">
        {ICONES[tipo]}
      </span>
      <div className="alerta__conteudo">
        {titulo && <strong className="alerta__titulo">{titulo}</strong>}
        {children && <div className="alerta__texto">{children}</div>}
        {acao && <div className="alerta__acao">{acao}</div>}
      </div>
      {onFechar && (
        <button type="button" className="alerta__fechar" onClick={onFechar} aria-label="Fechar mensagem">
          ✕
        </button>
      )}
    </div>
  );
}
