import { useEffect, useId, useRef } from 'react';
import './ModalConfirmacao.css';

export default function ModalConfirmacao({
  aberto,
  titulo,
  children,
  textoConfirmar = 'Confirmar',
  textoCancelar = 'Cancelar',
  perigo = false,
  onConfirmar,
  onCancelar,
}) {
  const idTitulo = useId();
  const botaoCancelarRef = useRef(null);
  const onCancelarRef = useRef(onCancelar);

  useEffect(() => {
    onCancelarRef.current = onCancelar;
  });

  useEffect(() => {
    if (!aberto) return undefined;

    botaoCancelarRef.current?.focus();

    function aoApertarTecla(evento) {
      if (evento.key === 'Escape') onCancelarRef.current();
    }

    document.addEventListener('keydown', aoApertarTecla);
    return () => document.removeEventListener('keydown', aoApertarTecla);
  }, [aberto]);

  if (!aberto) return null;

  return (
    <div className="modal__fundo" onClick={onCancelar}>
      <div
        className="modal"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={idTitulo}
        onClick={(evento) => evento.stopPropagation()}
      >
        <h2 id={idTitulo} className="modal__titulo">
          {titulo}
        </h2>
        <div className="modal__texto">{children}</div>
        <div className="modal__acoes">
          <button ref={botaoCancelarRef} type="button" className="botao botao--secundario" onClick={onCancelar}>
            {textoCancelar}
          </button>
          <button
            type="button"
            className={`botao ${perigo ? 'botao--perigo' : 'botao--primario'}`}
            onClick={onConfirmar}
          >
            {textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
}
