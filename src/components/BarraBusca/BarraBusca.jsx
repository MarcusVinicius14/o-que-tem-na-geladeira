import { useId } from 'react';
import Tooltip from '../Tooltip/Tooltip';
import './BarraBusca.css';

export default function BarraBusca({ valor, onChange, placeholder = 'Buscar...', rotulo = 'Buscar' }) {
  const idCampo = useId();

  return (
    <div className="barra-busca">
      <label htmlFor={idCampo} className="somente-leitor-de-tela">
        {rotulo}
      </label>
      <span className="barra-busca__icone" aria-hidden="true">
        🔍
      </span>
      <input
        id={idCampo}
        type="search"
        className="barra-busca__campo"
        value={valor}
        placeholder={placeholder}
        onChange={(evento) => onChange(evento.target.value)}
        autoComplete="off"
      />
      {valor && (
        <Tooltip texto="Limpar busca">
          <button type="button" className="barra-busca__limpar" onClick={() => onChange('')} aria-label="Limpar busca">
            ✕
          </button>
        </Tooltip>
      )}
    </div>
  );
}
